import React from 'react';
import { motion } from 'framer-motion';
import { Award, Medal, ShieldCheck, Trophy } from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import { achievements } from '@/data/credentials';
import type { AchievementItem } from '@/types/portfolio';

const CATEGORY_STYLE: Record<
  AchievementItem['category'],
  {
    icon: React.ComponentType<{ className?: string }>;
    badgeClass: string;
    iconBoxClass: string;
    topBarClass: string;
  }
> = {
  Engineering: {
    icon: Trophy,
    badgeClass: 'border-cyan-400/35 bg-cyan-500/10 text-cyan-300',
    iconBoxClass: 'border-cyan-400/35 bg-cyan-500/10 text-cyan-300',
    topBarClass: 'from-blue-600 via-cyan-400 to-transparent',
  },
  Athletics: {
    icon: Medal,
    badgeClass: 'border-amber-400/35 bg-amber-400/10 text-amber-200',
    iconBoxClass: 'border-amber-400/35 bg-amber-400/10 text-amber-300',
    topBarClass: 'from-amber-400/80 via-amber-200/40 to-transparent',
  },
  Leadership: {
    icon: ShieldCheck,
    badgeClass: 'border-blue-400/35 bg-blue-500/10 text-blue-300',
    iconBoxClass: 'border-blue-400/35 bg-blue-500/10 text-blue-300',
    topBarClass: 'from-blue-500 via-slate-300/40 to-transparent',
  },
};

export const AchievementsSection: React.FC = () => {
  return (
    <section
      id="achievements"
      className="relative border-t border-slate-800/70 bg-[#06080D] py-20 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-engineering-grid-fine opacity-25" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="RECOGNITION & LEADERSHIP"
          title="Honors & Achievements"
          subtitle="Verified excellence spanning engineering prototype innovation, national-level competitive athletics, and disciplined NCC cadet leadership."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {achievements.map((item, idx) => {
            const style = CATEGORY_STYLE[item.category] ?? {
              icon: Award,
              badgeClass: 'border-cyan-400/35 bg-cyan-500/10 text-cyan-300',
              iconBoxClass: 'border-cyan-400/35 bg-cyan-500/10 text-cyan-300',
              topBarClass: 'from-blue-600 via-cyan-400 to-transparent',
            };
            const Icon = style.icon;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.07 }}
                className="surface-panel surface-panel-hover relative flex flex-col justify-between overflow-hidden rounded-2xl"
              >
                {/* Restrained top metallic/cyan accent rule */}
                <div
                  aria-hidden="true"
                  className={`h-[2px] w-full bg-gradient-to-r ${style.topBarClass}`}
                />

                <div className="flex flex-1 flex-col p-6">
                  {/* Top Meta Row */}
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${style.iconBoxClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase ${style.badgeClass}`}
                      >
                        {item.category}
                      </span>
                      {item.year && (
                        <span className="rounded border border-slate-800 bg-[#070A11] px-2 py-0.5 font-mono text-[11px] text-slate-400">
                          {item.year}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Context */}
                  <h3 className="mt-5 font-display text-lg font-bold leading-snug text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-xs text-blue-300/90">
                    {item.eventOrContext}
                  </p>

                  {/* Description */}
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>

                {/* Bottom subtle record footer */}
                <div className="flex items-center justify-between border-t border-slate-800/75 bg-[#070A11]/60 px-6 py-3">
                  <span className="font-mono text-[10px] tracking-widest text-slate-500 uppercase">
                    HONOR // {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">
                    Verified Credential
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
