import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/data/profile';

export function Footer() {
  return (
    <footer className="relative border-t border-slate-800/80 bg-[#06080D]">
      <div className="hairline-divider" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          {/* Identity & Required Lines */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded border border-cyan-400/30 bg-[#0B0F17] font-mono text-[10px] font-semibold text-cyan-300">
                {profile.initials}
              </span>
              <p className="font-display text-sm font-semibold tracking-tight text-slate-100 sm:text-base">
                Madheshwaran A.K. | Electronics &amp; Hardware Engineer
              </p>
            </div>
            <p className="text-xs text-slate-400 sm:text-sm">
              Designed and developed with passion for engineering innovation.
            </p>
            <p className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">
              {profile.location} &bull; EV Systems &bull; Embedded Hardware &bull; BMS
            </p>
          </div>

          {/* Direct Links & Back to Top */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#0B0F17] px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
            >
              <Linkedin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#0B0F17] px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
            >
              <Github className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={`mailto:${profile.links.email}`}
              aria-label={`Email ${profile.name}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#0B0F17] px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
            >
              <Mail className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              <span>Email</span>
            </a>

            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-lg border border-electric-500/35 bg-electric-600/15 px-3 py-2 font-mono text-xs font-medium text-electric-400 transition-colors hover:border-cyan-400/50 hover:bg-electric-600/25 hover:text-cyan-200"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
