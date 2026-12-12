import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  Layers,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import { profile } from '@/data/profile';

const READINESS_SPECS = [
  {
    label: 'Core Domains',
    value: 'EV Powertrain, Li-Ion BMS, Embedded Hardware & Solar PV / BESS',
    icon: Layers,
  },
  {
    label: 'Hardware & Toolchain',
    value: 'STM32, ESP32/ESP8266, Embedded C, Python, MATLAB, KiCad, UART / CAN',
    icon: Cpu,
  },
  {
    label: 'Base Location',
    value: profile.location,
    icon: MapPin,
  },
  {
    label: 'Role Availability',
    value: 'Open for Hardware, EV R&D, Embedded Systems & Validation Roles',
    icon: ShieldCheck,
  },
];

export const ResumeSection: React.FC = () => {
  return (
    <section
      id="resume"
      className="relative border-t border-slate-800/70 bg-[#06080D] py-20 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-engineering-grid-fine opacity-25" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="CURRICULUM VITAE"
          title="Engineering Resume"
          subtitle="Download or inspect Madheshwaran A.K.'s complete engineering CV detailing EV R&D experience, hardware projects, technical toolchains, and verified credentials."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35 }}
          className="surface-panel relative mt-12 overflow-hidden rounded-2xl"
        >
          {/* Top precision accent rule */}
          <div className="h-[2px] w-full bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-600/20" />

          <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10">
            {/* Left: Executive Hardware Engineer Readiness Snapshot */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-300">
                  <FileText className="h-3.5 w-3.5" />
                  Madheshwaran_AK_Resume.pdf
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-emerald-300 uppercase">
                  <CheckCircle2 className="h-3 w-3" />
                  Recruiter Ready
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                {profile.name} — {profile.headline}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                {profile.careerObjective}
              </p>

              {/* Readiness Snapshot Grid */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {READINESS_SPECS.map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={spec.label}
                      className="rounded-xl border border-slate-800/90 bg-[#070A11]/90 p-4"
                    >
                      <div className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-wider text-cyan-400 uppercase">
                        <Icon className="h-3.5 w-3.5" />
                        <span>{spec.label}</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed font-medium text-slate-200">
                        {spec.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Download & Preview Action Console */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-700/80 bg-[#070A11]/95 p-6">
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                  <div>
                    <div className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                      Document Dispatch
                    </div>
                    <div className="mt-1 font-display text-base font-semibold text-white">
                      Full Technical Curriculum Vitae
                    </div>
                  </div>
                  <span className="rounded border border-slate-700 bg-[#111827] px-2 py-1 font-mono text-[10px] font-semibold text-cyan-300">
                    PDF
                  </span>
                </div>

                {/* Primary & Secondary CTAs */}
                <div className="mt-5 flex flex-col gap-3">
                  <a
                    href={profile.resumePath}
                    download="Madheshwaran_AK_Resume.pdf"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_28px_-6px_rgba(37,99,235,0.85)]"
                  >
                    <Download className="h-4 w-4" />
                    Download CV (PDF)
                  </a>

                  <a
                    href={profile.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-300 transition-all hover:border-cyan-400 hover:bg-cyan-500/20"
                  >
                    Preview in New Tab
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>

                {/* Target Roles Strip */}
                <div className="mt-6 border-t border-slate-800/80 pt-5">
                  <div className="font-mono text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                    Target Engineering Roles
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {profile.targetRoles.map((role) => (
                      <span
                        key={role}
                        className="rounded border border-slate-800 bg-[#0B0F17] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
