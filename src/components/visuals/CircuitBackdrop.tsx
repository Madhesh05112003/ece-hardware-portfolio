import React, { useId } from 'react';

export interface CircuitBackdropProps {
  /** Additional CSS classes for positioning and sizing */
  className?: string;
  /** Visual density preset suited to hero or section backgrounds */
  variant?: 'hero' | 'section' | 'dense';
  /** Enable subtle animated signal pulses along select PCB traces */
  animated?: boolean;
}

/**
 * Architectural PCB trace & precision engineering coordinate grid backdrop.
 * Designed as a restrained, non-distracting dark-obsidian layer with low-opacity
 * electric blue (#3B82F6) and cyan (#22D3EE) accents.
 */
export const CircuitBackdrop: React.FC<CircuitBackdropProps> = ({
  className = '',
  variant = 'section',
  animated = true,
}) => {
  const uid = useId().replace(/:/g, '');
  const gridMinorId = `cb-grid-minor-${uid}`;
  const gridMajorId = `cb-grid-major-${uid}`;
  const fadeMaskId = `cb-fade-mask-${uid}`;
  const radialGlowId = `cb-radial-glow-${uid}`;

  const traceOpacity = variant === 'hero' ? 0.24 : variant === 'dense' ? 0.2 : 0.14;
  const gridMinorOpacity = variant === 'dense' ? 0.055 : 0.035;
  const gridMajorOpacity = variant === 'hero' ? 0.09 : variant === 'dense' ? 0.08 : 0.06;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Minor 24px engineering subgrid */}
          <pattern
            id={gridMinorId}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#3B82F6"
              strokeWidth="0.5"
              strokeOpacity={gridMinorOpacity}
            />
          </pattern>

          {/* Major 120px coordinate grid with crosshairs */}
          <pattern
            id={gridMajorId}
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
          >
            <rect width="120" height="120" fill={`url(#${gridMinorId})`} />
            <path
              d="M 120 0 L 0 0 0 120"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="0.75"
              strokeOpacity={gridMajorOpacity}
            />
            <path
              d="M -3 0 L 3 0 M 0 -3 L 0 3"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="0.9"
              strokeOpacity={gridMajorOpacity * 2.1}
            />
          </pattern>

          {/* Subtle ambient radial gradient */}
          <radialGradient id={radialGlowId} cx="50%" cy="38%" r="58%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity={variant === 'hero' ? 0.16 : 0.09} />
            <stop offset="48%" stopColor="#06B6D4" stopOpacity={variant === 'hero' ? 0.07 : 0.03} />
            <stop offset="100%" stopColor="#06080D" stopOpacity="0" />
          </radialGradient>

          {/* Edge fade vignette mask */}
          <radialGradient id={`${fadeMaskId}-grad`} cx="50%" cy="46%" r="62%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="68%" stopColor="#FFFFFF" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>

          <mask id={fadeMaskId}>
            <rect width="1440" height="900" fill={`url(#${fadeMaskId}-grad)`} />
          </mask>
        </defs>

        {/* Ambient obsidian glow */}
        <rect width="1440" height="900" fill={`url(#${radialGlowId})`} />

        {/* Masked precision grid and PCB trace network */}
        <g mask={`url(#${fadeMaskId})`}>
          <rect width="1440" height="900" fill={`url(#${gridMajorId})`} />

          {/* Upper-left differential bus routing */}
          <g
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={traceOpacity}
          >
            <path
              id={`cb-path-1-${uid}`}
              d="M 40 168 L 196 168 L 244 216 L 428 216 L 464 180 L 580 180"
              stroke="#22D3EE"
              strokeWidth="1.25"
            />
            <path
              d="M 40 180 L 188 180 L 236 228 L 434 228 L 470 192 L 560 192"
              stroke="#3B82F6"
              strokeWidth="1"
              strokeOpacity="0.8"
            />
            <path
              d="M 120 72 L 120 132 L 156 168"
              stroke="#3B82F6"
              strokeWidth="1"
            />

            {/* Upper-right microcontroller fanout */}
            <path
              id={`cb-path-2-${uid}`}
              d="M 1400 192 L 1236 192 L 1188 240 L 1012 240 L 964 192 L 860 192"
              stroke="#22D3EE"
              strokeWidth="1.25"
            />
            <path
              d="M 1400 206 L 1244 206 L 1196 254 L 1004 254 L 956 206 L 888 206"
              stroke="#3B82F6"
              strokeWidth="1"
              strokeOpacity="0.75"
            />
            <path
              d="M 1188 240 L 1188 336 L 1140 384 L 1056 384"
              stroke="#22D3EE"
              strokeWidth="1"
              strokeDasharray="4 6"
            />

            {/* Lower-left power bus traces */}
            <path
              id={`cb-path-3-${uid}`}
              d="M 72 720 L 240 720 L 288 672 L 456 672 L 504 720 L 624 720"
              stroke="#3B82F6"
              strokeWidth="1.35"
            />
            <path
              d="M 72 734 L 248 734 L 296 686 L 448 686 L 496 734 L 596 734"
              stroke="#22D3EE"
              strokeWidth="0.95"
              strokeOpacity="0.75"
            />

            {/* Lower-right sensor & CAN bus traces */}
            <path
              d="M 1368 696 L 1188 696 L 1140 648 L 960 648 L 912 696 L 792 696"
              stroke="#22D3EE"
              strokeWidth="1.2"
            />
            <path
              d="M 1296 600 L 1224 600 L 1176 648"
              stroke="#3B82F6"
              strokeWidth="1"
            />
            {variant !== 'section' && (
              <>
                <path
                  d="M 600 96 L 600 144 L 636 180 L 768 180"
                  stroke="#3B82F6"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
                <path
                  d="M 720 792 L 720 732 L 756 696 L 792 696"
                  stroke="#22D3EE"
                  strokeWidth="1"
                />
              </>
            )}
          </g>

          {/* Precision PCB via pads and IC node markers */}
          <g opacity={traceOpacity * 1.45}>
            {[
              { cx: 580, cy: 180, color: '#22D3EE' },
              { cx: 560, cy: 192, color: '#3B82F6' },
              { cx: 120, cy: 72, color: '#3B82F6' },
              { cx: 860, cy: 192, color: '#22D3EE' },
              { cx: 1056, cy: 384, color: '#22D3EE' },
              { cx: 624, cy: 720, color: '#3B82F6' },
              { cx: 596, cy: 734, color: '#22D3EE' },
              { cx: 792, cy: 696, color: '#22D3EE' },
              { cx: 1296, cy: 600, color: '#3B82F6' },
            ].map((via, idx) => (
              <g key={idx} transform={`translate(${via.cx}, ${via.cy})`}>
                <circle r="5" fill="#06080D" stroke={via.color} strokeWidth="1.2" />
                <circle r="2" fill={via.color} />
              </g>
            ))}

            {/* Fiducial target markers */}
            {[
              { x: 240, y: 120 },
              { x: 1200, y: 120 },
              { x: 240, y: 780 },
              { x: 1200, y: 780 },
            ].map((fid, idx) => (
              <g
                key={`fid-${idx}`}
                transform={`translate(${fid.x}, ${fid.y})`}
                stroke="#22D3EE"
                strokeWidth="0.9"
                fill="none"
                opacity="0.65"
              >
                <circle r="7" />
                <line x1="-11" y1="0" x2="-4" y2="0" />
                <line x1="4" y1="0" x2="11" y2="0" />
                <line x1="0" y1="-11" x2="0" y2="-4" />
                <line x1="0" y1="4" x2="0" y2="11" />
              </g>
            ))}
          </g>

          {/* Restrained animated signal packets */}
          {animated && (
            <g className="motion-reduce:hidden" opacity={traceOpacity * 2.1}>
              <circle r="2.6" fill="#22D3EE">
                <animateMotion dur="7.5s" repeatCount="indefinite" rotate="auto">
                  <mpath href={`#cb-path-1-${uid}`} />
                </animateMotion>
              </circle>
              <circle r="2.6" fill="#3B82F6">
                <animateMotion dur="9s" begin="1.8s" repeatCount="indefinite" rotate="auto">
                  <mpath href={`#cb-path-2-${uid}`} />
                </animateMotion>
              </circle>
              <circle r="2.4" fill="#22D3EE">
                <animateMotion dur="8.4s" begin="3.2s" repeatCount="indefinite" rotate="auto">
                  <mpath href={`#cb-path-3-${uid}`} />
                </animateMotion>
              </circle>
            </g>
          )}
        </g>
      </svg>
    </div>
  );
};

export default CircuitBackdrop;
