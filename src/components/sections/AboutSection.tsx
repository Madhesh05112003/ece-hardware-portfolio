import { motion } from 'framer-motion';
import {
  BatteryCharging,
  CircuitBoard,
  Cpu,
  Gauge,
  GraduationCap,
  MapPin,
  Sun,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import { profile } from '@/data/profile';
import type { ProfileHighlight } from '@/types/portfolio';

const HIGHLIGHT_ICONS: Record<ProfileHighlight['icon'], LucideIcon> = {
  circuit: CircuitBoard,
  zap: Zap,
  gauge: Gauge,
  battery: BatteryCharging,
  cpu: Cpu,
  wrench: Wrench,
  sun: Sun,
};

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-b border-slate-800/70 bg-[#06080D] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="ABOUT ENGINEER"
          title="Hardware-First Engineering Across EV Powertrains & Embedded Systems"
          subtitle="Bridging circuit-level troubleshooting, microcontroller firmware, lithium-ion battery diagnostics, and full-system hardware validation."
        />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Precision-Framed Executive Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="surface-panel relative overflow-hidden rounded-2xl p-3 sm:p-4">
              {/* Precision Corner Reticles */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 border-t-2 border-l-2 border-cyan-400/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 right-2.5 h-3.5 w-3.5 border-t-2 border-r-2 border-cyan-400/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b-2 border-l-2 border-cyan-400/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2.5 bottom-2.5 h-3.5 w-3.5 border-r-2 border-b-2 border-cyan-400/70"
              />

              {/* Top Telemetry Caption */}
              <div className="mb-3 flex items-center justify-between px-1 font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
                <span className="inline-flex items-center gap-1.5 text-cyan-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
                  ENGINEER PROFILE
                </span>
                <span>ID // ECE-2025</span>
              </div>

              {/* Portrait Frame */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-slate-800/90 bg-[#0B0F17]">
                <img
                  src={profile.portraitPath}
                  alt={`${profile.name} — ${profile.headline}`}
                  className="h-full w-full object-cover object-top"
                  loading="eager"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#06080D]/90 via-[#06080D]/35 to-transparent"
                />
                <div className="absolute inset-x-3 bottom-3 rounded-lg border border-slate-700/70 bg-[#06080D]/80 px-3.5 py-2.5 backdrop-blur-md">
                  <p className="font-display text-sm font-semibold text-white">
                    {profile.name}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-cyan-300/90">
                    {profile.identity}
                  </p>
                </div>
              </div>

              {/* Precision Metadata Footer */}
              <div className="mt-3.5 space-y-2 rounded-xl border border-slate-800/80 bg-[#080C14]/90 p-3.5">
                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <GraduationCap
                    className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
                    aria-hidden="true"
                  />
                  <span>{profile.educationSummary}</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-electric-400"
                    aria-hidden="true"
                  />
                  <span>{profile.location}</span>
                </div>
                <div className="mt-2 border-t border-slate-800/80 pt-2.5">
                  <p className="inline-flex items-center gap-2 font-mono text-[11px] text-emerald-300/90">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                      aria-hidden="true"
                    />
                    {profile.availabilityStatus}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: ECE Background, Career Objective, 7 Focus Areas & Target Roles */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-7 lg:col-span-7"
          >
            {/* ECE Background & Narrative */}
            <div className="space-y-4">
              {profile.aboutSummary.map((paragraph, idx) => (
                <p key={idx} className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Career Objective Callout */}
            <div className="rounded-xl border border-electric-500/25 bg-gradient-to-r from-electric-600/10 via-[#0B0F17] to-cyan-500/5 p-4 sm:p-5">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-cyan-300 uppercase">
                Career Objective
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {profile.careerObjective}
              </p>
            </div>

            {/* 7 Core Engineering Focus Areas */}
            <div>
              <div className="mb-3.5 flex items-center justify-between">
                <h3 className="font-mono text-xs font-semibold tracking-[0.18em] text-slate-300 uppercase">
                  Core Engineering Focus Areas
                </h3>
                <span className="font-mono text-[11px] text-slate-500">
                  0{profile.aboutHighlights.length} DOMAINS
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {profile.aboutHighlights.map((item, idx) => {
                  const Icon = HIGHLIGHT_ICONS[item.icon];
                  const isLastOdd =
                    idx === profile.aboutHighlights.length - 1 &&
                    profile.aboutHighlights.length % 2 === 1;

                  return (
                    <div
                      key={item.id}
                      className={`surface-panel surface-panel-hover rounded-xl p-4 ${
                        isLastOdd ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <h4 className="font-display text-sm font-semibold text-slate-100">
                            {item.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-slate-400">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Compact Target Engineering Roles Strip */}
            <div className="rounded-xl border border-slate-800/80 bg-[#0B0F17]/90 p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-mono text-[11px] font-semibold tracking-[0.18em] text-slate-400 uppercase">
                  Target Engineering Roles
                </h3>
                <span className="font-mono text-[10px] tracking-widest text-cyan-400/80 uppercase">
                  FULL-TIME / R&amp;D
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {profile.targetRoles.map((role) => (
                  <span
                    key={role}
                    className="rounded-md border border-slate-700/80 bg-[#111827] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200 transition-colors hover:border-cyan-400/45 hover:text-cyan-200"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
