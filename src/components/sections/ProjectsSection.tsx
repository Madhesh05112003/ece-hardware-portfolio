import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Cpu,
  ExternalLink,
  Film,
  Images,
  Layers,
  Maximize2,
  Sliders,
  Wrench,
  X,
} from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import {
  TechnicalPlaceholderCard,
  TriBridArchitectureDiagram,
} from '@/components/visuals';
import { projectCategories, projects } from '@/data/projects';
import type { Project, ProjectCategory } from '@/types/portfolio';

export interface ProjectsSectionProps {
  onOpenProjectPage?: (route: string) => void;
}

function projectMatchesCategory(
  project: Project,
  category: ProjectCategory
): boolean {
  if (category === 'All') {
    return true;
  }
  if (project.categories && project.categories.length > 0) {
    return project.categories.includes(category);
  }
  return project.category === category;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onOpenProjectPage,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showInlineArchitecture, setShowInlineArchitecture] = useState(false);
  const [modalLightboxIndex, setModalLightboxIndex] = useState<number | null>(
    null
  );

  const categoryCounts = useMemo(() => {
    const counts = {} as Record<ProjectCategory, number>;
    for (const category of projectCategories) {
      counts[category] = projects.filter((project) =>
        projectMatchesCategory(project, category)
      ).length;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) =>
      projectMatchesCategory(project, activeCategory)
    );
  }, [activeCategory]);

  const handleNavigateDetail = (route: string) => {
    if (onOpenProjectPage) {
      onOpenProjectPage(route);
    } else {
      window.location.hash = route;
    }
  };

  // Reset nested photo lightbox whenever selected modal project changes
  useEffect(() => {
    setModalLightboxIndex(null);
  }, [selectedProject]);

  // Body scroll lock & Escape / Arrow key handling for modal & nested lightbox
  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      const photos = selectedProject.galleryPhotos ?? [];
      if (modalLightboxIndex !== null && photos.length > 0) {
        if (event.key === 'Escape') {
          setModalLightboxIndex(null);
        } else if (event.key === 'ArrowRight') {
          setModalLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % photos.length
          );
        } else if (event.key === 'ArrowLeft') {
          setModalLightboxIndex((prev) =>
            prev === null ? null : (prev - 1 + photos.length) % photos.length
          );
        }
        return;
      }

      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject, modalLightboxIndex]);

  const activeModalPhotos = selectedProject?.galleryPhotos ?? [];
  const activeModalLightboxPhoto =
    modalLightboxIndex !== null
      ? activeModalPhotos[modalLightboxIndex] ?? null
      : null;

  return (
    <section
      id="projects"
      className="relative border-t border-slate-800/70 bg-[#06080D] py-20 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-engineering-grid opacity-30" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="ENGINEERING PORTFOLIO"
          title="Hardware, EV & Embedded Projects"
          subtitle="Nine engineering builds across multi-source hybrid EV powertrains, ESP32-P4 disaster mesh terminals, custom F450 UAV development, BLDC traction systems, lithium-ion BMS diagnostics, and Solar PV / BESS commissioning."
        />

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter projects by engineering domain"
            className="flex flex-wrap items-center gap-2"
          >
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;
              const count = categoryCounts[category] ?? 0;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`group inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 font-mono text-xs font-medium tracking-wide transition-all duration-200 ${
                    isActive
                      ? 'border-cyan-400/50 bg-blue-600/20 text-cyan-300 shadow-[0_0_20px_-6px_rgba(34,211,238,0.45)]'
                      : 'border-slate-800/90 bg-[#0B0F17]/90 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] ${
                      isActive
                        ? 'bg-cyan-400/15 text-cyan-200'
                        : 'bg-slate-800/80 text-slate-400 group-hover:text-slate-300'
                    }`}
                  >
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="font-mono text-xs text-slate-400">
            Showing{' '}
            <span className="font-semibold text-cyan-300">
              {String(filteredProjects.length).padStart(2, '0')}
            </span>{' '}
            of{' '}
            <span className="text-slate-300">
              {String(projects.length).padStart(2, '0')}
            </span>{' '}
            engineering builds
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isFlagship = project.featured;
              const hasDetailRoute = Boolean(project.detailRoute);

              const triggerPrimaryAction = () => {
                if (project.detailRoute) {
                  handleNavigateDetail(project.detailRoute);
                } else {
                  setSelectedProject(project);
                }
              };

              if (isFlagship) {
                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.28 }}
                    className="surface-panel surface-panel-hover group relative overflow-hidden rounded-2xl md:col-span-2"
                  >
                    {/* Top cyan hairline highlight */}
                    <div className="h-[2px] w-full bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-600/30" />

                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      {/* Flagship Media Column */}
                      {project.image ? (
                        <div
                          onClick={triggerPrimaryAction}
                          className="relative cursor-pointer overflow-hidden bg-[#070A11] lg:col-span-6"
                        >
                          <div className="aspect-[16/10] h-full w-full lg:aspect-auto lg:min-h-[380px]">
                            <img
                              src={project.image}
                              alt={project.imageAlt}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          </div>
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06080D]/90 via-[#06080D]/25 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#06080D]/20 lg:to-[#0B0F17]/95" />

                          {/* Floating Top Badges */}
                          <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                            <span className="rounded-md border border-cyan-400/40 bg-[#06080D]/85 px-2.5 py-1 font-mono text-xs font-semibold text-cyan-300 backdrop-blur-md">
                              PRJ // {project.number}
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-md border border-blue-500/40 bg-blue-600/20 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wide text-blue-200 backdrop-blur-md">
                              <Award className="h-3.5 w-3.5 text-cyan-300" />
                              {project.badgeLabel ?? 'Flagship Engineering Project'}
                            </span>
                          </div>

                          {/* Status Bottom Badge */}
                          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                            <span className="rounded-md border border-slate-700/80 bg-[#06080D]/85 px-2.5 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-md">
                              {project.status}
                            </span>
                            {project.date && (
                              <span className="rounded-md border border-slate-800 bg-[#06080D]/85 px-2.5 py-1 font-mono text-[11px] text-slate-400 backdrop-blur-md">
                                {project.date}
                              </span>
                            )}
                          </div>
                        </div>
                      ) : project.videoUrl ? (
                        <div className="relative flex flex-col justify-between overflow-hidden border-b border-slate-800/80 bg-[#070A11] lg:col-span-6 lg:border-r lg:border-b-0">
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 bg-[#05080F] px-4 py-3">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-md border border-cyan-400/40 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-300">
                                PRJ // {project.number}
                              </span>
                              <span className="inline-flex items-center gap-1.5 rounded-md border border-blue-500/40 bg-blue-600/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-blue-200">
                                <Film className="h-3 w-3 text-cyan-300" />
                                {project.badgeLabel ?? 'Flagship Embedded Platform'}
                              </span>
                            </div>
                            {project.date && (
                              <span className="font-mono text-[11px] text-slate-400">
                                {project.date}
                              </span>
                            )}
                          </div>

                          <div
                            className="relative flex flex-1 items-center justify-center bg-[#04060B] p-3 sm:p-4"
                            onClick={(event) => event.stopPropagation()}
                          >
                            <video
                              src={project.videoUrl}
                              controls
                              playsInline
                              preload="metadata"
                              aria-label={project.imageAlt}
                              className="max-h-[340px] w-full rounded-xl border border-slate-800/90 bg-black object-contain"
                            />
                          </div>

                          <div className="flex items-center justify-between gap-2 border-t border-slate-800/80 bg-[#05080F] px-4 py-2.5">
                            <span className="font-mono text-[11px] text-slate-300">
                              {project.status}
                            </span>
                            <span className="font-mono text-[10px] tracking-wider text-cyan-400 uppercase">
                              Live Hardware Demo
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="lg:col-span-6">
                          <TechnicalPlaceholderCard
                            title={project.title}
                            subtitle={project.subtitle}
                            category={project.category}
                            iconKey="mcu"
                            className="h-full rounded-none border-0"
                          />
                        </div>
                      )}

                      {/* Flagship Content Column */}
                      <div className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-6 lg:p-8">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-medium text-cyan-300">
                              <Cpu className="h-3 w-3" />
                              {project.category}
                            </span>
                            <span className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                              {project.tags.slice(0, 3).join(' • ')}
                            </span>
                          </div>

                          <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                            <button
                              type="button"
                              onClick={triggerPrimaryAction}
                              className="text-left transition-colors hover:text-cyan-300 focus-visible:outline-none"
                            >
                              {project.title}
                            </button>
                          </h3>
                          <p className="mt-1.5 font-mono text-xs text-blue-300/90">
                            {project.subtitle}
                          </p>

                          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                            {project.summary}
                          </p>

                          {/* Key Hardware Tags */}
                          <div className="mt-5 flex flex-wrap gap-2">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-slate-700/80 bg-[#0B0F17]/90 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          {/* Compact Flagship Spec Preview */}
                          <div className="mt-6 grid grid-cols-1 gap-2.5 rounded-xl border border-slate-800/90 bg-[#070A11]/90 p-3.5 sm:grid-cols-2">
                            {project.technicalSpecs.slice(0, 4).map((spec) => (
                              <div key={spec.label} className="min-w-0">
                                <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                                  {spec.label}
                                </div>
                                <div className="mt-0.5 truncate text-xs font-medium text-slate-100">
                                  {spec.value}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Flagship Action Buttons */}
                        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
                          {hasDetailRoute && project.detailRoute ? (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  handleNavigateDetail(project.detailRoute!)
                                }
                                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold tracking-wide text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_24px_-6px_rgba(37,99,235,0.75)]"
                              >
                                {project.ctaLabel ?? 'Explore Project'}
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setSelectedProject(project)}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/90 bg-[#0B0F17] px-3.5 py-2.5 font-mono text-[11px] font-medium text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
                              >
                                <Layers className="h-3.5 w-3.5 text-cyan-400" />
                                Quick Spec Sheet
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold tracking-wide text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_24px_-6px_rgba(37,99,235,0.75)]"
                            >
                              <Layers className="h-3.5 w-3.5" />
                              Technical Deep-Dive
                            </button>
                          )}

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-4 py-2.5 text-xs font-semibold tracking-wide text-cyan-300 transition-all hover:border-cyan-400 hover:bg-cyan-500/20"
                            >
                              Live Tri-Brid Portfolio
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}

                          {project.hasArchitectureDiagram && (
                            <button
                              type="button"
                              aria-expanded={showInlineArchitecture}
                              onClick={() =>
                                setShowInlineArchitecture((prev) => !prev)
                              }
                              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/90 bg-[#0B0F17] px-3.5 py-2.5 font-mono text-[11px] font-medium text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
                            >
                              <Sliders className="h-3.5 w-3.5 text-cyan-400" />
                              {showInlineArchitecture
                                ? 'Hide Architecture'
                                : 'System Architecture'}
                              {showInlineArchitecture ? (
                                <ChevronUp className="h-3.5 w-3.5" />
                              ) : (
                                <ChevronDown className="h-3.5 w-3.5" />
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Expandable Inline System Architecture Panel */}
                    <AnimatePresence initial={false}>
                      {showInlineArchitecture && project.hasArchitectureDiagram && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden border-t border-slate-800/90 bg-[#060910]"
                        >
                          <div className="p-5 sm:p-7">
                            <TriBridArchitectureDiagram
                              interactive
                              defaultFlow="all"
                            />
                            {project.architectureSpecs &&
                              project.architectureSpecs.length > 0 && (
                                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                                  {project.architectureSpecs.map((block) => (
                                    <div
                                      key={block.subsystem}
                                      className="rounded-xl border border-slate-800/90 bg-[#0B0F17]/90 p-3.5"
                                    >
                                      <div className="font-mono text-[10px] font-semibold tracking-wider text-cyan-400 uppercase">
                                        {block.subsystem}
                                      </div>
                                      <div className="mt-1 text-xs font-semibold text-white">
                                        {block.role}
                                      </div>
                                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                                        {block.details}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.article>
                );
              }

              // Standard Project Card (Projects 02 - 07 & Project 09 UAV Drone)
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.26, delay: Math.min(index * 0.03, 0.15) }}
                  className="surface-panel surface-panel-hover group flex flex-col overflow-hidden rounded-2xl"
                >
                  {/* Card Media */}
                  <div
                    onClick={triggerPrimaryAction}
                    className="relative aspect-[16/10] cursor-pointer overflow-hidden bg-[#070A11]"
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <TechnicalPlaceholderCard
                        title={project.title}
                        subtitle={project.subtitle}
                        category={project.category}
                        className="h-full rounded-none border-0"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-[#06080D]/30 to-transparent" />

                    {/* Top Number & Category */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="rounded-md border border-cyan-400/35 bg-[#06080D]/85 px-2.5 py-1 font-mono text-xs font-semibold text-cyan-300 backdrop-blur-md">
                        {project.number}
                      </span>
                      <span className="rounded-full border border-slate-700/80 bg-[#06080D]/85 px-2.5 py-1 font-mono text-[10px] font-medium text-slate-200 backdrop-blur-md">
                        {project.category}
                      </span>
                    </div>

                    {/* Bottom Status */}
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-slate-300">
                        {project.status}
                      </span>
                      {project.date && (
                        <span className="font-mono text-[11px] text-slate-400">
                          {project.date}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                        <button
                          type="button"
                          onClick={triggerPrimaryAction}
                          className="text-left transition-colors hover:text-cyan-300 focus-visible:outline-none"
                        >
                          {project.title}
                        </button>
                      </h3>
                      <p className="mt-1 font-mono text-[11px] text-blue-300/85">
                        {project.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {project.summary}
                      </p>

                      {/* Component / Domain Tags */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 6).map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-slate-800 bg-[#070A11]/90 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                      {hasDetailRoute && project.detailRoute ? (
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              handleNavigateDetail(project.detailRoute!)
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600/90 px-3.5 py-2 font-mono text-xs font-semibold text-white transition-all hover:bg-blue-500"
                          >
                            {project.ctaLabel ?? 'View Project'}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="font-mono text-xs text-slate-400 transition-colors hover:text-cyan-300"
                          >
                            Quick Spec
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
                        >
                          Technical Deep-Dive
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>
                      )}

                      <span className="font-mono text-[11px] text-slate-500">
                        {project.components.length} Subsystems
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Engineering Specification Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#030509]/85 p-3 backdrop-blur-md sm:p-6"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24 }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0B0F17] shadow-[0_24px_80px_-12px_rgba(0,0,0,0.9)]"
            >
              {/* Sticky Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-800/90 bg-[#070A11] px-5 py-4 sm:px-7">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded border border-cyan-400/40 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-300">
                      PROJECT {selectedProject.number}
                    </span>
                    <span className="rounded border border-slate-700 bg-slate-800/70 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                      {selectedProject.category}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {selectedProject.status}
                    </span>
                    {selectedProject.date && (
                      <span className="font-mono text-[11px] text-slate-500">
                        • {selectedProject.date}
                      </span>
                    )}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-2 font-display text-xl font-bold text-white sm:text-2xl"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-blue-300/90">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project specifications"
                  className="shrink-0 rounded-lg border border-slate-700/80 bg-[#111827] p-2 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Modal Body */}
              <div className="overflow-y-auto px-5 py-6 sm:px-7">
                {/* Hero Project Visual (only if image exists) */}
                {selectedProject.image && (
                  <div className="relative overflow-hidden rounded-xl border border-slate-800/90 bg-[#06080D]">
                    <div className="aspect-[16/9] max-h-[340px] w-full">
                      <img
                        src={selectedProject.image}
                        alt={selectedProject.imageAlt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06080D]/75 via-transparent to-transparent" />
                  </div>
                )}

                {/* Dedicated Page CTA if available (ResQ-Net / UAV) */}
                {selectedProject.detailRoute && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-500/35 bg-blue-500/10 px-4 py-3.5">
                    <div>
                      <div className="font-mono text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
                        Dedicated Engineering Project Page
                      </div>
                      <p className="mt-0.5 text-xs text-slate-300">
                        Open the complete project showcase with interactive schematics, BOM tables, and full media gallery.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const route = selectedProject.detailRoute!;
                        setSelectedProject(null);
                        handleNavigateDetail(route);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                    >
                      {selectedProject.ctaLabel ?? 'Open Full Project Page'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}

                {/* Live Link CTA if available (Project 01) */}
                {selectedProject.liveUrl && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cyan-500/30 bg-cyan-500/8 px-4 py-3.5">
                    <div>
                      <div className="font-mono text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
                        Dedicated Project Showcase
                      </div>
                      <p className="mt-0.5 text-xs text-slate-300">
                        Explore full prototype documentation, media, and system insights on the live Tri-Brid portfolio.
                      </p>
                    </div>
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                    >
                      Open Live Portfolio
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}

                {/* Real Prototype Demo Video (Project 01 / Project 08) */}
                {selectedProject.videoUrl && (
                  <div className="mt-6 overflow-hidden rounded-xl border border-slate-800/90 bg-[#070A11]">
                    <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <Film className="h-4 w-4 text-cyan-400" />
                        <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-200 uppercase">
                          Real Prototype Demo Video
                        </h4>
                      </div>
                      <span className="font-mono text-[10px] text-cyan-300 uppercase">
                        Field Footage
                      </span>
                    </div>
                    <div className="bg-black p-2 sm:p-3">
                      <video
                        src={selectedProject.videoUrl}
                        controls
                        playsInline
                        preload="metadata"
                        className="max-h-[380px] w-full rounded-lg object-contain"
                      />
                    </div>
                    {selectedProject.videoCaption && (
                      <div className="border-t border-slate-800/80 px-4 py-2.5 text-xs text-slate-400">
                        {selectedProject.videoCaption}
                      </div>
                    )}
                  </div>
                )}

                {/* Technical Overview & Working Principle */}
                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="rounded-xl border border-slate-800/90 bg-[#070A11]/85 p-5">
                    <h4 className="font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                      Technical Description
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {selectedProject.overview}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-800/90 bg-[#070A11]/85 p-5">
                    <h4 className="font-mono text-xs font-semibold tracking-wider text-blue-300 uppercase">
                      Working Principle
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {selectedProject.workingPrinciple}
                    </p>
                  </div>
                </div>

                {/* Verified Technical Documentation Cards (Project 01) */}
                {selectedProject.technicalDocsSummary &&
                  selectedProject.technicalDocsSummary.length > 0 && (
                    <div className="mt-6">
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-cyan-400" />
                        <h4 className="font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                          Verified Technical Documentation
                        </h4>
                      </div>
                      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {selectedProject.technicalDocsSummary.map((doc) => (
                          <div
                            key={doc.title}
                            className="rounded-xl border border-slate-800/90 bg-[#070A11]/90 p-4"
                          >
                            <div className="text-sm font-semibold text-white">
                              {doc.title}
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                              {doc.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                {/* Real Build & Award Photo Gallery (Project 01 / Project 09) */}
                {selectedProject.galleryPhotos &&
                  selectedProject.galleryPhotos.length > 0 && (
                    <div className="mt-6">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Images className="h-4 w-4 text-cyan-400" />
                          <h4 className="font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                            Real Build &amp; Award Photo Gallery
                          </h4>
                        </div>
                        <span className="font-mono text-[11px] text-slate-400">
                          Click any photo to zoom
                        </span>
                      </div>

                      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {selectedProject.galleryPhotos.map((photo, idx) => (
                          <button
                            key={photo.src}
                            type="button"
                            onClick={() => setModalLightboxIndex(idx)}
                            className="group overflow-hidden rounded-xl border border-slate-800/90 bg-[#070A11] text-left transition-colors hover:border-cyan-400/50"
                          >
                            <div className="relative aspect-[4/3] w-full overflow-hidden">
                              <img
                                src={photo.src}
                                alt={photo.caption}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                              />
                              <span className="absolute top-2.5 left-2.5 rounded border border-slate-700/80 bg-[#06080D]/85 px-2 py-0.5 font-mono text-[10px] font-medium text-cyan-300 backdrop-blur-md">
                                {photo.stage}
                              </span>
                              <span className="absolute right-2.5 bottom-2.5 rounded border border-slate-700/80 bg-[#06080D]/85 p-1.5 text-slate-300 backdrop-blur-md group-hover:text-cyan-300">
                                <Maximize2 className="h-3 w-3" />
                              </span>
                            </div>
                            <p className="p-3 text-xs leading-relaxed text-slate-300">
                              {photo.caption}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                {/* Bespoke Tri-Brid System Architecture Diagram (Project 01) */}
                {selectedProject.hasArchitectureDiagram && (
                  <div className="mt-6">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <h4 className="font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                        Interactive System Architecture
                      </h4>
                      <span className="font-mono text-[11px] text-slate-400">
                        Filter operating paths below
                      </span>
                    </div>
                    <TriBridArchitectureDiagram interactive defaultFlow="all" />

                    {selectedProject.architectureSpecs &&
                      selectedProject.architectureSpecs.length > 0 && (
                        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {selectedProject.architectureSpecs.map((block) => (
                            <div
                              key={block.subsystem}
                              className="rounded-xl border border-slate-800/90 bg-[#070A11]/85 p-4"
                            >
                              <div className="font-mono text-[10px] font-semibold tracking-wider text-cyan-400 uppercase">
                                {block.subsystem}
                              </div>
                              <div className="mt-1 text-sm font-semibold text-white">
                                {block.role}
                              </div>
                              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                                {block.details}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                  </div>
                )}

                {/* Technical Specifications Table */}
                <div className="mt-6">
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-300 uppercase">
                    Technical Specifications
                  </h4>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {selectedProject.technicalSpecs.map((spec) => (
                      <div
                        key={spec.label}
                        className="rounded-xl border border-slate-800/90 bg-[#070A11]/90 px-4 py-3"
                      >
                        <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                          {spec.label}
                        </div>
                        <div className="mt-1 text-sm font-medium text-slate-100">
                          {spec.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hardware Components & Engineering Contributions */}
                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="rounded-xl border border-slate-800/90 bg-[#070A11]/85 p-5">
                    <div className="flex items-center gap-2">
                      <Wrench className="h-4 w-4 text-cyan-400" />
                      <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-200 uppercase">
                        Hardware Components &amp; Subsystems
                      </h4>
                    </div>
                    <ul className="mt-3.5 space-y-2.5">
                      {selectedProject.components.map((component) => (
                        <li
                          key={component}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                          <span>{component}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-slate-800/90 bg-[#070A11]/85 p-5">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-blue-400" />
                      <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-200 uppercase">
                        Engineering Contributions
                      </h4>
                    </div>
                    <ul className="mt-3.5 space-y-2.5">
                      {selectedProject.contributions.map((contribution) => (
                        <li
                          key={contribution}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                          <span>{contribution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/90 bg-[#070A11] px-5 py-3.5 sm:px-7">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-slate-800 bg-[#0B0F17] px-2 py-0.5 font-mono text-[10px] text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg border border-slate-700 bg-[#111827] px-4 py-1.5 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white"
                >
                  Close Spec Sheet
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nested Photo Zoom Lightbox for Modal Gallery Photos */}
      <AnimatePresence>
        {activeModalLightboxPhoto && modalLightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#020408]/92 p-3 backdrop-blur-md sm:p-6"
            onClick={() => setModalLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeModalLightboxPhoto.stage}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              onClick={(event) => event.stopPropagation()}
              className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0B0F17] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 border-b border-slate-800/90 bg-[#070A11] px-5 py-3.5">
                <div className="min-w-0">
                  <div className="font-mono text-[11px] text-cyan-300 uppercase">
                    {activeModalLightboxPhoto.stage} •{' '}
                    {String(modalLightboxIndex + 1).padStart(2, '0')} /{' '}
                    {String(activeModalPhotos.length).padStart(2, '0')}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {activeModalPhotos.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setModalLightboxIndex(
                            (modalLightboxIndex - 1 + activeModalPhotos.length) %
                              activeModalPhotos.length
                          )
                        }
                        aria-label="Previous photo"
                        className="rounded-lg border border-slate-700 bg-[#111827] p-2 text-slate-300 hover:border-cyan-400/50 hover:text-white"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setModalLightboxIndex(
                            (modalLightboxIndex + 1) % activeModalPhotos.length
                          )
                        }
                        aria-label="Next photo"
                        className="rounded-lg border border-slate-700 bg-[#111827] p-2 text-slate-300 hover:border-cyan-400/50 hover:text-white"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => setModalLightboxIndex(null)}
                    aria-label="Close zoomed photo"
                    className="rounded-lg border border-slate-700 bg-[#111827] p-2 text-slate-300 hover:border-cyan-400/50 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="overflow-y-auto p-4 sm:p-5">
                <div className="overflow-hidden rounded-xl border border-slate-800 bg-black">
                  <img
                    src={activeModalLightboxPhoto.src}
                    alt={activeModalLightboxPhoto.caption}
                    className="max-h-[70vh] w-full object-contain"
                  />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {activeModalLightboxPhoto.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
