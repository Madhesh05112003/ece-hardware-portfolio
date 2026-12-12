import React, { useId, useState } from 'react';

export type TriBridFlowMode = 'all' | 'ev-solar' | 'regen' | 'hybrid-fuel';

export interface TriBridArchitectureDiagramProps {
  /** Additional wrapper classes */
  className?: string;
  /** Allow switching operating flow views interactively */
  interactive?: boolean;
  /** Optional initial active flow mode */
  defaultFlow?: TriBridFlowMode;
}

const FLOW_MODES: Record<
  TriBridFlowMode,
  { label: string; summary: string; badge: string }
> = {
  all: {
    label: 'ALL PATHS',
    badge: 'TRI-BRID ARCHITECTURE',
    summary:
      'Complete multi-source power & IoT control topology combining Solar PV, Alternator Regen, Li-ion Battery, and Petrol/LPG auxiliary drive under ESP8266 rule-based EMS.',
  },
  'ev-solar': {
    label: 'SOLAR + EV DRIVE',
    badge: 'ZERO-EMISSION MODE',
    summary:
      'Roof Solar PV charges the Li-ion pack via charge controller while the rule-based EMS routes HV DC through the EV controller to drive the BLDC traction motor.',
  },
  regen: {
    label: 'ALTERNATOR REGEN',
    badge: 'SELF-RECHARGING LOOP',
    summary:
      'Drivetrain-coupled alternator recovers rotational kinetic energy through rectifier/regulator stages to replenish the Li-ion battery pack during operation.',
  },
  'hybrid-fuel': {
    label: 'PETROL / LPG AUX',
    badge: 'EXTENDED RANGE MODE',
    summary:
      'When battery SOC drops below threshold or under high load, the ESP8266 relay matrix & Blynk IoT logic engages the Petrol/LPG dual-fuel auxiliary source.',
  },
};

/**
 * Technical block-architecture SVG diagram for Project 01:
 * Self-Recharging Solar Tri-Brid Vehicle.
 * Clearly shows Solar PV + Alternator Regen + Petrol/LPG + Li-ion Battery Pack
 * -> Rule-Based EMS / ESP8266 Relay Controller (Blynk IoT) -> EV Controller -> BLDC Motor Propulsion.
 */
export const TriBridArchitectureDiagram: React.FC<TriBridArchitectureDiagramProps> = ({
  className = '',
  interactive = true,
  defaultFlow = 'all',
}) => {
  const [flow, setFlow] = useState<TriBridFlowMode>(defaultFlow);
  const uid = useId().replace(/:/g, '');

  const isSolarActive = flow === 'all' || flow === 'ev-solar';
  const isRegenActive = flow === 'all' || flow === 'regen';
  const isFuelActive = flow === 'all' || flow === 'hybrid-fuel';
  const isEvPropulsionActive = flow === 'all' || flow === 'ev-solar' || flow === 'regen';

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
              SYSTEM ARCHITECTURE — SOLAR TRI-BRID VEHICLE
            </h4>
          </div>
          <p className="mt-0.5 font-mono text-[10px] text-slate-400">
            MULTI-SOURCE ENERGY MANAGEMENT · ESP8266 RELAY EMS · BLYNK IoT
          </p>
        </div>

        {interactive && (
          <div
            role="tablist"
            aria-label="Tri-Brid operating path filter"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#05070C] p-0.5"
          >
            {(Object.keys(FLOW_MODES) as TriBridFlowMode[]).map((key) => {
              const active = key === flow;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFlow(key)}
                  className={`rounded-md px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wide transition-all ${
                    active
                      ? 'bg-cyan-500/15 text-cyan-300 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.45)]'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {FLOW_MODES[key].label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Responsive SVG Schematic */}
      <div className="overflow-x-auto bg-[#060910] p-3 sm:p-5">
        <svg
          viewBox="0 0 980 480"
          className="h-auto w-full min-w-[680px]"
          role="img"
          aria-label="Self-Recharging Solar Tri-Brid Vehicle block architecture diagram showing Solar PV, Alternator Regen, Petrol and LPG, Li-ion Battery Pack, Rule-Based EMS with ESP8266 and Blynk IoT, EV Controller, and BLDC Motor Propulsion"
        >
          <defs>
            <pattern
              id={`tb-grid-${uid}`}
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

            <linearGradient id={`tb-node-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#131B2C" />
              <stop offset="100%" stopColor="#0A101B" />
            </linearGradient>

            {/* Arrow Markers */}
            <marker
              id={`arrow-cyan-${uid}`}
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
              id={`arrow-emerald-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#10B981" />
            </marker>
            <marker
              id={`arrow-amber-${uid}`}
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
              id={`arrow-blue-${uid}`}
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

          <rect width="980" height="480" rx="10" fill={`url(#tb-grid-${uid})`} />

          {/* Column Stage Headers */}
          <g fontFamily="monospace" fontSize="9.5" fill="#64748B" fontWeight="700">
            <text x="26" y="26">01 // ENERGY SOURCES &amp; STORAGE</text>
            <text x="314" y="26">02 // RULE-BASED EMS &amp; IoT CONTROL</text>
            <text x="614" y="26">03 // POWER STAGE</text>
            <text x="798" y="26">04 // PROPULSION</text>
          </g>

          {/* ==================== SIGNAL & POWER PATHS ==================== */}

          {/* 1. Solar PV -> Li-ion Battery Pack (Charging Path - Emerald) */}
          <path
            id={`tb-solar-bat-${uid}`}
            d="M 224 86 L 266 86 L 266 278 L 224 278"
            fill="none"
            stroke="#10B981"
            strokeWidth={isSolarActive ? '2.2' : '1.2'}
            strokeOpacity={isSolarActive ? '0.92' : '0.2'}
            markerEnd={`url(#arrow-emerald-${uid})`}
          />

          {/* 2. Alternator Regen -> Li-ion Battery Pack (Charging Path - Emerald) */}
          <path
            id={`tb-alt-bat-${uid}`}
            d="M 224 206 L 250 206 L 250 292 L 224 292"
            fill="none"
            stroke="#10B981"
            strokeWidth={isRegenActive ? '2.2' : '1.2'}
            strokeOpacity={isRegenActive ? '0.92' : '0.2'}
            markerEnd={`url(#arrow-emerald-${uid})`}
          />

          {/* 3. Li-ion Battery Pack -> Relay Switching Matrix / EMS Power Bus (Cyan) */}
          <path
            id={`tb-bat-ems-${uid}`}
            d="M 224 310 L 314 310"
            fill="none"
            stroke="#22D3EE"
            strokeWidth={isEvPropulsionActive ? '2.4' : '1.2'}
            strokeOpacity={isEvPropulsionActive ? '0.95' : '0.25'}
            markerEnd={`url(#arrow-cyan-${uid})`}
          />

          {/* 4. Petrol / LPG Aux -> Relay / Hybrid Coupling (Amber) */}
          <path
            id={`tb-fuel-ems-${uid}`}
            d="M 224 406 L 428 406 L 428 356"
            fill="none"
            stroke="#F59E0B"
            strokeWidth={isFuelActive ? '2.3' : '1.2'}
            strokeOpacity={isFuelActive ? '0.92' : '0.2'}
            markerEnd={`url(#arrow-amber-${uid})`}
          />

          {/* 5. Petrol / LPG Aux direct mechanical/hybrid assist to propulsion */}
          <path
            id={`tb-fuel-prop-${uid}`}
            d="M 544 406 L 876 406 L 876 342"
            fill="none"
            stroke="#F59E0B"
            strokeWidth={isFuelActive ? '2' : '1.1'}
            strokeDasharray="6 4"
            strokeOpacity={isFuelActive ? '0.85' : '0.18'}
            markerEnd={`url(#arrow-amber-${uid})`}
          />
          <line
            x1="428"
            y1="406"
            x2="544"
            y2="406"
            stroke="#F59E0B"
            strokeWidth={isFuelActive ? '2' : '1.1'}
            strokeDasharray="6 4"
            strokeOpacity={isFuelActive ? '0.85' : '0.18'}
          />

          {/* 6. Relay Matrix -> EV Motor Controller (Primary HV DC - Cyan) */}
          <path
            id={`tb-ems-ctrl-${uid}`}
            d="M 544 298 L 612 298"
            fill="none"
            stroke="#22D3EE"
            strokeWidth={isEvPropulsionActive ? '2.6' : '1.2'}
            strokeOpacity={isEvPropulsionActive ? '0.95' : '0.25'}
            markerEnd={`url(#arrow-cyan-${uid})`}
          />

          {/* 7. EV Motor Controller -> BLDC Traction Motor (3-Phase Power - Cyan) */}
          <path
            id={`tb-ctrl-bldc-${uid}`}
            d="M 756 298 L 798 298"
            fill="none"
            stroke="#22D3EE"
            strokeWidth={isEvPropulsionActive ? '2.8' : '1.2'}
            strokeOpacity={isEvPropulsionActive ? '0.95' : '0.25'}
            markerEnd={`url(#arrow-cyan-${uid})`}
          />

          {/* 8. BLDC Mechanical Coupling Feedback -> Alternator Regen (Emerald Loop) */}
          <path
            id={`tb-regen-loop-${uid}`}
            d="M 876 256 L 876 148 L 124 148 L 124 170"
            fill="none"
            stroke="#10B981"
            strokeWidth={isRegenActive ? '2' : '1.1'}
            strokeDasharray="5 4"
            strokeOpacity={isRegenActive ? '0.88' : '0.18'}
            markerEnd={`url(#arrow-emerald-${uid})`}
          />

          {/* 9. ESP8266 Rule-Based EMS <-> Blynk IoT Cloud (Blue Control/Telemetry) */}
          <path
            id={`tb-ems-blynk-${uid}`}
            d="M 428 118 L 428 188"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="1.8"
            strokeDasharray="4 3"
            strokeOpacity="0.9"
            markerStart={`url(#arrow-blue-${uid})`}
            markerEnd={`url(#arrow-blue-${uid})`}
          />

          {/* 10. ESP8266 -> EV Controller Enable / Mode Control Signal (Blue) */}
          <path
            id={`tb-ems-ctrl-sig-${uid}`}
            d="M 544 222 L 684 222 L 684 256"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="1.6"
            strokeDasharray="4 3"
            strokeOpacity="0.85"
            markerEnd={`url(#arrow-blue-${uid})`}
          />

          {/* 11. Battery Voltage / SOC Sense -> ESP8266 EMS (Blue) */}
          <path
            d="M 224 262 L 284 262 L 284 222 L 314 222"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="1.4"
            strokeDasharray="3 3"
            strokeOpacity="0.8"
            markerEnd={`url(#arrow-blue-${uid})`}
          />

          {/* ==================== ANIMATED FLOW PULSES ==================== */}
          <g className="motion-reduce:hidden">
            {isSolarActive && (
              <circle r="3.4" fill="#10B981">
                <animateMotion dur="2.1s" repeatCount="indefinite">
                  <mpath href={`#tb-solar-bat-${uid}`} />
                </animateMotion>
              </circle>
            )}
            {isRegenActive && (
              <>
                <circle r="3.2" fill="#10B981">
                  <animateMotion dur="3.4s" repeatCount="indefinite">
                    <mpath href={`#tb-regen-loop-${uid}`} />
                  </animateMotion>
                </circle>
                <circle r="3.2" fill="#10B981">
                  <animateMotion dur="1.7s" repeatCount="indefinite">
                    <mpath href={`#tb-alt-bat-${uid}`} />
                  </animateMotion>
                </circle>
              </>
            )}
            {isEvPropulsionActive && (
              <>
                <circle r="3.6" fill="#22D3EE">
                  <animateMotion dur="1.5s" repeatCount="indefinite">
                    <mpath href={`#tb-bat-ems-${uid}`} />
                  </animateMotion>
                </circle>
                <circle r="3.6" fill="#22D3EE">
                  <animateMotion dur="1.3s" repeatCount="indefinite">
                    <mpath href={`#tb-ems-ctrl-${uid}`} />
                  </animateMotion>
                </circle>
                <circle r="3.6" fill="#22D3EE">
                  <animateMotion dur="1.1s" repeatCount="indefinite">
                    <mpath href={`#tb-ctrl-bldc-${uid}`} />
                  </animateMotion>
                </circle>
              </>
            )}
            {isFuelActive && (
              <circle r="3.4" fill="#F59E0B">
                <animateMotion dur="2.6s" repeatCount="indefinite">
                  <mpath href={`#tb-fuel-prop-${uid}`} />
                </animateMotion>
              </circle>
            )}
            <circle r="2.6" fill="#60A5FA">
              <animateMotion dur="2.2s" repeatCount="indefinite">
                <mpath href={`#tb-ems-ctrl-sig-${uid}`} />
              </animateMotion>
            </circle>
          </g>

          {/* ==================== ARCHITECTURE BLOCKS ==================== */}

          {/* Block 1A: Solar PV Canopy */}
          <g transform="translate(26, 48)" opacity={isSolarActive ? 1 : 0.4}>
            <rect
              width="198"
              height="66"
              rx="8"
              fill={`url(#tb-node-${uid})`}
              stroke="#10B981"
              strokeWidth="1.4"
            />
            <text x="12" y="21" fill="#34D399" fontSize="9.5" fontFamily="monospace" fontWeight="700">
              SOLAR PV CANOPY
            </text>
            <text x="12" y="38" fill="#E2E8F0" fontSize="11" fontFamily="sans-serif" fontWeight="600">
              Roof Photovoltaic Array
            </text>
            <text x="12" y="54" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
              MPPT / Charge Controller
            </text>
          </g>

          {/* Block 1B: Alternator Regen */}
          <g transform="translate(26, 172)" opacity={isRegenActive ? 1 : 0.4}>
            <rect
              width="198"
              height="66"
              rx="8"
              fill={`url(#tb-node-${uid})`}
              stroke="#10B981"
              strokeWidth="1.4"
            />
            <text x="12" y="21" fill="#34D399" fontSize="9.5" fontFamily="monospace" fontWeight="700">
              ALTERNATOR REGEN
            </text>
            <text x="12" y="38" fill="#E2E8F0" fontSize="11" fontFamily="sans-serif" fontWeight="600">
              Self-Recharging Coupling
            </text>
            <text x="12" y="54" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
              AC→DC Rectifier · Regulator
            </text>
          </g>

          {/* Block 1C: Li-ion Battery Pack */}
          <g transform="translate(26, 258)" opacity={isEvPropulsionActive ? 1 : 0.55}>
            <rect
              width="198"
              height="74"
              rx="8"
              fill={`url(#tb-node-${uid})`}
              stroke="#22D3EE"
              strokeWidth="1.6"
            />
            <text x="12" y="21" fill="#22D3EE" fontSize="9.5" fontFamily="monospace" fontWeight="700">
              LI-ION BATTERY PACK
            </text>
            <text x="12" y="39" fill="#F8FAFC" fontSize="11.5" fontFamily="sans-serif" fontWeight="600">
              HV Storage + Smart BMS
            </text>
            <text x="12" y="56" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
              SOC · Cell Balance · Cutoff
            </text>
          </g>

          {/* Block 1D: Petrol / LPG Dual-Fuel */}
          <g transform="translate(26, 368)" opacity={isFuelActive ? 1 : 0.4}>
            <rect
              width="198"
              height="68"
              rx="8"
              fill={`url(#tb-node-${uid})`}
              stroke="#F59E0B"
              strokeWidth="1.4"
            />
            <text x="12" y="21" fill="#FBBF24" fontSize="9.5" fontFamily="monospace" fontWeight="700">
              PETROL / LPG HYBRID
            </text>
            <text x="12" y="39" fill="#E2E8F0" fontSize="11" fontFamily="sans-serif" fontWeight="600">
              Dual-Fuel Aux Energy Path
            </text>
            <text x="12" y="55" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
              Range Extender · Solenoid
            </text>
          </g>

          {/* Block 2A: Blynk IoT Cloud & Mobile Telemetry */}
          <g transform="translate(314, 48)">
            <rect
              width="230"
              height="66"
              rx="8"
              fill={`url(#tb-node-${uid})`}
              stroke="#3B82F6"
              strokeWidth="1.4"
              strokeDasharray="4 2"
            />
            <text x="14" y="21" fill="#60A5FA" fontSize="9.5" fontFamily="monospace" fontWeight="700">
              BLYNK IoT INTERFACE
            </text>
            <text x="14" y="39" fill="#F8FAFC" fontSize="11" fontFamily="sans-serif" fontWeight="600">
              Remote Telemetry &amp; Mode App
            </text>
            <text x="14" y="54" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
              Wi-Fi Live SOC · Manual Override
            </text>
          </g>

          {/* Block 2B: Rule-Based EMS + ESP8266 Relay Controller */}
          <g transform="translate(314, 190)">
            <rect
              width="230"
              height="164"
              rx="10"
              fill={`url(#tb-node-${uid})`}
              stroke="#3B82F6"
              strokeWidth="1.75"
            />
            <rect
              x="12"
              y="12"
              width="206"
              height="22"
              rx="4"
              fill="#1E3A8A"
              fillOpacity="0.38"
            />
            <text x="20" y="26" fill="#93C5FD" fontSize="9" fontFamily="monospace" fontWeight="700">
              RULE-BASED EMS CORE
            </text>

            <text x="14" y="54" fill="#F8FAFC" fontSize="12.5" fontFamily="sans-serif" fontWeight="700">
              ESP8266 Relay Controller
            </text>
            <text x="14" y="72" fill="#94A3B8" fontSize="9" fontFamily="monospace">
              • Voltage &amp; SOC Threshold Logic
            </text>
            <text x="14" y="88" fill="#94A3B8" fontSize="9" fontFamily="monospace">
              • Multi-Channel Relay Matrix
            </text>
            <text x="14" y="104" fill="#94A3B8" fontSize="9" fontFamily="monospace">
              • EV / Solar / Petrol / LPG Switch
            </text>

            {/* Embedded Status Strip */}
            <rect
              x="14"
              y="120"
              width="202"
              height="30"
              rx="6"
              fill="#060A13"
              stroke="#1E293B"
            />
            <circle cx="28" cy="135" r="3.5" fill="#22D3EE" />
            <text x="38" y="138" fill="#22D3EE" fontSize="8.5" fontFamily="monospace" fontWeight="600">
              {FLOW_MODES[flow].badge}
            </text>
          </g>

          {/* Block 3: EV Motor Controller */}
          <g transform="translate(614, 258)" opacity={isEvPropulsionActive ? 1 : 0.45}>
            <rect
              width="142"
              height="82"
              rx="8"
              fill={`url(#tb-node-${uid})`}
              stroke="#22D3EE"
              strokeWidth="1.5"
            />
            <text x="12" y="21" fill="#22D3EE" fontSize="9" fontFamily="monospace" fontWeight="700">
              EV CONTROLLER
            </text>
            <text x="12" y="40" fill="#F8FAFC" fontSize="11" fontFamily="sans-serif" fontWeight="600">
              3-Phase Inverter
            </text>
            <text x="12" y="56" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
              Throttle · PWM
            </text>
            <text x="12" y="70" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
              Hall Calibration
            </text>
          </g>

          {/* Block 4: BLDC Motor Propulsion */}
          <g transform="translate(798, 258)">
            <rect
              width="156"
              height="82"
              rx="8"
              fill={`url(#tb-node-${uid})`}
              stroke={isFuelActive && !isEvPropulsionActive ? '#F59E0B' : '#22D3EE'}
              strokeWidth="1.7"
            />
            <text x="12" y="21" fill="#22D3EE" fontSize="9" fontFamily="monospace" fontWeight="700">
              PROPULSION DRIVE
            </text>
            <text x="12" y="40" fill="#F8FAFC" fontSize="11.5" fontFamily="sans-serif" fontWeight="700">
              BLDC Traction Motor
            </text>
            <text x="12" y="56" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
              Wheel Hub / Drivetrain
            </text>
            <text x="12" y="70" fill="#34D399" fontSize="8" fontFamily="monospace">
              + Mechanical Regen Feed
            </text>
          </g>

          {/* Wire Callout Labels */}
          <g fontFamily="monospace" fontSize="8" fill="#94A3B8">
            <text x="272" y="138" fill="#34D399">PV CHARGE</text>
            <text x="556" y="288" fill="#22D3EE">HV DC</text>
            <text x="762" y="288" fill="#22D3EE">3Ø</text>
            <text x="438" y="174" fill="#60A5FA">Wi-Fi / MQTT</text>
            <text x="562" y="214" fill="#60A5FA">MODE / RELAY CTRL</text>
            <text x="598" y="398" fill="#FBBF24">DUAL-FUEL AUXILIARY COUPLING</text>
            <text x="588" y="138" fill="#34D399">MECHANICAL ROTATION → REGEN FEEDBACK</text>
          </g>
        </svg>
      </div>

      {/* Footer Legend & Active Mode Summary */}
      <div className="flex flex-col gap-3 border-t border-slate-800/80 bg-[#070A11] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <p className="max-w-2xl text-xs leading-relaxed text-slate-300">
          <span className="mr-2 font-mono text-[10px] font-semibold tracking-wider text-cyan-300 uppercase">
            [{FLOW_MODES[flow].label}]
          </span>
          {FLOW_MODES[flow].summary}
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[10px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-cyan-400" /> HV Power
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-emerald-400" /> Self-Recharge
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-amber-400" /> Petrol / LPG
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 border-t border-dashed border-blue-400" /> IoT / Relay Control
          </span>
        </div>
      </div>
    </div>
  );
};

export default TriBridArchitectureDiagram;
