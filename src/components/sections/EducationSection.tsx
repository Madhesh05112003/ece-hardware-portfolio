import React from 'react';
import { motion } from 'framer-motion';
import {
  BadgeCheck,
  BookOpen,
  Cpu,
  GraduationCap,
  MapPin,
  Sun,
  Wrench,
  Zap,
} from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import { certifications, education } from '@/data/credentials';
import type { CertificationItem } from '@/types/portfolio';

const DOMAIN_META: Record<
  CertificationItem['domain'],
  {
    icon: React.ComponentType<{ className?: string }>;
    badgeClass: string;
  }
> = {
  'EV & BMS': {
    icon: Zap,
    badgeClass: 'border-cyan-400/35 bg-cyan-500/10 text-cyan-300',
  },
  'Embedded & Coding': {
    icon: Cpu,
    badgeClass: 'border-blue-400/35 bg-blue-500/10 text-blue-300',
  },
  'Solar & Energy': {
    icon: Sun,
    badgeClass: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300',
  },
  'Hands-On Training': {
    icon: Wrench,
    badgeClass: 'border-slate-500/45 bg-slate-500/15 text-slate-200',
  },
};

export const EducationSection: React.FC = () => {
  const primaryDegree = education[0];

  return (
    <section
      id="education"
      className="relative border-t border-slate-800/70 bg-[#0B0F17] py-20 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-engineering-grid opacity-25" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="ACADEMIC & CREDENTIALS"
          title="Education & Certifications"
          subtitle="Undergraduate Electronics and Communication Engineering foundation strengthened by specialized industry certifications in EV powertrains, BMS, embedded systems, and Solar PV."
        />

        {/* Featured Primary Degree Panel */}
        {primaryDegree && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35 }}
            className="surface-panel surface-panel-hover relative mt-12 overflow-hidden rounded-2xl"
          >
            <div className="h-[2px] w-full bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-600/20" />

            <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
              {/* Left: Degree Identity */}
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-300">
                    <GraduationCap className="h-3.5 w-3.5" />
                    Undergraduate Degree
                  </span>
                  <span className="rounded-md border border-slate-700/80 bg-[#070A11] px-2.5 py-1 font-mono text-xs text-slate-300">
                    Class of {primaryDegree.year}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {primaryDegree.degree} ({primaryDegree.year})
                </h3>

                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-300">
                  <span className="font-medium text-blue-200">
                    {primaryDegree.institution}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                    {primaryDegree.location}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    'Analog & Digital Electronics',
                    'Power Electronics',
                    'Microcontrollers & Embedded C',
                    'Control & Communication Systems',
                  ].map((course) => (
                    <span
                      key={course}
                      className="rounded border border-slate-800 bg-[#070A11]/90 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right: CGPA Telemetry Box */}
              <div className="lg:col-span-4">
                <div className="rounded-xl border border-slate-700/80 bg-[#070A11]/95 p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold tracking-widest text-slate-400 uppercase">
                      Academic Performance
                    </span>
                    <BookOpen className="h-4 w-4 text-cyan-400" />
                  </div>

                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-bold text-white">
                      {primaryDegree.scoreValue}
                    </span>
                    <span className="font-mono text-xs text-cyan-300 uppercase">
                      {primaryDegree.scoreLabel} / 10.0
                    </span>
                  </div>

                  {/* Subtle Precision Bar */}
                  <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400"
                      style={{ width: '79.8%' }}
                    />
                  </div>

                  <p className="mt-3 font-mono text-[11px] text-slate-400">
                    First-Class Engineering Standing • Verified Transcript
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Certifications & Hands-On Training Grid */}
        <div className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <BadgeCheck className="h-5 w-5 text-cyan-400" />
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                Technical Certifications & Hands-On Training
              </h3>
            </div>
            <span className="rounded-md border border-slate-800 bg-[#070A11] px-3 py-1 font-mono text-xs text-slate-400">
              {String(certifications.length).padStart(2, '0')} Verified Credentials
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, idx) => {
              const meta = DOMAIN_META[cert.domain];
              const Icon = meta.icon;

              return (
                <motion.article
                  key={cert.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.24) }}
                  className="surface-panel surface-panel-hover flex flex-col justify-between rounded-xl p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${meta.badgeClass}`}
                      >
                        <Icon className="h-3 w-3" />
                        {cert.domain}
                      </span>

                      {cert.year && (
                        <span className="rounded border border-slate-800 bg-[#070A11] px-2 py-0.5 font-mono text-[11px] text-slate-400">
                          {cert.year}
                        </span>
                      )}
                    </div>

                    <h4 className="mt-3.5 font-display text-base font-semibold leading-snug text-white">
                      {cert.title}
                    </h4>

                    {cert.issuer && (
                      <p className="mt-1 font-mono text-xs text-blue-300/90">
                        {cert.issuer}
                      </p>
                    )}

                    {cert.focus && (
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                        {cert.focus}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-800/70 pt-3">
                    <span className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                      CRED // {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-[10px] text-cyan-400/80">
                      Completed
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
