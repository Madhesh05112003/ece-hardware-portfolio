import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  ExternalLink,
  Film,
  HardDrive,
  Layers,
  Map as MapIcon,
  Maximize2,
  Mic,
  Monitor,
  Navigation,
  Radio,
  ShieldAlert,
  Sliders,
  Terminal,
  Thermometer,
  X,
  type LucideIcon,
} from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import {
  CircuitBackdrop,
  ResQNetArchitectureDiagram,
  TechnicalPlaceholderCard,
} from '@/components/visuals';
import { resqNetData } from '@/data/resqNet';
import type { ProjectGalleryMediaItem, ResQNetFeatureItem } from '@/types/portfolio';

export interface ResQNetPageProps {
  onNavigateHome: (sectionId?: string) => void;
}

const HERO_CATEGORIES = [
  'Embedded Systems',
  'IoT',
  'Wireless Communication',
  'Emergency Technology',
];

const FEATURE_ICONS: Record<string, LucideIcon> = {
  'feat-01': Radio,
  'feat-02': AlertTriangle,
  'feat-03': ShieldAlert,
  'feat-04': MapIcon,
  'feat-05': Navigation,
  'feat-06': Mic,
  'feat-07': HardDrive,
  'feat-08': Thermometer,
  'feat-09': Activity,
  'feat-10': Sliders,
  'feat-11': Layers,
  'feat-12': Cpu,
};

const FEATURE_CATEGORY_BADGE: Record<ResQNetFeatureItem['category'], string> = {
  'Mesh & RF': 'border-cyan-400/30 bg-cyan-500/10 text-cyan-300',
  'Tactical UI': 'border-electric-500/35 bg-electric-600/15 text-electric-400',
  'Audio & Alerts': 'border-amber-400/30 bg-amber-500/10 text-amber-300',
  'Sensors & Power': 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300',
};

const TIMELINE_BADGE: Record<
  'completed' | 'in-progress' | 'planned',
  { label: string; classes: string; dot: string }
> = {
  completed: {
    label: 'Completed',
    classes: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300',
    dot: 'bg-emerald-400',
  },
  'in-progress': {
    label: 'In Progress',
    classes: 'border-cyan-400/40 bg-cyan-500/10 text-cyan-300',
    dot: 'bg-cyan-400',
  },
  planned: {
    label: 'Planned',
    classes: 'border-slate-700 bg-slate-800/70 text-slate-300',
    dot: 'bg-slate-400',
  },
};

export function ResQNetPage({ onNavigateHome }: ResQNetPageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const gallery = resqNetData.gallery;

  const activeItem: ProjectGalleryMediaItem | null =
    lightboxIndex !== null ? gallery[lightboxIndex] ?? null : null;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + gallery.length) % gallery.length;
    });
  }, [gallery.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % gallery.length;
    });
  }, [gallery.length]);

  const scrollToSection = useCallback((sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }, []);

  // Lightbox keyboard shortcuts & body scroll lock
  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <div className="min-h-screen bg-[#06080D] text-slate-100">
      {/* Top Breadcrumb / Back Navigation Bar */}
      <div className="border-b border-slate-800/80 bg-[#080C14]/95">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigateHome('projects')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0B0F17] px-3 py-1.5 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            <span>Back to All Projects</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.14em] text-cyan-300 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
              PROJECT 08 // FLAGSHIP EMBEDDED PLATFORM
            </span>

            <nav aria-label="ResQ-Net Page Sections" className="hidden items-center gap-1 md:flex">
              {[
                { label: 'Specs', id: 'resq-specs' },
                { label: 'Features', id: 'resq-features' },
                { label: 'Firmware', id: 'resq-firmware' },
                { label: 'Gallery', id: 'resq-gallery' },
                { label: 'Simulator', id: 'resq-simulator' },
              ].map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="rounded px-2.5 py-1 font-mono text-[11px] text-slate-400 transition-colors hover:bg-slate-800/60 hover:text-cyan-300"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* 1. HERO SECTION */}
      <section
        id="resq-hero"
        className="relative overflow-hidden border-b border-slate-800/70 bg-[#06080D] py-14 sm:py-18 lg:py-20"
      >
        <CircuitBackdrop variant="hero" className="absolute inset-0 h-full w-full" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(37,99,235,0.14),transparent_54%),radial-gradient(ellipse_at_bottom_right,rgba(6,182,212,0.09),transparent_48%)]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Column: Engineering Title, Categories, Tags, Honest Verification Status */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              {/* Category Pills */}
              <div className="mb-4 flex flex-wrap items-center gap-2">
                {HERO_CATEGORIES.map((category) => (
                  <span
                    key={category}
                    className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-[10.5px] font-medium tracking-wide text-cyan-200"
                  >
                    {category}
                  </span>
                ))}
              </div>

              <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {resqNetData.title}
              </h1>

              <p className="mt-3 font-display text-lg font-semibold text-gradient-electric sm:text-xl">
                {resqNetData.subtitle}
              </p>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {resqNetData.summary}
              </p>

              {/* Tech Stack Tags */}
              <div className="mt-5 flex flex-wrap gap-2">
                {resqNetData.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-700/80 bg-[#0B0F17]/90 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Honest Verification Badge */}
              <div className="mt-6 rounded-xl border border-amber-400/30 bg-amber-500/5 px-4 py-3">
                <div className="flex items-start gap-2.5">
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.85)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-amber-200 uppercase">
                      Firmware Build &bull; Hardware Integration &bull; Board-Level Testing
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      Active engineering prototype verified at the firmware, display HMI, and
                      board-level integration stage. Rugged enclosure fabrication and outdoor
                      multi-node field trials are planned next phases.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Hardware Demo Video Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="surface-panel relative overflow-hidden rounded-2xl shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
                />

                {/* Telemetry Header Bar */}
                <div className="flex items-center justify-between gap-3 border-b border-slate-800/90 bg-[#080C14]/95 px-4 py-3">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-cyan-300 uppercase">
                    <span
                      className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)]"
                      aria-hidden="true"
                    />
                    <span>RESQ-NET // HARDWARE DEMO FEED</span>
                  </div>
                  <span className="rounded border border-slate-700/80 bg-[#0B0F17] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                    ESP32-P4 + 3.5&quot; TFT
                  </span>
                </div>

                {/* Video Player */}
                <div className="bg-black">
                  <video
                    src={resqNetData.videoUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="aspect-video w-full object-contain"
                  >
                    Your browser does not support embedded MP4 playback.
                  </video>
                </div>

                {/* Video Caption Footer */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 bg-[#080C14]/90 px-4 py-3">
                  <p className="text-xs leading-relaxed text-slate-300">
                    {resqNetData.videoCaption}
                  </p>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(0)}
                    className="inline-flex items-center gap-1.5 rounded border border-slate-700/80 bg-[#0B0F17] px-2.5 py-1 font-mono text-[10.5px] text-cyan-300 transition-colors hover:border-cyan-400/50 hover:bg-cyan-500/10"
                  >
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    <span>Expand</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. PROJECT OVERVIEW */}
      <section className="border-b border-slate-800/70 bg-[#06080D] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="01"
            eyebrow="MISSION & CONTEXT"
            title="Project Overview"
            subtitle="Off-grid disaster communication engineering designed for zero-infrastructure emergency response."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              {resqNetData.overview.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-slate-300 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
              {[
                {
                  code: 'COMPUTE',
                  title: 'ESP32-P4 Dual-Core RISC-V',
                  detail: '32 MB Flash + 32 MB PSRAM running ESP-IDF & FreeRTOS SMP.',
                },
                {
                  code: 'COMMS',
                  title: 'LoRa Mesh + FM RDS Broadcast',
                  detail: 'Multi-hop responder telemetry plus civilian FM emergency alerts.',
                },
                {
                  code: 'TACTICAL HMI',
                  title: 'Offline Maps & Codec2 PTT',
                  detail: '480×320 capacitive TFT with PSRAM tile caching & voice compression.',
                },
              ].map((card) => (
                <div key={card.code} className="surface-panel rounded-xl p-4">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-cyan-400 uppercase">
                    {card.code}
                  </span>
                  <h3 className="mt-1 font-display text-sm font-semibold text-slate-100">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {card.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. TECHNICAL SPECIFICATIONS TABLES */}
      <section
        id="resq-specs"
        className="relative border-b border-slate-800/70 bg-[#0B0F17]/60 py-16 sm:py-20"
      >
        <div
          aria-hidden="true"
          className="bg-engineering-grid-fine pointer-events-none absolute inset-0 opacity-50"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="02"
            eyebrow="HARDWARE SUBSYSTEMS"
            title="Technical Specifications"
            subtitle="Structured specification tables across all seven hardware, RF, navigation, voice, sensing, and storage subsystems."
          />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {resqNetData.specGroups.map((group, idx) => {
              const isLastOdd =
                idx === resqNetData.specGroups.length - 1 &&
                resqNetData.specGroups.length % 2 === 1;

              return (
                <motion.article
                  key={group.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: (idx % 2) * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`surface-panel overflow-hidden rounded-2xl ${
                    isLastOdd ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div className="border-b border-slate-800/80 bg-[#080C14]/90 px-5 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10.5px] font-semibold tracking-wider text-cyan-300">
                        {group.code}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {group.subsystem}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-slate-50">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {group.summary}
                    </p>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-xs sm:text-sm">
                      <thead className="sr-only">
                        <tr>
                          <th scope="col">Parameter</th>
                          <th scope="col">Specification</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/75">
                        {group.specs.map((row) => (
                          <tr
                            key={row.label}
                            className="transition-colors hover:bg-slate-900/45"
                          >
                            <th
                              scope="row"
                              className="w-2/5 px-5 py-3 font-mono text-[11px] font-medium tracking-wide text-slate-400 uppercase"
                            >
                              {row.label}
                            </th>
                            <td className="px-5 py-3 font-medium text-slate-100">
                              {row.value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. MAIN FEATURES GRID (12 FEATURES) */}
      <section
        id="resq-features"
        className="border-b border-slate-800/70 bg-[#06080D] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="03"
            eyebrow="SYSTEM CAPABILITIES"
            title="Main Features"
            subtitle="Twelve integrated communication, mapping, voice, sensing, and RTOS execution capabilities engineered for resilient field operation."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {resqNetData.mainFeatures.map((feature, idx) => {
              const Icon = FEATURE_ICONS[feature.id] ?? Cpu;
              return (
                <motion.article
                  key={feature.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.38,
                    delay: (idx % 3) * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="surface-panel surface-panel-hover flex flex-col rounded-xl p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded border px-2 py-0.5 font-mono text-[10px] font-medium ${FEATURE_CATEGORY_BADGE[feature.category]}`}
                      >
                        {feature.category}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        {feature.number}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-base font-semibold text-slate-100">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {feature.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FIRMWARE ARCHITECTURE (ESP-IDF & FreeRTOS) */}
      <section
        id="resq-firmware"
        className="relative border-b border-slate-800/70 bg-[#0B0F17]/60 py-16 sm:py-20"
      >
        <div
          aria-hidden="true"
          className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-45"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="04"
            eyebrow="DUAL-CORE RTOS DESIGN"
            title="Firmware Architecture (ESP-IDF & FreeRTOS)"
            subtitle={resqNetData.firmwareArchitecture.overview}
          />

          <div className="mb-6 flex flex-wrap items-center gap-2.5">
            <span className="rounded-md border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-medium text-cyan-200">
              {resqNetData.firmwareArchitecture.framework}
            </span>
            <span className="rounded-md border border-electric-500/35 bg-electric-600/15 px-3 py-1 font-mono text-xs font-medium text-electric-400">
              {resqNetData.firmwareArchitecture.rtos}
            </span>
          </div>

          {/* Core 0 vs Core 1 Partitioning Cards */}
          <div className="mb-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {resqNetData.firmwareArchitecture.cores.map((coreItem, idx) => {
              const isCore0 = idx === 0;
              return (
                <div
                  key={coreItem.core}
                  className="surface-panel relative overflow-hidden rounded-2xl p-5 sm:p-6"
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${
                      isCore0 ? 'via-cyan-400/60' : 'via-electric-500/65'
                    } to-transparent`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded border px-2.5 py-0.5 font-mono text-xs font-semibold tracking-wider ${
                        isCore0
                          ? 'border-cyan-400/35 bg-cyan-500/10 text-cyan-300'
                          : 'border-electric-500/35 bg-electric-600/15 text-electric-400'
                      }`}
                    >
                      {coreItem.core}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {coreItem.priority}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-semibold text-slate-50">
                    {coreItem.title}
                  </h3>

                  <ul className="mt-4 space-y-2.5">
                    {coreItem.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm"
                      >
                        <span
                          className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                            isCore0 ? 'bg-cyan-400' : 'bg-electric-400'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Interactive Dual-Core Architecture Diagram */}
          <ResQNetArchitectureDiagram className="w-full" />
        </div>
      </section>

      {/* 6. DEVELOPMENT, OPTIMIZATION & PROJECT TIMELINE */}
      <section className="border-b border-slate-800/70 bg-[#06080D] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="05"
            eyebrow="ENGINEERING OPTIMIZATION"
            title="Development, Optimization & Project Timeline"
            subtitle="Nine targeted embedded systems optimizations paired with an honest board-level verification log and phased engineering roadmap."
          />

          {/* 9 Optimization Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {resqNetData.developmentOptimizations.map((opt) => (
              <div
                key={opt.id}
                className="surface-panel surface-panel-hover rounded-xl p-4 sm:p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-widest text-cyan-400">
                    OPT-{opt.number}
                  </span>
                  <span className="h-px w-10 bg-slate-800" aria-hidden="true" />
                </div>
                <h3 className="mt-2.5 font-display text-sm font-semibold text-slate-100 sm:text-base">
                  {opt.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {opt.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Honest Verification & Testing Status Callout */}
          <div className="mt-10 rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-500/[0.06] via-[#0B0F17] to-[#080C14] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-amber-300 uppercase">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Verification &amp; Testing Status
                </span>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-white">
                  {resqNetData.honestStatus.currentStage}
                </h3>
              </div>
              <span className="rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1 font-mono text-[11px] font-medium text-amber-200">
                Firmware Build &bull; Hardware Integration &bull; Board-Level Testing
              </span>
            </div>

            <p className="mt-3 max-w-4xl text-sm leading-relaxed text-slate-300">
              {resqNetData.honestStatus.summary}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-slate-800/90 bg-[#06080D]/80 p-4">
                <h4 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-emerald-300 uppercase">
                  Verified at Board / Firmware Level
                </h4>
                <ul className="mt-3 space-y-2">
                  {resqNetData.honestStatus.verifiedNow.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-800/90 bg-[#06080D]/80 p-4">
                <h4 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-cyan-300 uppercase">
                  Upcoming Validation Milestones (Not Yet Field-Certified)
                </h4>
                <ul className="mt-3 space-y-2">
                  {resqNetData.honestStatus.nextMilestones.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-400"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/75"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Project Timeline */}
          <div className="mt-10">
            <h3 className="mb-5 font-mono text-xs font-semibold tracking-[0.18em] text-slate-300 uppercase">
              Engineering Development Timeline
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {resqNetData.timeline.map((step) => {
                const badge = TIMELINE_BADGE[step.status];
                return (
                  <div
                    key={step.phase}
                    className="surface-panel flex flex-col rounded-xl p-4 sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-slate-300">
                        {step.phase}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${badge.classes}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${badge.dot}`}
                          aria-hidden="true"
                        />
                        {badge.label}
                      </span>
                    </div>
                    <h4 className="mt-3 font-display text-sm font-semibold text-slate-100">
                      {step.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. DEDICATED RESQ-NET IMAGE & MEDIA GALLERY (CLICKABLE LIGHTBOX) */}
      <section
        id="resq-gallery"
        className="border-b border-slate-800/70 bg-[#0B0F17]/60 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="06"
            eyebrow="MEDIA & SCHEMATIC ARCHIVE"
            title="ResQ-Net Image & Media Gallery"
            subtitle="Click any demonstration video, architecture schematic, or hardware placeholder slot to inspect it in full lightbox view."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((item, idx) => {
              if (item.kind === 'video') {
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="surface-panel surface-panel-hover group flex flex-col overflow-hidden rounded-xl text-left"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-black">
                      <video
                        src={item.src}
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover opacity-85 transition-opacity group-hover:opacity-100"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-[#06080D]/35">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/60 bg-[#06080D]/80 text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.35)] transition-transform group-hover:scale-105">
                          <Film className="h-5 w-5" aria-hidden="true" />
                        </span>
                      </div>
                      <span className="absolute top-3 left-3 rounded border border-cyan-400/40 bg-[#06080D]/85 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-300 uppercase">
                        {item.category}
                      </span>
                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded border border-slate-700/80 bg-[#06080D]/85 px-2 py-0.5 font-mono text-[10px] text-slate-200">
                        <Maximize2 className="h-3 w-3 text-cyan-300" aria-hidden="true" />
                        Open Video
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="font-display text-sm font-semibold text-slate-100">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                );
              }

              if (item.kind === 'diagram') {
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="surface-panel surface-panel-hover group flex flex-col overflow-hidden rounded-xl text-left"
                  >
                    <div className="relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden bg-[#070B14] p-4">
                      <div
                        aria-hidden="true"
                        className="bg-engineering-grid-fine pointer-events-none absolute inset-0 opacity-75"
                      />
                      <span className="absolute top-3 left-3 z-10 rounded border border-electric-500/40 bg-electric-600/20 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-electric-400 uppercase">
                        {item.category}
                      </span>
                      <div className="relative z-10 flex flex-col items-center gap-2 text-center">
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/10 text-cyan-300 transition-transform group-hover:scale-105">
                          <Cpu className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[11px] font-semibold tracking-wider text-cyan-200 uppercase">
                          ESP32-P4 Core 0 + Core 1 Schematic
                        </span>
                        <span className="inline-flex items-center gap-1 rounded border border-slate-700/80 bg-[#0B0F17] px-2.5 py-1 font-mono text-[10px] text-slate-300">
                          <Maximize2 className="h-3 w-3 text-cyan-300" aria-hidden="true" />
                          Inspect Interactive Diagram
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="font-display text-sm font-semibold text-slate-100">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                );
              }

              if (item.kind === 'photo' && item.src) {
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="surface-panel surface-panel-hover group flex flex-col overflow-hidden rounded-xl text-left"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-[#080C14]">
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 rounded border border-cyan-400/40 bg-[#06080D]/85 px-2 py-0.5 font-mono text-[10px] text-cyan-300 uppercase">
                        {item.category}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="font-display text-sm font-semibold text-slate-100">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                );
              }

              // Schematic Placeholder Card
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${item.title}`}
                  className="block h-full w-full rounded-xl text-left focus-visible:outline-none"
                >
                  <TechnicalPlaceholderCard
                    title={item.title}
                    subtitle={item.caption}
                    category={item.category}
                    suggestedFilename={item.suggestedFilename}
                    iconKey={item.iconKey}
                    className="h-full"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. INTERACTIVE PROJECT PREVIEW — SIMULATOR SECTION */}
      <section
        id="resq-simulator"
        className="border-b border-slate-800/70 bg-[#06080D] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="07"
            eyebrow="INTERACTIVE PROJECT PREVIEW"
            title="Explore the ResQ-Net Interactive Simulator"
            subtitle="Dedicated browser preview slot for testing the ResQ-Net tactical HMI when the standalone simulator bundle is mounted."
          />

          {resqNetData.hasSimulator ? (
            <div className="surface-panel overflow-hidden rounded-2xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 bg-[#080C14]/90 px-5 py-3.5">
                <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
                  <Monitor className="h-4 w-4" aria-hidden="true" />
                  <span>RESQ-NET SIMULATOR // /simulator/index.html</span>
                </div>
                <a
                  href="/simulator/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-3 py-1.5 font-mono text-xs font-medium text-cyan-200 transition-colors hover:bg-cyan-500/25"
                >
                  <span>Open Simulator in New Tab</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <iframe
                src="/simulator/index.html"
                title="ResQ-Net Interactive Simulator"
                className="h-[540px] w-full border-0 bg-[#06080D]"
              />
            </div>
          ) : (
            <div className="surface-panel relative overflow-hidden rounded-2xl p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="bg-engineering-grid-fine pointer-events-none absolute inset-0 opacity-45"
              />
              <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl space-y-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded border border-amber-400/35 bg-amber-500/10 px-2.5 py-1 font-mono text-[10.5px] font-semibold tracking-wider text-amber-300 uppercase">
                      <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                      SIMULATOR BUNDLE READY TO MOUNT
                    </span>
                    <span className="rounded border border-slate-700/80 bg-[#080C14] px-2.5 py-1 font-mono text-[10.5px] text-slate-400">
                      public/simulator/index.html
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-white">
                    Standalone Browser Simulator Slot Reserved
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-300">
                    {resqNetData.simulatorNote}
                  </p>

                  <p className="text-xs leading-relaxed text-slate-400">
                    To maintain strict engineering transparency, no mock hardware connection or
                    synthetic simulator is fabricated here. Once the compiled simulator bundle is
                    placed at{' '}
                    <code className="rounded bg-slate-900 px-1.5 py-0.5 text-cyan-300">
                      public/simulator/index.html
                    </code>{' '}
                    and enabled in{' '}
                    <code className="rounded bg-slate-900 px-1.5 py-0.5 text-cyan-300">
                      src/data/resqNet.ts
                    </code>
                    , this section automatically mounts the live interactive iframe and new-tab
                    launcher.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection('resq-hero')}
                    className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/40 bg-cyan-500/10 px-4 py-2.5 font-mono text-xs font-medium text-cyan-200 transition-colors hover:border-cyan-400/70 hover:bg-cyan-500/20"
                  >
                    <Film className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                    <span>Watch Real Hardware Demo</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateHome('projects')}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0B0F17] px-4 py-2.5 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>All Projects</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Bottom Navigation Strip */}
      <div className="bg-[#080C14]/80 py-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigateHome('projects')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0B0F17] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
          >
            <ArrowLeft className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            <span>Back to All Projects</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateHome('contact')}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-electric-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
          >
            <span>Discuss ResQ-Net Architecture</span>
          </button>
        </div>
      </div>

      {/* Accessible Lightbox Preview Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null ? (
          <motion.div
            key="resqnet-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#030509]/90 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0B0F17] shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-3 border-b border-slate-800 bg-[#080C14] px-4 py-3 sm:px-5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="rounded border border-cyan-400/35 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-300 uppercase">
                    {activeItem.category}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {lightboxIndex + 1} / {gallery.length}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous gallery item"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-700/80 bg-[#0B0F17] text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next gallery item"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-700/80 bg-[#0B0F17] text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={closeLightbox}
                    aria-label="Close lightbox"
                    className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-700/80 bg-[#0B0F17] text-slate-200 transition-colors hover:border-red-400/50 hover:text-red-300"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Modal Content */}
              <div className="overflow-y-auto p-4 sm:p-6">
                {activeItem.kind === 'video' && activeItem.src ? (
                  <div className="overflow-hidden rounded-xl border border-slate-800 bg-black">
                    <video
                      src={activeItem.src}
                      controls
                      playsInline
                      className="max-h-[60vh] w-full object-contain"
                    >
                      Your browser does not support embedded MP4 playback.
                    </video>
                  </div>
                ) : activeItem.kind === 'diagram' ? (
                  <ResQNetArchitectureDiagram className="w-full" />
                ) : activeItem.kind === 'photo' && activeItem.src ? (
                  <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#06080D]">
                    <img
                      src={activeItem.src}
                      alt={activeItem.title}
                      className="max-h-[62vh] w-full object-contain"
                    />
                  </div>
                ) : (
                  <TechnicalPlaceholderCard
                    title={activeItem.title}
                    subtitle={activeItem.caption}
                    category={activeItem.category}
                    suggestedFilename={activeItem.suggestedFilename}
                    iconKey={activeItem.iconKey}
                    className="mx-auto max-w-2xl"
                  />
                )}

                <div className="mt-4 border-t border-slate-800/80 pt-4">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {activeItem.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default ResQNetPage;
