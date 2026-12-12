import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { profile } from '@/data/profile';
import { CircuitBackdrop, HeroTelemetryVisual } from '@/components/visuals';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-800/70 bg-[#06080D] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-24"
    >
      {/* Subtle architectural PCB & coordinate grid backdrop */}
      <CircuitBackdrop variant="hero" className="absolute inset-0 h-full w-full" />

      {/* Restrained radial ambient vignette for contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(37,99,235,0.12),transparent_52%),radial-gradient(ellipse_at_bottom_right,rgba(6,182,212,0.08),transparent_48%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Engineering Identity & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            {/* Location & Degree Badge */}
            <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-slate-700/80 bg-[#0B0F17]/90 px-3 py-1.5 backdrop-blur-sm sm:px-3.5">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)]"
                aria-hidden="true"
              />
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-cyan-400"
                aria-hidden="true"
              />
              <span className="min-w-0 font-mono text-[10.5px] leading-snug font-medium tracking-wide text-slate-300 sm:text-[11px]">
                Chennai, Tamil Nadu, India &bull; B.E. ECE 2025
              </span>
            </div>

            {/* Name */}
            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {profile.name}
            </h1>

            {/* Headline */}
            <p className="mt-3 font-display text-xl font-semibold tracking-tight text-gradient-electric sm:text-2xl">
              {profile.headline}
            </p>

            {/* Technical Subheadline */}
            <p className="mt-2.5 font-mono text-xs font-medium tracking-[0.12em] text-cyan-300/90 uppercase sm:text-sm">
              {profile.subheadline}
            </p>

            {/* Concise Professional Hardware Intro */}
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300/95 sm:text-base">
              {profile.careerObjective}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-electric-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(37,99,235,0.75)] transition-all hover:brightness-110"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={profile.resumePath}
                download="Madheshwaran_AK_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/35 bg-[#0B0F17]/90 px-5 py-3 text-sm font-medium text-cyan-100 transition-all hover:border-cyan-400/70 hover:bg-cyan-500/10"
              >
                <Download className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-transparent px-5 py-3 text-sm font-medium text-slate-200 transition-all hover:border-slate-500 hover:bg-slate-800/45 hover:text-white"
              >
                <Mail className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Hardware Telemetry Display */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <HeroTelemetryVisual className="w-full" />
          </motion.div>
        </div>

        {/* Bottom Hardware Credibility Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-2 gap-3 sm:mt-14 lg:grid-cols-4 lg:gap-4"
        >
          {profile.heroMetrics.map((metric) => (
            <div
              key={metric.label}
              className="surface-panel rounded-xl px-4 py-3.5 sm:px-5 sm:py-4"
            >
              <p className="font-mono text-[10px] font-medium tracking-[0.16em] text-slate-400 uppercase">
                {metric.label}
              </p>
              <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="font-display text-lg font-semibold tracking-tight text-slate-50 sm:text-xl">
                  {metric.value}
                </span>
                {metric.unit ? (
                  <span className="font-mono text-[11px] text-cyan-300/85">
                    {metric.unit}
                  </span>
                ) : null}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
