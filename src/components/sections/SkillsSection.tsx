import { motion } from 'framer-motion';
import {
  CircuitBoard,
  Code2,
  Cpu,
  Sun,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import { skillCategories } from '@/data/skills';
import type { SkillCategoryId } from '@/types/portfolio';

const CATEGORY_ICONS: Record<SkillCategoryId, LucideIcon> = {
  hardware: CircuitBoard,
  'electric-vehicles': Zap,
  'embedded-systems': Cpu,
  software: Code2,
  'energy-systems': Sun,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative border-b border-slate-800/70 bg-[#0B0F17]/60 py-20 sm:py-24"
    >
      {/* Subtle coordinate background */}
      <div
        aria-hidden="true"
        className="bg-engineering-grid-fine pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="TECHNICAL CAPABILITIES"
          title="Engineering Skills & Hardware Toolchain"
          subtitle="Structured domain proficiency across electronic hardware design, electric vehicle powertrains, embedded microcontrollers, simulation software, and solar/BESS commissioning."
        />

        {/* Balanced 6-column responsive grid: 3 cards top row + 2 wider cards bottom row on desktop */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
          {skillCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id];
            const isCyan = category.accent === 'cyan';

            // Balanced placement: indices 0,1,2 -> lg:col-span-2; indices 3,4 -> lg:col-span-3
            // On md (6 cols): indices 0-3 -> md:col-span-3 (2 per row); index 4 -> md:col-span-6
            const spanClass =
              idx < 3
                ? 'md:col-span-3 lg:col-span-2'
                : idx === 3
                  ? 'md:col-span-3 lg:col-span-3'
                  : 'md:col-span-6 lg:col-span-3';

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`surface-panel surface-panel-hover relative flex flex-col overflow-hidden rounded-2xl p-5 sm:p-6 ${spanClass}`}
              >
                {/* Top accent hairline */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${
                    isCyan ? 'via-cyan-400/55' : 'via-electric-500/60'
                  } to-transparent`}
                />

                {/* Category Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        isCyan
                          ? 'border-cyan-400/30 bg-cyan-500/10 text-cyan-300'
                          : 'border-electric-500/35 bg-electric-600/15 text-electric-400'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="font-mono text-[10px] font-medium tracking-[0.18em] text-slate-400 uppercase">
                        {category.shortCode}
                      </span>
                      <h3 className="font-display text-lg font-semibold tracking-tight text-slate-50">
                        {category.title}
                      </h3>
                    </div>
                  </div>

                  <span className="rounded border border-slate-700/80 bg-[#080C14] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                    {category.skills.length} SKILLS
                  </span>
                </div>

                {/* Domain Tagline */}
                <p className="mt-3 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {category.tagline}
                </p>

                <div className="my-4 h-px w-full bg-slate-800/80" aria-hidden="true" />

                {/* Structured Skill Badges + Technical Details */}
                <ul className="flex flex-1 flex-col gap-2.5">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="rounded-lg border border-slate-800/80 bg-[#080C14]/75 px-3 py-2.5 transition-colors hover:border-slate-700"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            isCyan ? 'bg-cyan-400' : 'bg-electric-400'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="font-mono text-xs font-medium text-slate-100">
                          {skill.name}
                        </span>
                      </div>
                      {skill.detail ? (
                        <p className="mt-1 pl-3.5 text-[11px] leading-relaxed text-slate-400">
                          {skill.detail}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
