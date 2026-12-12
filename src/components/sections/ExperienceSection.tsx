import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, ChevronRight, Cpu, Layers } from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import { experiences } from '@/data/experience';

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="relative border-t border-slate-800/70 bg-[#0B0F17] py-20 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-pcb-dots opacity-25" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="INDUSTRY EXPERIENCE"
          title="Engineering Experience"
          subtitle="Hands-on field and R&D execution across electric vehicle powertrain validation, lithium-ion BMS integration, controller calibration, and Solar PV / BESS telemetry commissioning."
        />

        {/* Vertical Timeline */}
        <div className="relative mt-12">
          {/* Precision vertical rail */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-4 w-px bg-gradient-to-b from-cyan-400/80 via-blue-500/45 to-slate-800/40 sm:left-6"
          />

          <div className="space-y-8">
            {experiences.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="relative pl-12 sm:pl-16"
              >
                {/* Timeline Node */}
                <div
                  aria-hidden="true"
                  className="absolute top-6 left-4 flex -translate-x-1/2 items-center justify-center sm:left-6"
                >
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                      item.isCurrent
                        ? 'border-cyan-400 bg-[#06080D] shadow-[0_0_14px_rgba(34,211,238,0.65)]'
                        : 'border-blue-500/70 bg-[#06080D]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        item.isCurrent ? 'bg-cyan-400' : 'bg-blue-400'
                      }`}
                    />
                  </span>
                </div>

                {/* Role Card */}
                <div className="surface-panel surface-panel-hover overflow-hidden rounded-2xl">
                  {/* Card Header */}
                  <div className="border-b border-slate-800/80 bg-[#070A11]/75 px-5 py-5 sm:px-7">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-[#111827] px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-300">
                            <Briefcase className="h-3 w-3 text-cyan-400" />
                            ROLE // {String(idx + 1).padStart(2, '0')}
                          </span>
                          {item.isCurrent && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-300 uppercase">
                              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                              Active Role
                            </span>
                          )}
                        </div>

                        <h3 className="mt-2.5 font-display text-xl font-bold text-white sm:text-2xl">
                          {item.role}
                        </h3>

                        <p className="mt-1.5 font-mono text-xs text-blue-300/90">
                          {item.domain}
                        </p>
                      </div>

                      {/* Period Badge */}
                      <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-slate-700/80 bg-[#0B0F17] px-3.5 py-2 font-mono text-xs font-medium text-slate-200">
                        <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                        <span>{item.period}</span>
                      </div>
                    </div>

                    {/* Core Focus Areas */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="inline-flex items-center gap-1.5 rounded-md border border-blue-500/25 bg-blue-500/10 px-2.5 py-1 font-mono text-[11px] text-blue-200"
                        >
                          <Layers className="h-3 w-3 text-cyan-400" />
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-7">
                    <p className="text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                      {item.summary}
                    </p>

                    <div className="mt-6">
                      <h4 className="font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                        Key Engineering Deliverables & Validation
                      </h4>
                      <ul className="mt-3.5 space-y-3">
                        {item.responsibilities.map((responsibility) => (
                          <li
                            key={responsibility}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                          >
                            <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                            <span>{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technical Stack Strip */}
                    <div className="mt-6 border-t border-slate-800/80 pt-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                          <Cpu className="h-3.5 w-3.5 text-blue-400" />
                          Systems & Tools:
                        </span>
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-slate-800 bg-[#070A11] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
