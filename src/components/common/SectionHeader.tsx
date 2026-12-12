import { motion } from 'framer-motion';

export interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}: SectionHeaderProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-10 sm:mb-12 ${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl text-left'} ${className}`.trim()}
    >
      <div
        className={`mb-3.5 inline-flex items-center gap-3 ${isCenter ? 'justify-center' : 'justify-start'}`}
      >
        <span className="inline-flex items-center gap-1.5 rounded border border-cyan-400/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] font-medium tracking-widest text-cyan-300">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
          {index}
        </span>
        <span
          className="h-px w-8 bg-gradient-to-r from-cyan-400/60 to-transparent"
          aria-hidden="true"
        />
        <span className="font-mono text-xs font-medium tracking-[0.2em] text-slate-400 uppercase">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
        {title}
      </h2>

      {subtitle ? (
        <p
          className={`mt-3.5 text-sm leading-relaxed text-slate-400 sm:text-base ${isCenter ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}
        >
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}

export default SectionHeader;
