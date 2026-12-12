import React, { useId, useState } from 'react';

export type UavSignalView = 'all' | 'power' | 'control';

export interface UavArchitectureDiagramProps {
  /** Additional wrapper classes */
  className?: string;
  /** Allow switching between full system, power bus, and RC control views */
  interactive?: boolean;
  /** Optional initial active flow mode */
  defaultView?: UavSignalView;
}

const UAV_VIEW_META: Record<
  UavSignalView,
  { label: string; badge: string; summary: string }
> = {
  all: {
    label: 'Full System',
    badge: 'F450 QUADCOPTER TOPOLOGY',
    summary:
      'Complete power distribution and 6-channel RC stabilization loop built strictly around verified hardware: 2200mAh LiPo, XT60 PDB, 4× 30A ESCs, 4× 1000KV BLDC motors, FlySky FS-CT6B, and KK2.1.5 flight controller.',
  },
  power: {
    label: 'Power Path',
    badge: 'HV DC → 3-PHASE PROPULSION',
    summary:
      '2200mAh LiPo battery feeds the XT60 connector and power distribution bus, supplying four 30A ESCs that commutate four 1000KV BLDC motors with matched 2 CW + 2 CCW propellers.',
  },
  control: {
    label: 'RC Control & Stabilization',
    badge: '2.4GHz RF → KK2.1.5 MIXING',
    summary:
      'FlySky FS-CT6B 2.4GHz 6-channel transmitter links wirelessly to the 6-channel receiver, feeding pilot stick commands into the KK2.1.5 flight controller for gyro stabilization and 4-motor ESC throttle mixing.',
  },
};

/**
 * Strictly honest technical block-architecture SVG diagram for the F450 Quadcopter UAV.
 * Includes ONLY verified BOM hardware (no GPS, autonomous flight, or FPV camera claims).
 */
export const UavArchitectureDiagram: React.FC<UavArchitectureDiagramProps> = ({
  className = '',
  interactive = true,
  defaultView = 'all',
}) => {
  const [view, setView] = useState<UavSignalView>(defaultView);
  const uid = useId().replace(/:/g, '');

  const isPowerActive = view === 'all' || view === 'power';
  const isControlActive = view === 'all' || view === 'control';

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0A0E17] shadow-xl ${className}`}
    >
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 bg-[#070A11] px-4 py-3 sm:px-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            <h4 className="font-mono text-xs font-semibold tracking-[0.12em] text-slate-100 uppercase">
              HARDWARE ARCHITECTURE — F450 QUADCOPTER UAV
            </h4>
          </div>
          <p className="mt-0.5 font-mono text-[10px] text-slate-400">
            VERIFIED BOM FLOW · 2200mAh LiPo · 4× 30A ESC · 4× 1000KV BLDC · KK2.1.5 · FLYSKY FS-CT6B
          </p>
        </div>

        {interactive && (
          <div
            role="tablist"
            aria-label="UAV architecture path filter"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#05070C] p-0.5"
          >
            {(Object.keys(UAV_VIEW_META) as UavSignalView[]).map((key) => {
              const active = key === view;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setView(key)}
                  className={`rounded-md px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wide transition-all ${
                    active
                      ? 'bg-cyan-500/15 text-cyan-300 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.45)]'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {UAV_VIEW_META[key].label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Responsive SVG Schematic */}
      <div className="overflow-x-auto bg-[#060910] p-3 sm:p-5">
        <svg
          viewBox="0 0 980 456"
          className="h-auto w-full min-w-[700px]"
          role="img"
          aria-label="F450 Quadcopter UAV hardware architecture showing 2200mAh LiPo battery, XT60 power distribution, four 30A ESCs, four 1000KV BLDC motors with 2 CW and 2 CCW propellers, FlySky FS-CT6B 2.4GHz 6-channel transmitter, 6-channel receiver, and KK2.1.5 flight controller"
        >
          <defs>
            <pattern
              id={`uav-grid-${uid}`}
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke="#1E293B"
                strokeWidth="0.55"
                strokeOpacity="0.45"
              />
            </pattern>

            <linearGradient id={`uav-node-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#131B2C" />
              <stop offset="100%" stopColor="#0A101B" />
            </linearGradient>

            <marker
              id={`uav-arr-cyan-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#22D3EE" />
            </marker>
            <marker
              id={`uav-arr-amber-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#F59E0B" />
            </marker>
            <marker
              id={`uav-arr-blue-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#3B82F6" />
            </marker>
          </defs>

          <rect width="980" height="456" rx="10" fill={`url(#uav-grid-${uid})`} />

          {/* Section Labels */}
          <g fontFamily="monospace" fontSize="9.5" fill="#64748B" fontWeight="700">
            <text x="24" y="28">01 // RC CONTROL &amp; STABILIZATION PATH</text>
            <text x="24" y="242">02 // HIGH-CURRENT POWER DISTRIBUTION PATH</text>
            <text x="646" y="28">03 // F450 X-FRAME PROPULSION</text>
          </g>

          {/* ==================== SIGNAL & POWER CONNECTORS ==================== */}

          {/* Control 1: FlySky TX -> 6-Ch Receiver (2.4GHz Wireless RF) */}
          <path
            id={`uav-rf-path-${uid}`}
            d="M 192 94 L 246 94"
            fill="none"
            stroke="#3B82F6"
            strokeWidth={isControlActive ? '2' : '1.1'}
            strokeDasharray="4 4"
            strokeOpacity={isControlActive ? '0.92' : '0.2'}
            markerEnd={`url(#uav-arr-blue-${uid})`}
          />

          {/* Control 2: 6-Ch Receiver -> KK2.1.5 Flight Controller */}
          <path
            id={`uav-rx-fc-${uid}`}
            d="M 384 94 L 424 94"
            fill="none"
            stroke="#3B82F6"
            strokeWidth={isControlActive ? '2.1' : '1.1'}
            strokeOpacity={isControlActive ? '0.92' : '0.2'}
            markerEnd={`url(#uav-arr-blue-${uid})`}
          />

          {/* Control 3: KK2.1.5 Flight Controller -> 4× 30A ESCs (4× PWM Motor Control) */}
          <path
            id={`uav-fc-esc-${uid}`}
            d="M 526 144 L 526 262"
            fill="none"
            stroke="#3B82F6"
            strokeWidth={isControlActive ? '2.2' : '1.1'}
            strokeOpacity={isControlActive ? '0.94' : '0.2'}
            markerEnd={`url(#uav-arr-blue-${uid})`}
          />

          {/* Secondary BEC 5V Power Supply from ESC to KK2.1.5 */}
          <path
            d="M 488 264 L 488 146"
            fill="none"
            stroke="#F59E0B"
            strokeWidth={isPowerActive ? '1.5' : '1'}
            strokeDasharray="3 3"
            strokeOpacity={isPowerActive ? '0.75' : '0.18'}
            markerEnd={`url(#uav-arr-amber-${uid})`}
          />

          {/* Power 1: 2200mAh LiPo -> XT60 & Power Distribution */}
          <path
            id={`uav-bat-pdb-${uid}`}
            d="M 192 310 L 246 310"
            fill="none"
            stroke="#F59E0B"
            strokeWidth={isPowerActive ? '2.6' : '1.2'}
            strokeOpacity={isPowerActive ? '0.95' : '0.22'}
            markerEnd={`url(#uav-arr-amber-${uid})`}
          />

          {/* Power 2: XT60 PDB -> 4× 30A ESCs */}
          <path
            id={`uav-pdb-esc-${uid}`}
            d="M 384 310 L 424 310"
            fill="none"
            stroke="#22D3EE"
            strokeWidth={isPowerActive ? '2.6' : '1.2'}
            strokeOpacity={isPowerActive ? '0.95' : '0.22'}
            markerEnd={`url(#uav-arr-cyan-${uid})`}
          />

          {/* Power 3: 4× 30A ESCs -> F450 X-Frame BLDC Motors */}
          <path
            id={`uav-esc-motors-${uid}`}
            d="M 596 310 L 644 310"
            fill="none"
            stroke="#22D3EE"
            strokeWidth={isPowerActive ? '2.8' : '1.2'}
            strokeOpacity={isPowerActive ? '0.95' : '0.22'}
            markerEnd={`url(#uav-arr-cyan-${uid})`}
          />

          {/* Animated Flow Pulses */}
          <g className="motion-reduce:hidden">
            {isControlActive && (
              <>
                <circle r="3" fill="#60A5FA">
                  <animateMotion dur="1.5s" repeatCount="indefinite">
                    <mpath href={`#uav-rf-path-${uid}`} />
                  </animateMotion>
                </circle>
                <circle r="3" fill="#60A5FA">
                  <animateMotion dur="1.3s" repeatCount="indefinite">
                    <mpath href={`#uav-rx-fc-${uid}`} />
                  </animateMotion>
                </circle>
                <circle r="3.2" fill="#3B82F6">
                  <animateMotion dur="1.7s" repeatCount="indefinite">
                    <mpath href={`#uav-fc-esc-${uid}`} />
                  </animateMotion>
                </circle>
              </>
            )}
            {isPowerActive && (
              <>
                <circle r="3.4" fill="#F59E0B">
                  <animateMotion dur="1.4s" repeatCount="indefinite">
                    <mpath href={`#uav-bat-pdb-${uid}`} />
                  </animateMotion>
                </circle>
                <circle r="3.4" fill="#22D3EE">
                  <animateMotion dur="1.3s" repeatCount="indefinite">
                    <mpath href={`#uav-pdb-esc-${uid}`} />
                  </animateMotion>
                </circle>
                <circle r="3.6" fill="#22D3EE">
                  <animateMotion dur="1.2s" repeatCount="indefinite">
                    <mpath href={`#uav-esc-motors-${uid}`} />
                  </animateMotion>
                </circle>
              </>
            )}
          </g>

          {/* ==================== ROW 1: CONTROL & STABILIZATION BLOCKS ==================== */}

          {/* Block C1: FlySky FS-CT6B */}
          <g transform="translate(24, 48)" opacity={isControlActive ? 1 : 0.35}>
            <rect
              width="168"
              height="94"
              rx="8"
              fill={`url(#uav-node-${uid})`}
              stroke="#3B82F6"
              strokeWidth="1.5"
            />
            <text x="12" y="21" fill="#60A5FA" fontSize="8.8" fontFamily="monospace" fontWeight="700">
              RC TRANSMITTER
            </text>
            <text x="12" y="40" fill="#F8FAFC" fontSize="11.5" fontFamily="sans-serif" fontWeight="700">
              FlySky FS-CT6B
            </text>
            <text x="12" y="59" fill="#CBD5E1" fontSize="8.8" fontFamily="monospace">
              2.4 GHz · 6-Channel
            </text>
            <text x="12" y="76" fill="#94A3B8" fontSize="8.3" fontFamily="monospace">
              Throttle · Pitch · Roll · Yaw
            </text>
          </g>

          {/* Block C2: 6-Ch Receiver */}
          <g transform="translate(248, 48)" opacity={isControlActive ? 1 : 0.35}>
            <rect
              width="136"
              height="94"
              rx="8"
              fill={`url(#uav-node-${uid})`}
              stroke="#3B82F6"
              strokeWidth="1.5"
            />
            <text x="12" y="21" fill="#60A5FA" fontSize="8.8" fontFamily="monospace" fontWeight="700">
              RF RECEIVER
            </text>
            <text x="12" y="40" fill="#F8FAFC" fontSize="11.5" fontFamily="sans-serif" fontWeight="700">
              6-Ch Receiver
            </text>
            <text x="12" y="59" fill="#CBD5E1" fontSize="8.8" fontFamily="monospace">
              CH1 – CH6 PWM
            </text>
            <text x="12" y="76" fill="#94A3B8" fontSize="8.3" fontFamily="monospace">
              Direct Stick Link
            </text>
          </g>

          {/* Block C3: KK2.1.5 Flight Controller */}
          <g transform="translate(426, 48)" opacity={isControlActive ? 1 : 0.35}>
            <rect
              width="170"
              height="94"
              rx="8"
              fill={`url(#uav-node-${uid})`}
              stroke="#22D3EE"
              strokeWidth="1.6"
            />
            <text x="12" y="21" fill="#22D3EE" fontSize="8.8" fontFamily="monospace" fontWeight="700">
              FLIGHT CONTROLLER
            </text>
            <text x="12" y="40" fill="#F8FAFC" fontSize="11.5" fontFamily="sans-serif" fontWeight="700">
              KK2.1.5 Board
            </text>
            <text x="12" y="59" fill="#CBD5E1" fontSize="8.8" fontFamily="monospace">
              Stabilization &amp; Mixing
            </text>
            <text x="12" y="76" fill="#94A3B8" fontSize="8.3" fontFamily="monospace">
              X-Quad PID · 4× ESC Out
            </text>
          </g>

          {/* ==================== ROW 2: POWER DISTRIBUTION BLOCKS ==================== */}

          {/* Block P1: 2200mAh LiPo Battery */}
          <g transform="translate(24, 264)" opacity={isPowerActive ? 1 : 0.35}>
            <rect
              width="168"
              height="94"
              rx="8"
              fill={`url(#uav-node-${uid})`}
              stroke="#F59E0B"
              strokeWidth="1.5"
            />
            <text x="12" y="21" fill="#FBBF24" fontSize="8.8" fontFamily="monospace" fontWeight="700">
              ENERGY SOURCE
            </text>
            <text x="12" y="40" fill="#F8FAFC" fontSize="11.5" fontFamily="sans-serif" fontWeight="700">
              2200mAh LiPo Pack
            </text>
            <text x="12" y="59" fill="#CBD5E1" fontSize="8.8" fontFamily="monospace">
              High-Discharge LiPo
            </text>
            <text x="12" y="76" fill="#94A3B8" fontSize="8.3" fontFamily="monospace">
              Main Propulsion Supply
            </text>
          </g>

          {/* Block P2: XT60 & Power Distribution */}
          <g transform="translate(248, 264)" opacity={isPowerActive ? 1 : 0.35}>
            <rect
              width="136"
              height="94"
              rx="8"
              fill={`url(#uav-node-${uid})`}
              stroke="#F59E0B"
              strokeWidth="1.4"
            />
            <text x="12" y="21" fill="#FBBF24" fontSize="8.8" fontFamily="monospace" fontWeight="700">
              POWER BUS
            </text>
            <text x="12" y="40" fill="#F8FAFC" fontSize="11.5" fontFamily="sans-serif" fontWeight="700">
              XT60 &amp; PDB
            </text>
            <text x="12" y="59" fill="#CBD5E1" fontSize="8.8" fontFamily="monospace">
              4-Way Distribution
            </text>
            <text x="12" y="76" fill="#94A3B8" fontSize="8.3" fontFamily="monospace">
              High-Current Bus
            </text>
          </g>

          {/* Block P3: 4× 30A ESC Array */}
          <g transform="translate(426, 264)" opacity={isPowerActive || isControlActive ? 1 : 0.35}>
            <rect
              width="170"
              height="94"
              rx="8"
              fill={`url(#uav-node-${uid})`}
              stroke="#22D3EE"
              strokeWidth="1.6"
            />
            <text x="12" y="21" fill="#22D3EE" fontSize="8.8" fontFamily="monospace" fontWeight="700">
              MOTOR CONTROLLERS
            </text>
            <text x="12" y="40" fill="#F8FAFC" fontSize="11.5" fontFamily="sans-serif" fontWeight="700">
              4× 30A ESC Array
            </text>
            <text x="12" y="59" fill="#CBD5E1" fontSize="8.8" fontFamily="monospace">
              M1 · M2 · M3 · M4 Drive
            </text>
            <text x="12" y="76" fill="#94A3B8" fontSize="8.3" fontFamily="monospace">
              PWM Speed + 3Ø Commutation
            </text>
          </g>

          {/* ==================== RIGHT PANEL: F450 X-FRAME SCHEMATIC ==================== */}
          <g transform="translate(646, 48)" opacity={isPowerActive ? 1 : 0.45}>
            <rect
              width="310"
              height="384"
              rx="10"
              fill="#070B14"
              stroke="#1E293B"
              strokeWidth="1.4"
            />
            <text
              x="155"
              y="24"
              textAnchor="middle"
              fill="#22D3EE"
              fontSize="9"
              fontFamily="monospace"
              fontWeight="700"
            >
              F450 X-FRAME · 4× 1000KV BLDC
            </text>
            <text
              x="155"
              y="42"
              textAnchor="middle"
              fill="#64748B"
              fontSize="8.5"
              fontFamily="monospace"
            >
              ▲ FRONT ORIENTATION ▲
            </text>

            {/* X-Frame Arms */}
            <line x1="68" y1="106" x2="242" y2="280" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
            <line x1="242" y1="106" x2="68" y2="280" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
            <line x1="68" y1="106" x2="155" y2="193" stroke="#22D3EE" strokeWidth="2" strokeOpacity="0.6" />
            <line x1="242" y1="106" x2="155" y2="193" stroke="#22D3EE" strokeWidth="2" strokeOpacity="0.6" />
            <line x1="68" y1="280" x2="155" y2="193" stroke="#3B82F6" strokeWidth="2" strokeOpacity="0.5" />
            <line x1="242" y1="280" x2="155" y2="193" stroke="#3B82F6" strokeWidth="2" strokeOpacity="0.5" />

            {/* Center F450 Frame Plate */}
            <rect
              x="119"
              y="159"
              width="72"
              height="68"
              rx="8"
              fill="#0E1626"
              stroke="#22D3EE"
              strokeWidth="1.4"
            />
            <text
              x="155"
              y="188"
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize="9.5"
              fontFamily="monospace"
              fontWeight="700"
            >
              F450
            </text>
            <text
              x="155"
              y="203"
              textAnchor="middle"
              fill="#94A3B8"
              fontSize="7.8"
              fontFamily="monospace"
            >
              KK2.1.5
            </text>

            {/* M1 Front-Left (CW) */}
            <g transform="translate(68, 106)">
              <circle r="34" fill="#06B6D4" fillOpacity="0.08" stroke="#22D3EE" strokeWidth="1.3" strokeDasharray="6 3" />
              <circle r="13" fill="#0B1322" stroke="#22D3EE" strokeWidth="1.6" />
              <text y="3" textAnchor="middle" fill="#F8FAFC" fontSize="8.5" fontFamily="monospace" fontWeight="700">
                M1
              </text>
            </g>
            <text x="68" y="64" textAnchor="middle" fill="#22D3EE" fontSize="8.2" fontFamily="monospace" fontWeight="700">
              1000KV · CW ↻
            </text>

            {/* M2 Front-Right (CCW) */}
            <g transform="translate(242, 106)">
              <circle r="34" fill="#3B82F6" fillOpacity="0.09" stroke="#60A5FA" strokeWidth="1.3" strokeDasharray="6 3" />
              <circle r="13" fill="#0B1322" stroke="#60A5FA" strokeWidth="1.6" />
              <text y="3" textAnchor="middle" fill="#F8FAFC" fontSize="8.5" fontFamily="monospace" fontWeight="700">
                M2
              </text>
            </g>
            <text x="242" y="64" textAnchor="middle" fill="#60A5FA" fontSize="8.2" fontFamily="monospace" fontWeight="700">
              1000KV · CCW ↺
            </text>

            {/* M4 Rear-Left (CCW) */}
            <g transform="translate(68, 280)">
              <circle r="34" fill="#3B82F6" fillOpacity="0.09" stroke="#60A5FA" strokeWidth="1.3" strokeDasharray="6 3" />
              <circle r="13" fill="#0B1322" stroke="#60A5FA" strokeWidth="1.6" />
              <text y="3" textAnchor="middle" fill="#F8FAFC" fontSize="8.5" fontFamily="monospace" fontWeight="700">
                M4
              </text>
            </g>
            <text x="68" y="332" textAnchor="middle" fill="#60A5FA" fontSize="8.2" fontFamily="monospace" fontWeight="700">
              1000KV · CCW ↺
            </text>

            {/* M3 Rear-Right (CW) */}
            <g transform="translate(242, 280)">
              <circle r="34" fill="#06B6D4" fillOpacity="0.08" stroke="#22D3EE" strokeWidth="1.3" strokeDasharray="6 3" />
              <circle r="13" fill="#0B1322" stroke="#22D3EE" strokeWidth="1.6" />
              <text y="3" textAnchor="middle" fill="#F8FAFC" fontSize="8.5" fontFamily="monospace" fontWeight="700">
                M3
              </text>
            </g>
            <text x="242" y="332" textAnchor="middle" fill="#22D3EE" fontSize="8.2" fontFamily="monospace" fontWeight="700">
              1000KV · CW ↻
            </text>

            {/* Propulsion Spec Callout */}
            <rect x="16" y="346" width="278" height="26" rx="5" fill="#0A101C" stroke="#1E293B" />
            <text x="155" y="363" textAnchor="middle" fill="#94A3B8" fontSize="8.2" fontFamily="monospace">
              PROPELLERS: 2× CW + 2× CCW TORQUE-BALANCED
            </text>
          </g>

          {/* ==================== WIRE CALLOUT LABELS ==================== */}
          <g fontFamily="monospace" fontSize="8" fontWeight="600">
            <text x="220" y="84" textAnchor="middle" fill="#60A5FA">2.4GHz RF</text>
            <text x="405" y="84" textAnchor="middle" fill="#60A5FA">6-CH</text>
            <text x="536" y="198" fill="#60A5FA">4× MOTOR PWM</text>
            <text x="536" y="211" fill="#94A3B8">(SPEED CTRL)</text>
            <text x="480" y="204" textAnchor="end" fill="#FBBF24">5V BEC</text>
            <text x="220" y="300" textAnchor="middle" fill="#FBBF24">XT60 DC</text>
            <text x="405" y="300" textAnchor="middle" fill="#22D3EE">4× DC</text>
            <text x="621" y="300" textAnchor="middle" fill="#22D3EE">4× 3Ø</text>
          </g>

          {/* Bottom Honesty Verification Note inside SVG */}
          <g transform="translate(24, 386)">
            <rect width="572" height="46" rx="8" fill="#070B14" stroke="#1E293B" />
            <text x="14" y="19" fill="#22D3EE" fontSize="8.5" fontFamily="monospace" fontWeight="700">
              VERIFIED HARDWARE SCOPE
            </text>
            <text x="14" y="35" fill="#94A3B8" fontSize="8.4" fontFamily="monospace">
              Manual 2.4GHz RC control · Onboard KK2.1.5 gyro stabilization · Tested hover flight
            </text>
          </g>
        </svg>
      </div>

      {/* Footer Legend */}
      <div className="flex flex-col gap-3 border-t border-slate-800/80 bg-[#070A11] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <p className="max-w-2xl text-xs leading-relaxed text-slate-300">
          <span className="mr-2 font-mono text-[10px] font-semibold tracking-wider text-cyan-300 uppercase">
            [{UAV_VIEW_META[view].badge}]
          </span>
          {UAV_VIEW_META[view].summary}
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[10px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-amber-400" /> LiPo DC Bus
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-cyan-400" /> ESC / 3Ø Motor Drive
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 border-t border-dashed border-blue-400" /> 2.4GHz RF / PWM Control
          </span>
        </div>
      </div>
    </div>
  );
};

export default UavArchitectureDiagram;
