import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Cpu,
  Gauge,
  Layers,
  Maximize2,
  Radio,
  ShieldCheck,
  Target,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import {
  TechnicalPlaceholderCard,
  UavArchitectureDiagram,
} from '@/components/visuals';
import { uavDroneData } from '@/data/uavDrone';
import type { ProjectGalleryMediaItem, UavStatusStage } from '@/types/portfolio';

export interface UavDronePageProps {
  onNavigateHome: (sectionId?: string) => void;
}

const FEATURE_ICONS = [
  Layers,
  Zap,
  Gauge,
  Compass,
  Cpu,
  Radio,
  ShieldCheck,
  Wrench,
];

const HERO_CATEGORIES = [
  'UAV',
  'Drone Technology',
  'Embedded Systems',
  'Aerial Monitoring',
];

const STATUS_BADGE_MAP: Record<
  UavStatusStage['status'],
  { label: string; badgeClass: string; dotClass: string }
> = {
  completed: {
    label: 'Completed',
    badgeClass: 'border-emerald-400/40 bg-emerald-500/12 text-emerald-300',
    dotClass: 'bg-emerald-400',
  },
  'in-progress': {
    label: 'In Progress',
    badgeClass: 'border-cyan-400/40 bg-cyan-500/12 text-cyan-300',
    dotClass: 'bg-cyan-400',
  },
  planned: {
    label: 'Planned',
    badgeClass: 'border-slate-600/80 bg-slate-800/70 text-slate-300',
    dotClass: 'bg-slate-400',
  },
};

export const UavDronePage: React.FC<UavDronePageProps> = ({ onNavigateHome }) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % uavDroneData.gallery.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + uavDroneData.gallery.length) % uavDroneData.gallery.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex]);

  const activeLightboxItem: ProjectGalleryMediaItem | null =
    lightboxIndex !== null ? uavDroneData.gallery[lightboxIndex] ?? null : null;

  const openPhotoBySrc = (src: string) => {
    const idx = uavDroneData.gallery.findIndex((item) => item.src === src);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  return (
    <div className="relative min-h-screen bg-[#06080D] pb-20 text-slate-100">
      <div className="pointer-events-none fixed inset-0 bg-engineering-grid opacity-25" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb / Back Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 py-4">
          <button
            type="button"
            onClick={() => onNavigateHome('projects')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0B0F17] px-3.5 py-2 font-mono text-xs font-medium text-slate-200 transition-all hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Projects
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-300">
              PROJECT 09 // CUSTOM F450 UAV
            </span>
            <span className="rounded-md border border-slate-800 bg-[#0B0F17] px-2.5 py-1 font-mono text-[11px] text-slate-400">
              Manual Hover Flight Validated
            </span>
          </div>
        </div>

        {/* ====================================================================
         * 1. HERO SECTION
         * ================================================================== */}
        <section className="py-10 sm:py-14">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Hero Left: Title, Categories, Status, Tags */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-6"
            >
              <div className="flex flex-wrap items-center gap-2">
                {HERO_CATEGORIES.map((category) => (
                  <span
                    key={category}
                    className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-medium text-cyan-300"
                  >
                    {category}
                  </span>
                ))}
              </div>

              <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
                UAV Drone Development for Aerial Site Survey &amp; Monitoring
              </h1>

              <p className="mt-3 font-mono text-xs text-blue-300/95 sm:text-sm">
                {uavDroneData.subtitle}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {uavDroneData.summary}
              </p>

              {/* Verified Build Status Pill */}
              <div className="mt-5 inline-flex items-center gap-2.5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2.5">
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                <span className="font-mono text-xs font-medium text-emerald-200">
                  {uavDroneData.statusBanner}
                </span>
              </div>

              {/* Technical Tags */}
              <div className="mt-6 flex flex-wrap gap-2">
                {uavDroneData.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-800 bg-[#0B0F17] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Hardware Quick Readout Strip */}
              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: 'Airframe', value: 'F450 X-Quad' },
                  { label: 'Propulsion', value: '4× 1000KV' },
                  { label: 'Speed Ctrl', value: '4× 30A ESC' },
                  { label: 'Flight Ctrl', value: 'KK2.1.5' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-slate-800/90 bg-[#0B0F17]/90 px-3.5 py-3"
                  >
                    <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                      {stat.label}
                    </div>
                    <div className="mt-1 font-display text-sm font-bold text-white">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Hero Right: Main Real Flight Photo + Top-Down Build Thumbnail */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="lg:col-span-6"
            >
              <div className="surface-panel overflow-hidden rounded-2xl">
                <div className="flex items-center justify-between border-b border-slate-800/90 bg-[#070A11] px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-cyan-400" />
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-200 uppercase">
                      LIVE FLIGHT TEST // F450 MANUAL HOVER
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openPhotoBySrc(uavDroneData.heroImage)}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-300 hover:text-cyan-200"
                  >
                    <Maximize2 className="h-3 w-3" />
                    Expand
                  </button>
                </div>

                <div className="relative bg-[#070A11]">
                  <button
                    type="button"
                    onClick={() => openPhotoBySrc(uavDroneData.heroImage)}
                    className="group relative block w-full text-left"
                    aria-label="Inspect full-size hover flight photograph"
                  >
                    <div className="aspect-[16/11] w-full overflow-hidden">
                      <img
                        src={uavDroneData.heroImage}
                        alt={uavDroneData.heroImageAlt}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06080D]/80 via-transparent to-transparent" />
                  </button>

                  {/* Top-Down Build Quick Thumbnail Overlay */}
                  <button
                    type="button"
                    onClick={() => openPhotoBySrc('/images/uav/f450-top-assembly.jpg')}
                    aria-label="Inspect top-down F450 hardware assembly photograph"
                    className="group absolute right-3 bottom-3 flex items-center gap-2.5 rounded-xl border border-slate-700/90 bg-[#06080D]/90 p-1.5 pr-3 text-left backdrop-blur-md transition-all hover:border-cyan-400/60"
                  >
                    <img
                      src="/images/uav/f450-top-assembly.jpg"
                      alt="Top-down view of the assembled F450 quadcopter airframe"
                      className="h-12 w-16 rounded-lg object-cover"
                    />
                    <div>
                      <div className="font-mono text-[10px] font-semibold tracking-wider text-cyan-300 uppercase">
                        Top-Down Build
                      </div>
                      <div className="text-[11px] text-slate-300 group-hover:text-white">
                        Inspect Airframe
                      </div>
                    </div>
                  </button>
                </div>

                <div className="border-t border-slate-800/80 bg-[#070A11]/90 px-4 py-3 font-mono text-[11px] text-slate-400">
                  Real prototype test: FlySky FS-CT6B 2.4 GHz manual hover flight with KK2.1.5 stabilization.
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ====================================================================
         * 2. PROJECT OVERVIEW
         * ================================================================== */}
        <section className="border-t border-slate-800/70 py-12 sm:py-16">
          <div className="flex items-center gap-3">
            <span className="rounded border border-cyan-400/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-300">
              02
            </span>
            <span className="font-mono text-xs tracking-[0.18em] text-slate-400 uppercase">
              PROJECT OVERVIEW
            </span>
          </div>
          <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
            Custom F450 Multi-Rotor Platform
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="surface-panel rounded-2xl p-6 sm:p-8 lg:col-span-8">
              <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                {uavDroneData.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="surface-panel rounded-2xl p-6 lg:col-span-4">
              <div className="font-mono text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
                Verified Build Scope
              </div>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>Discrete F450 hardware build from individual components</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>Matched 1000KV BLDC + 30A ESC + 2200 mAh LiPo propulsion</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>KK2.1.5 gyro/accelerometer attitude stabilization &amp; LCD tuning</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>FlySky FS-CT6B 2.4 GHz 6-channel line-of-sight manual control</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ====================================================================
         * 3. PROJECT OBJECTIVES
         * ================================================================== */}
        <section className="border-t border-slate-800/70 py-12 sm:py-16">
          <div className="flex items-center gap-3">
            <span className="rounded border border-cyan-400/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-300">
              03
            </span>
            <span className="font-mono text-xs tracking-[0.18em] text-slate-400 uppercase">
              ENGINEERING GOALS
            </span>
          </div>
          <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
            Project Objectives
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {uavDroneData.objectives.map((objective, idx) => (
              <div
                key={objective}
                className="surface-panel surface-panel-hover flex items-start gap-3.5 rounded-xl p-5"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/10 font-mono text-xs font-bold text-cyan-300">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                    <Target className="h-3 w-3 text-blue-400" />
                    Objective {String(idx + 1).padStart(2, '0')}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {objective}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ====================================================================
         * 4. HARDWARE ARCHITECTURE
         * ================================================================== */}
        <section className="border-t border-slate-800/70 py-12 sm:py-16">
          <div className="flex items-center gap-3">
            <span className="rounded border border-cyan-400/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-300">
              04
            </span>
            <span className="font-mono text-xs tracking-[0.18em] text-slate-400 uppercase">
              POWER &amp; CONTROL TOPOLOGY
            </span>
          </div>
          <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
            Hardware Architecture
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-400">
            Strictly verified electrical and RF signal topology reflecting the installed F450 Bill of Materials: 2200 mAh LiPo power distribution to four 30A ESCs and 1000KV BLDC motors, coordinated by the KK2.1.5 flight controller and FlySky FS-CT6B 6-channel radio link.
          </p>

          <div className="mt-6">
            <UavArchitectureDiagram interactive defaultView="all" />
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-slate-800/90 bg-[#0B0F17]/90 p-5">
              <div className="font-mono text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
                High-Current Power Path
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                2200 mAh LiPo connects through an XT60 connector to the F450 power distribution center plate, feeding parallel DC rails to four 30A ESCs and 5 V BEC logic power to the KK2.1.5 board.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800/90 bg-[#0B0F17]/90 p-5">
              <div className="font-mono text-[11px] font-semibold tracking-wider text-blue-300 uppercase">
                Manual RF &amp; Stabilization Loop
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                FlySky FS-CT6B 2.4 GHz transmitter commands reach the 6-channel receiver and feed into the KK2.1.5 flight controller, which mixes stick inputs with onboard gyro/accelerometer stabilization.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800/90 bg-[#0B0F17]/90 p-5">
              <div className="font-mono text-[11px] font-semibold tracking-wider text-slate-300 uppercase">
                Architecture Integrity Note
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Current hardware configuration is a manual stabilized line-of-sight quadcopter. Autonomous GPS navigation, obstacle avoidance, and live FPV video links are not installed in this build.
              </p>
            </div>
          </div>
        </section>

        {/* ====================================================================
         * 5. TECHNICAL SPECIFICATIONS (9-ROW BOM TABLE + 8 FEATURES)
         * ================================================================== */}
        <section className="border-t border-slate-800/70 py-12 sm:py-16">
          <div className="flex items-center gap-3">
            <span className="rounded border border-cyan-400/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-300">
              05
            </span>
            <span className="font-mono text-xs tracking-[0.18em] text-slate-400 uppercase">
              BILL OF MATERIALS &amp; FEATURES
            </span>
          </div>
          <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
            Technical Specifications
          </h2>

          {/* Responsive 3-Column Hardware BOM Table */}
          <div className="surface-panel mt-6 overflow-hidden rounded-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/90 bg-[#070A11] px-5 py-3.5">
              <span className="font-mono text-xs font-semibold tracking-wider text-slate-200 uppercase">
                Verified Hardware Bill of Materials (BOM)
              </span>
              <span className="rounded border border-slate-800 bg-[#0B0F17] px-2.5 py-0.5 font-mono text-[11px] text-cyan-300">
                09 Installed Subsystems
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-800/90 bg-[#080C14]">
                    <th className="px-5 py-3.5 font-mono text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
                      Component
                    </th>
                    <th className="px-5 py-3.5 font-mono text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
                      Quantity
                    </th>
                    <th className="px-5 py-3.5 font-mono text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
                      Specification
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {uavDroneData.bomTable.map((row) => (
                    <tr
                      key={row.itemNumber}
                      className="transition-colors hover:bg-slate-900/45"
                    >
                      <td className="px-5 py-4 align-top">
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 rounded border border-slate-800 bg-[#070A11] px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                            {row.itemNumber}
                          </span>
                          <div>
                            <div className="text-sm font-semibold text-white">
                              {row.component}
                            </div>
                            <div className="mt-0.5 text-xs text-slate-400">
                              {row.role}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 align-top whitespace-nowrap">
                        <span className="inline-flex rounded-md border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 font-mono text-xs font-medium text-blue-200">
                          {row.quantity}
                        </span>
                      </td>
                      <td className="px-5 py-4 align-top text-sm text-slate-200">
                        {row.specification}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 8 Technical Features Grid */}
          <div className="mt-10">
            <h3 className="font-display text-xl font-bold text-white">
              Core Technical Features
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {uavDroneData.technicalFeatures.map((feature, idx) => {
                const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
                return (
                  <div
                    key={feature.id}
                    className="surface-panel surface-panel-hover rounded-xl p-5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="font-mono text-[11px] text-slate-500">
                        {feature.number}
                      </span>
                    </div>
                    <h4 className="mt-4 font-display text-sm font-semibold text-white">
                      {feature.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ====================================================================
         * 6. WORKING PRINCIPLE
         * ================================================================== */}
        <section className="border-t border-slate-800/70 py-12 sm:py-16">
          <div className="flex items-center gap-3">
            <span className="rounded border border-cyan-400/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-300">
              06
            </span>
            <span className="font-mono text-xs tracking-[0.18em] text-slate-400 uppercase">
              FLIGHT CONTROL &amp; THRUST FLOW
            </span>
          </div>
          <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
            Working Principle
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-5">
            {uavDroneData.workingPrinciple.map((stage) => (
              <div
                key={stage.step}
                className="surface-panel surface-panel-hover relative flex flex-col rounded-xl p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-md border border-cyan-400/35 bg-cyan-500/10 px-2 py-0.5 font-mono text-xs font-bold text-cyan-300">
                    STEP {stage.step}
                  </span>
                </div>
                <h3 className="mt-3.5 font-display text-sm font-semibold text-white">
                  {stage.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ====================================================================
         * 7. PROJECT DEVELOPMENT & ASSEMBLY
         * ================================================================== */}
        <section className="border-t border-slate-800/70 py-12 sm:py-16">
          <div className="flex items-center gap-3">
            <span className="rounded border border-cyan-400/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-300">
              07
            </span>
            <span className="font-mono text-xs tracking-[0.18em] text-slate-400 uppercase">
              BENCH BUILD &amp; CALIBRATION
            </span>
          </div>
          <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
            Project Development &amp; Assembly
          </h2>

          <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Left: Factual Assembly Notes */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {uavDroneData.developmentNotes.map((note, idx) => (
                <div
                  key={note.title}
                  className="surface-panel surface-panel-hover rounded-xl p-5"
                >
                  <div className="font-mono text-[10px] font-semibold tracking-wider text-cyan-400 uppercase">
                    Assembly Phase {String(idx + 1).padStart(2, '0')}
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-white">
                    {note.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {note.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Right: Real Top-Down Assembly Photo */}
            <div className="surface-panel overflow-hidden rounded-2xl lg:col-span-5">
              <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#070A11] px-4 py-2.5">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-200 uppercase">
                  TOP-DOWN AIRFRAME BUILD
                </span>
                <button
                  type="button"
                  onClick={() => openPhotoBySrc('/images/uav/f450-top-assembly.jpg')}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-300 hover:text-cyan-200"
                >
                  <Maximize2 className="h-3 w-3" />
                  Zoom
                </button>
              </div>
              <button
                type="button"
                onClick={() => openPhotoBySrc('/images/uav/f450-top-assembly.jpg')}
                className="group block w-full overflow-hidden bg-[#070A11] text-left"
                aria-label="Enlarge top-down F450 quadcopter assembly photograph"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="/images/uav/f450-top-assembly.jpg"
                    alt="Top-down real photograph of the custom F450 quadcopter showing 4x 1000KV BLDC motors, 30A ESCs, KK2.1.5 controller, and CW/CCW propellers"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </button>
              <div className="border-t border-slate-800/80 bg-[#070A11]/90 px-4 py-3 text-xs leading-relaxed text-slate-400">
                Completed F450 X-frame layout with central KK2.1.5 mounting, arm-routed 30A ESCs, and counter-rotating CW/CCW propellers.
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
         * 8. APPLICATIONS (DEMONSTRATED CAPABILITIES VS INTENDED APPLICATIONS)
         * ================================================================== */}
        <section className="border-t border-slate-800/70 py-12 sm:py-16">
          <div className="flex items-center gap-3">
            <span className="rounded border border-cyan-400/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-300">
              08
            </span>
            <span className="font-mono text-xs tracking-[0.18em] text-slate-400 uppercase">
              VERIFIED SCOPE VS TARGET MISSIONS
            </span>
          </div>
          <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
            Applications
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-400">
            Clear distinction between what has already been physically demonstrated on this F450 prototype and the intended engineering survey applications planned for future payload upgrades.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Column: Demonstrated Capabilities */}
            <div className="surface-panel flex flex-col justify-between overflow-hidden rounded-2xl border-emerald-500/30 lg:col-span-5">
              <div className="h-[2px] w-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-transparent" />
              <div className="flex-1 p-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Demonstrated Capabilities (Verified Today)
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  Validated Flight &amp; Bench Milestones
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  Physically verified on the assembled F450 quadcopter prototype without overstating unbuilt autonomy.
                </p>

                <ul className="mt-5 space-y-3.5">
                  {uavDroneData.demonstratedCapabilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-800/90 bg-[#070A11]/90 p-3.5 text-sm leading-relaxed text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Intended Applications (5 items) */}
            <div className="surface-panel overflow-hidden rounded-2xl lg:col-span-7">
              <div className="h-[2px] w-full bg-gradient-to-r from-blue-600 via-cyan-400/60 to-transparent" />
              <div className="p-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/35 bg-blue-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-blue-200">
                  <Clock className="h-3.5 w-3.5 text-cyan-300" />
                  Intended Applications (Future Payload Expansion)
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  Target Aerial Survey &amp; Monitoring Missions
                </h3>

                <div className="mt-5 space-y-3">
                  {uavDroneData.intendedApplications.map((app, idx) => (
                    <div
                      key={app.id}
                      className="rounded-xl border border-slate-800/90 bg-[#070A11]/90 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="rounded border border-slate-700 bg-[#111827] px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-300">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <h4 className="font-display text-sm font-semibold text-white">
                            {app.title}
                          </h4>
                        </div>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        {app.description}
                      </p>
                      <p className="mt-2 font-mono text-[11px] text-slate-400">
                        {app.readinessNote}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
         * 9. PROJECT IMAGE GALLERY (WITH CLICKABLE LIGHTBOX)
         * ================================================================== */}
        <section className="border-t border-slate-800/70 py-12 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <span className="rounded border border-cyan-400/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-300">
                  09
                </span>
                <span className="font-mono text-xs tracking-[0.18em] text-slate-400 uppercase">
                  HARDWARE MEDIA &amp; SCHEMATIC ARCHIVE
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                Project Image Gallery
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">
                Real F450 build and hover-flight photographs paired with the interactive architecture schematic and clearly labelled technical schematic placeholders for upcoming bench close-ups. Click any card to open the Lightbox.
              </p>
            </div>
            <span className="rounded-md border border-slate-800 bg-[#0B0F17] px-3 py-1 font-mono text-xs text-slate-400">
              {String(uavDroneData.gallery.length).padStart(2, '0')} Gallery Items
            </span>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {uavDroneData.gallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="surface-panel surface-panel-hover group flex flex-col overflow-hidden rounded-2xl text-left"
              >
                {item.kind === 'photo' && item.src ? (
                  <>
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#070A11]">
                      <img
                        src={item.src}
                        alt={item.caption}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06080D]/80 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 rounded-md border border-emerald-400/40 bg-[#06080D]/85 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300 backdrop-blur-md">
                        REAL PHOTO
                      </span>
                      <span className="absolute right-3 bottom-3 rounded-md border border-slate-700/80 bg-[#06080D]/85 p-1.5 text-slate-300 backdrop-blur-md transition-colors group-hover:border-cyan-400/50 group-hover:text-cyan-300">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="font-mono text-[10px] tracking-wider text-cyan-400 uppercase">
                          {item.category}
                        </div>
                        <h3 className="mt-1 font-display text-sm font-semibold text-white group-hover:text-cyan-200">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-400">
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  </>
                ) : item.kind === 'diagram' ? (
                  <>
                    <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden bg-[#070A11] bg-engineering-grid-fine p-5">
                      <span className="absolute top-3 left-3 rounded-md border border-cyan-400/40 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-300">
                        INTERACTIVE DIAGRAM
                      </span>
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/35 bg-cyan-500/10 text-cyan-300">
                        <Layers className="h-7 w-7" />
                      </div>
                      <div className="mt-3 text-center font-mono text-[11px] font-semibold text-slate-200">
                        F450 Power &amp; Control Block Diagram
                      </div>
                      <span className="mt-1 font-mono text-[10px] text-cyan-400">
                        Click to inspect full diagram
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="font-mono text-[10px] tracking-wider text-cyan-400 uppercase">
                          {item.category}
                        </div>
                        <h3 className="mt-1 font-display text-sm font-semibold text-white group-hover:text-cyan-200">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-400">
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="h-full w-full">
                    <TechnicalPlaceholderCard
                      title={item.title}
                      subtitle={item.caption}
                      category={item.category}
                      suggestedFilename={item.suggestedFilename}
                      iconKey={item.iconKey}
                      className="h-full border-0"
                    />
                  </div>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* ====================================================================
         * 10. CURRENT DEVELOPMENT STATUS
         * ================================================================== */}
        <section className="border-t border-slate-800/70 py-12 sm:py-16">
          <div className="flex items-center gap-3">
            <span className="rounded border border-cyan-400/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-300">
              10
            </span>
            <span className="font-mono text-xs tracking-[0.18em] text-slate-400 uppercase">
              HONEST ENGINEERING PROGRESS
            </span>
          </div>
          <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
            Current Development Status
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-400">
            Transparent 5-stage milestone log grounded directly in completed assembly, calibration, and demonstrated manual hover tests.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-5">
            {uavDroneData.developmentStatus.map((item) => {
              const badge = STATUS_BADGE_MAP[item.status];
              return (
                <div
                  key={item.stage}
                  className="surface-panel flex flex-col justify-between rounded-xl p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                        {item.stage}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold ${badge.badgeClass}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${badge.dotClass}`} />
                        {badge.label}
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-display text-sm font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom Back-to-Projects CTA */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800/90 bg-[#0B0F17]/90 px-6 py-5">
          <div>
            <div className="font-mono text-[11px] tracking-wider text-cyan-300 uppercase">
              Continue Exploring Portfolio
            </div>
            <p className="mt-1 text-sm text-slate-300">
              Return to all 9 hardware, EV powertrain, embedded, and energy projects.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateHome('projects')}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Projects
          </button>
        </div>
      </div>

      {/* ======================================================================
       * ACCESSIBLE GALLERY LIGHTBOX MODAL
       * ==================================================================== */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#030509]/90 p-3 backdrop-blur-md sm:p-6"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="uav-lightbox-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0B0F17] shadow-2xl"
            >
              {/* Lightbox Header */}
              <div className="flex items-center justify-between gap-4 border-b border-slate-800/90 bg-[#070A11] px-5 py-3.5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono text-[11px]">
                    <span className="text-cyan-300 uppercase">
                      {activeLightboxItem.category}
                    </span>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400">
                      {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                      {String(uavDroneData.gallery.length).padStart(2, '0')}
                    </span>
                  </div>
                  <h3
                    id="uav-lightbox-title"
                    className="mt-0.5 truncate font-display text-base font-bold text-white sm:text-lg"
                  >
                    {activeLightboxItem.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + uavDroneData.gallery.length) %
                          uavDroneData.gallery.length
                      )
                    }
                    aria-label="Previous gallery item"
                    className="rounded-lg border border-slate-700 bg-[#111827] p-2 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex + 1) % uavDroneData.gallery.length
                      )
                    }
                    aria-label="Next gallery item"
                    className="rounded-lg border border-slate-700 bg-[#111827] p-2 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Close gallery lightbox"
                    className="rounded-lg border border-slate-700 bg-[#111827] p-2 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Lightbox Media Stage */}
              <div className="overflow-y-auto p-5 sm:p-6">
                {activeLightboxItem.kind === 'photo' && activeLightboxItem.src ? (
                  <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#06080D]">
                    <img
                      src={activeLightboxItem.src}
                      alt={activeLightboxItem.caption}
                      className="max-h-[65vh] w-full object-contain"
                    />
                  </div>
                ) : activeLightboxItem.kind === 'diagram' ? (
                  <UavArchitectureDiagram interactive defaultView="all" />
                ) : (
                  <TechnicalPlaceholderCard
                    title={activeLightboxItem.title}
                    subtitle={activeLightboxItem.caption}
                    category={activeLightboxItem.category}
                    suggestedFilename={activeLightboxItem.suggestedFilename}
                    iconKey={activeLightboxItem.iconKey}
                  />
                )}

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {activeLightboxItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UavDronePage;
