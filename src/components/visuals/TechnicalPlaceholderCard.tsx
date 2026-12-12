import React, { useId } from 'react';

export type TechnicalPlaceholderIconKey =
  | 'mcu'
  | 'display'
  | 'lora'
  | 'gps'
  | 'audio'
  | 'wiring'
  | 'enclosure'
  | 'map'
  | 'simulator'
  | 'motor'
  | 'controller'
  | 'radio'
  | 'battery'
  | 'survey';

export interface TechnicalPlaceholderCardProps {
  /** Primary title for the engineering hardware slot */
  title: string;
  /** Technical description of what this photo/visual documents */
  subtitle: string;
  /** Subsystem or stage category badge */
  category: string;
  /** Optional suggested file path hint where a real photograph can be dropped in later */
  suggestedFilename?: string;
  /** Technical CAD vector glyph to render inside the blueprint frame */
  iconKey?: TechnicalPlaceholderIconKey;
  /** Additional wrapper CSS classes */
  className?: string;
}

const renderCadSchematic = (iconKey: TechnicalPlaceholderIconKey): React.ReactNode => {
  switch (iconKey) {
    case 'mcu':
      return (
        <g stroke="#22D3EE" strokeWidth="1.35" fill="none">
          <rect x="42" y="24" width="56" height="56" rx="4" fill="#0B1324" />
          <rect x="52" y="34" width="36" height="36" rx="2" stroke="#3B82F6" strokeDasharray="3 2" />
          <circle cx="58" cy="40" r="2.2" fill="#22D3EE" />
          {[32, 42, 52, 62, 72].map((pos) => (
            <React.Fragment key={pos}>
              <line x1="30" y1={pos} x2="42" y2={pos} />
              <line x1="98" y1={pos} x2="110" y2={pos} />
              <line x1={pos + 18} y1="12" x2={pos + 18} y2="24" />
              <line x1={pos + 18} y1="80" x2={pos + 18} y2="92" />
            </React.Fragment>
          ))}
        </g>
      );

    case 'display':
      return (
        <g stroke="#22D3EE" strokeWidth="1.35" fill="none">
          <rect x="20" y="18" width="100" height="68" rx="6" fill="#0B1324" />
          <rect x="28" y="26" width="84" height="48" rx="2" stroke="#3B82F6" />
          <path d="M 34 62 L 50 48 L 66 56 L 86 36 L 106 46" stroke="#22D3EE" />
          <circle cx="86" cy="36" r="3" fill="#22D3EE" />
          <line x1="56" y1="79" x2="84" y2="79" stroke="#64748B" />
        </g>
      );

    case 'lora':
      return (
        <g stroke="#22D3EE" strokeWidth="1.35" fill="none">
          <line x1="70" y1="84" x2="70" y2="38" />
          <circle cx="70" cy="34" r="4" fill="#22D3EE" />
          <path d="M 54 46 A 20 20 0 0 1 54 22" stroke="#3B82F6" />
          <path d="M 86 22 A 20 20 0 0 1 86 46" stroke="#3B82F6" />
          <path d="M 42 54 A 34 34 0 0 1 42 14" stroke="#22D3EE" strokeOpacity="0.65" />
          <path d="M 98 14 A 34 34 0 0 1 98 54" stroke="#22D3EE" strokeOpacity="0.65" />
          <rect x="52" y="70" width="36" height="16" rx="3" fill="#0B1324" />
        </g>
      );

    case 'gps':
      return (
        <g stroke="#22D3EE" strokeWidth="1.35" fill="none">
          <circle cx="70" cy="52" r="28" stroke="#3B82F6" strokeDasharray="4 3" />
          <circle cx="70" cy="52" r="14" />
          <circle cx="70" cy="52" r="3" fill="#22D3EE" />
          <line x1="70" y1="16" x2="70" y2="32" />
          <line x1="70" y1="72" x2="70" y2="88" />
          <line x1="34" y1="52" x2="50" y2="52" />
          <line x1="90" y1="52" x2="106" y2="52" />
        </g>
      );

    case 'audio':
      return (
        <g stroke="#22D3EE" strokeWidth="1.4" fill="none" strokeLinecap="round">
          <rect x="26" y="42" width="14" height="20" rx="3" fill="#0B1324" />
          <path d="M 40 42 L 56 30 L 56 74 L 40 62 Z" fill="#0B1324" />
          <path d="M 68 52 L 74 52 L 79 34 L 86 70 L 93 40 L 100 62 L 106 52 L 114 52" stroke="#3B82F6" />
        </g>
      );

    case 'wiring':
      return (
        <g stroke="#22D3EE" strokeWidth="1.35" fill="none">
          <rect x="20" y="34" width="24" height="36" rx="3" fill="#0B1324" />
          <rect x="96" y="34" width="24" height="36" rx="3" fill="#0B1324" />
          <path d="M 44 42 L 62 42 L 74 52 L 96 52" />
          <path d="M 44 52 L 58 52 L 70 42 L 96 42" stroke="#3B82F6" />
          <path d="M 44 62 L 96 62" strokeDasharray="4 3" />
        </g>
      );

    case 'enclosure':
      return (
        <g stroke="#22D3EE" strokeWidth="1.35" fill="none">
          <polygon points="70,16 112,34 112,72 70,90 28,72 28,34" fill="#0B1324" />
          <polyline points="28,34 70,52 112,34" stroke="#3B82F6" />
          <line x1="70" y1="52" x2="70" y2="90" stroke="#3B82F6" />
        </g>
      );

    case 'map':
      return (
        <g stroke="#22D3EE" strokeWidth="1.3" fill="none">
          <polygon points="22,28 54,20 86,28 118,20 118,76 86,84 54,76 22,84" fill="#0B1324" />
          <line x1="54" y1="20" x2="54" y2="76" stroke="#3B82F6" strokeDasharray="3 3" />
          <line x1="86" y1="28" x2="86" y2="84" stroke="#3B82F6" strokeDasharray="3 3" />
          <path d="M 36 62 Q 60 36 74 52 T 104 42" stroke="#10B981" strokeWidth="1.6" />
          <circle cx="104" cy="42" r="3" fill="#10B981" />
        </g>
      );

    case 'simulator':
      return (
        <g stroke="#22D3EE" strokeWidth="1.35" fill="none">
          <rect x="20" y="18" width="100" height="68" rx="5" fill="#0B1324" />
          <line x1="20" y1="30" x2="120" y2="30" stroke="#3B82F6" />
          <circle cx="30" cy="24" r="2" fill="#22D3EE" />
          <circle cx="38" cy="24" r="2" fill="#3B82F6" />
          <circle cx="48" cy="54" r="10" stroke="#22D3EE" />
          <circle cx="92" cy="46" r="7" stroke="#3B82F6" />
          <circle cx="92" cy="68" r="7" stroke="#10B981" />
          <line x1="58" y1="51" x2="85" y2="46" strokeDasharray="3 2" />
          <line x1="58" y1="57" x2="85" y2="68" strokeDasharray="3 2" />
        </g>
      );

    case 'motor':
      return (
        <g stroke="#22D3EE" strokeWidth="1.35" fill="none">
          <circle cx="70" cy="52" r="28" fill="#0B1324" />
          <circle cx="70" cy="52" r="18" stroke="#3B82F6" strokeDasharray="5 3" />
          <circle cx="70" cy="52" r="6" fill="#22D3EE" fillOpacity="0.25" />
          <line x1="26" y1="52" x2="42" y2="52" />
          <line x1="98" y1="52" x2="114" y2="52" />
          <line x1="70" y1="16" x2="70" y2="24" />
        </g>
      );

    case 'controller':
      return (
        <g stroke="#22D3EE" strokeWidth="1.35" fill="none">
          <rect x="30" y="22" width="80" height="60" rx="5" fill="#0B1324" />
          <rect x="42" y="32" width="56" height="24" rx="2" stroke="#3B82F6" />
          <circle cx="46" cy="68" r="3" />
          <circle cx="62" cy="68" r="3" />
          <circle cx="78" cy="68" r="3" />
          <circle cx="94" cy="68" r="3" />
        </g>
      );

    case 'radio':
      return (
        <g stroke="#22D3EE" strokeWidth="1.35" fill="none">
          <rect x="28" y="36" width="84" height="50" rx="7" fill="#0B1324" />
          <line x1="70" y1="36" x2="70" y2="14" />
          <circle cx="70" cy="12" r="2.5" fill="#22D3EE" />
          <circle cx="50" cy="61" r="11" stroke="#3B82F6" />
          <circle cx="90" cy="61" r="11" stroke="#3B82F6" />
          <circle cx="50" cy="61" r="3" fill="#22D3EE" />
          <circle cx="90" cy="61" r="3" fill="#22D3EE" />
        </g>
      );

    case 'battery':
      return (
        <g stroke="#22D3EE" strokeWidth="1.35" fill="none">
          <rect x="26" y="30" width="84" height="44" rx="5" fill="#0B1324" />
          <rect x="110" y="42" width="8" height="20" rx="2" fill="#22D3EE" fillOpacity="0.3" />
          <rect x="36" y="38" width="16" height="28" rx="2" stroke="#3B82F6" />
          <rect x="58" y="38" width="16" height="28" rx="2" stroke="#3B82F6" />
          <rect x="80" y="38" width="16" height="28" rx="2" stroke="#10B981" />
        </g>
      );

    case 'survey':
    default:
      return (
        <g stroke="#22D3EE" strokeWidth="1.35" fill="none">
          <line x1="38" y1="26" x2="102" y2="78" stroke="#3B82F6" strokeWidth="2" />
          <line x1="102" y1="26" x2="38" y2="78" stroke="#3B82F6" strokeWidth="2" />
          <circle cx="38" cy="26" r="11" strokeDasharray="4 2" />
          <circle cx="102" cy="26" r="11" strokeDasharray="4 2" />
          <circle cx="38" cy="78" r="11" strokeDasharray="4 2" />
          <circle cx="102" cy="78" r="11" strokeDasharray="4 2" />
          <rect x="60" y="42" width="20" height="20" rx="4" fill="#0B1324" />
        </g>
      );
  }
};

/**
 * Unmistakable CAD / blueprint-style technical schematic placeholder card
 * for gallery slots awaiting real hardware photography.
 */
export const TechnicalPlaceholderCard: React.FC<TechnicalPlaceholderCardProps> = ({
  title,
  subtitle,
  category,
  suggestedFilename,
  iconKey = 'mcu',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');

  return (
    <div
      className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border border-dashed border-slate-700/90 bg-[#070B14] transition-colors hover:border-cyan-500/50 ${className}`}
    >
      {/* Subtle blueprint grid background */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`tpc-grid-${uid}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#1E293B"
              strokeWidth="0.65"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#tpc-grid-${uid})`} />
      </svg>

      {/* Corner registration reticles */}
      <span className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-cyan-400/45" />
      <span className="pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t border-r border-cyan-400/45" />
      <span className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-cyan-400/45" />
      <span className="pointer-events-none absolute right-2 bottom-2 h-2.5 w-2.5 border-r border-b border-cyan-400/45" />

      {/* Top Status Badges */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-3.5 pt-3.5">
        <span className="inline-flex items-center gap-1.5 rounded border border-amber-400/35 bg-amber-500/10 px-2 py-0.5 font-mono text-[9.5px] font-semibold tracking-wider text-amber-300 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          TECHNICAL SCHEMATIC PLACEHOLDER
        </span>
        <span className="rounded border border-slate-700/80 bg-[#0B101D]/90 px-2 py-0.5 font-mono text-[9.5px] tracking-wider text-cyan-300 uppercase">
          {category}
        </span>
      </div>

      {/* Center CAD Blueprint Illustration */}
      <div className="relative z-10 flex items-center justify-center px-4 py-5">
        <svg
          viewBox="0 0 140 104"
          className="h-24 w-36 transition-transform duration-300 group-hover:scale-105"
          aria-hidden="true"
        >
          {renderCadSchematic(iconKey)}
        </svg>
      </div>

      {/* Bottom Engineering Title Block */}
      <div className="relative z-10 border-t border-slate-800/90 bg-[#060911]/95 px-3.5 py-3">
        <h5 className="text-sm font-semibold text-slate-100">{title}</h5>
        <p className="mt-1 text-xs leading-relaxed text-slate-400">{subtitle}</p>
        <p className="mt-2 truncate font-mono text-[10px] text-slate-500">
          {suggestedFilename
            ? `Photo slot ready → ${suggestedFilename}`
            : 'Real hardware photo slot ready for upload'}
        </p>
      </div>
    </div>
  );
};

export default TechnicalPlaceholderCard;
