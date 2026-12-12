import React, { useId, useState } from 'react';

export type TelemetryMode = 'drive' | 'regen' | 'solar';

export interface HeroTelemetryVisualProps {
  /** Additional wrapper classes */
  className?: string;
  /** Compact spacing preset for narrower containers */
  compact?: boolean;
  /** Optional initial operating mode */
  defaultMode?: TelemetryMode;
}

interface ModeTelemetry {
  label: string;
  badge: string;
  packVoltage: string;
  packCurrent: string;
  currentTone: string;
  soc: number;
  cellDeltaMv: number;
  packTemp: string;
  rpm: number;
  torqueNm: number;
  efficiency: string;
  solarWatts: number;
  mpptEfficiency: string;
  busRate: string;
  hallState: string;
  curvePoint: { x: number; y: number };
  cellVoltages: number[];
}

const MODE_DATA: Record<TelemetryMode, ModeTelemetry> = {
  drive: {
    label: 'EV DRIVE',
    badge: 'PROPULSION ACTIVE',
    packVoltage: '49.6 V',
    packCurrent: '-34.2 A',
    currentTone: 'text-cyan-300',
    soc: 86,
    cellDeltaMv: 14,
    packTemp: '32.4 °C',
    rpm: 2480,
    torqueNm: 41.5,
    efficiency: '92.4%',
    solarWatts: 186,
    mpptEfficiency: '96.2%',
    busRate: '500 kbps CAN',
    hallState: '101',
    curvePoint: { x: 118, y: 42 },
    cellVoltages: [3.82, 3.83, 3.81, 3.82, 3.83, 3.82, 3.81, 3.83],
  },
  regen: {
    label: 'ALT REGEN',
    badge: 'ENERGY RECOVERY',
    packVoltage: '51.2 V',
    packCurrent: '+16.8 A',
    currentTone: 'text-emerald-300',
    soc: 88,
    cellDeltaMv: 11,
    packTemp: '30.8 °C',
    rpm: 1640,
    torqueNm: -18.4,
    efficiency: '87.8%',
    solarWatts: 142,
    mpptEfficiency: '95.8%',
    busRate: '115.2k UART',
    hallState: '011',
    curvePoint: { x: 82, y: 60 },
    cellVoltages: [3.94, 3.93, 3.94, 3.95, 3.94, 3.93, 3.94, 3.94],
  },
  solar: {
    label: 'SOLAR MPPT',
    badge: 'PV TRICKLE CHARGE',
    packVoltage: '52.1 V',
    packCurrent: '+6.4 A',
    currentTone: 'text-sky-300',
    soc: 92,
    cellDeltaMv: 9,
    packTemp: '28.1 °C',
    rpm: 0,
    torqueNm: 0.0,
    efficiency: '96.6%',
    solarWatts: 312,
    mpptEfficiency: '97.1%',
    busRate: 'UART + Wi-Fi',
    hallState: '000',
    curvePoint: { x: 24, y: 84 },
    cellVoltages: [4.01, 4.01, 4.00, 4.01, 4.02, 4.01, 4.00, 4.01],
  },
};

/**
 * Tesla/SpaceX-inspired technical hardware display for the Hero section.
 * Visualizes EV powertrain, BMS cell telemetry, embedded MCU bus activity,
 * BLDC torque-RPM operating curve, and Solar MPPT charging in real time.
 */
export const HeroTelemetryVisual: React.FC<HeroTelemetryVisualProps> = ({
  className = '',
  compact = false,
  defaultMode = 'drive',
}) => {
  const [mode, setMode] = useState<TelemetryMode>(defaultMode);
  const uid = useId().replace(/:/g, '');
  const data = MODE_DATA[mode];

  const isDrive = mode === 'drive';
  const isRegen = mode === 'regen';
  const isSolar = mode === 'solar';

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0B0F17]/95 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-md ${className}`}
    >
      {/* Top hairline cyan accent */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />

      {/* Header Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 bg-[#080C14]/90 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
          </span>
          <div className="font-mono text-[11px] font-medium tracking-[0.14em] text-slate-200 uppercase">
            EV POWERTRAIN &amp; BMS TELEMETRY
          </div>
        </div>

        {/* Interactive Mode Switcher */}
        <div
          role="tablist"
          aria-label="Powertrain telemetry mode"
          className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#06080D] p-0.5"
        >
          {(Object.keys(MODE_DATA) as TelemetryMode[]).map((key) => {
            const active = key === mode;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(key)}
                className={`rounded-md px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider transition-all ${
                  active
                    ? 'bg-cyan-500/15 text-cyan-300 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.45)]'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {MODE_DATA[key].label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Body */}
      <div className={compact ? 'space-y-3 p-3.5 sm:p-4' : 'space-y-4 p-4 sm:p-5'}>
        {/* Interactive Powertrain + BMS + MCU Schematic */}
        <div className="relative rounded-xl border border-slate-800/80 bg-[#060910] p-2.5 sm:p-3">
          <div className="mb-1.5 flex items-center justify-between px-1">
            <span className="font-mono text-[10px] tracking-[0.12em] text-slate-400 uppercase">
              HARDWARE ARCHITECTURE BUS
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              {data.badge}
            </span>
          </div>

          <svg
            viewBox="0 0 600 226"
            className="h-auto w-full"
            role="img"
            aria-label="EV powertrain, solar MPPT, Li-ion BMS, microcontroller, and BLDC motor schematic"
          >
            <defs>
              <pattern
                id={`htv-grid-${uid}`}
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="#1E293B"
                  strokeWidth="0.5"
                  strokeOpacity="0.45"
                />
              </pattern>
              <linearGradient id={`htv-card-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#121A2A" />
                <stop offset="100%" stopColor="#0A101B" />
              </linearGradient>
              <filter id={`htv-glow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <rect width="600" height="226" rx="8" fill={`url(#htv-grid-${uid})`} />

            {/* Connection Paths */}
            {/* Solar -> BMS */}
            <path
              id={`htv-solar-bms-${uid}`}
              d="M 142 46 L 194 46"
              fill="none"
              stroke={isSolar ? '#38BDF8' : '#22D3EE'}
              strokeWidth={isSolar ? '2.2' : '1.4'}
              strokeOpacity={isSolar ? '0.95' : '0.45'}
            />

            {/* BMS <-> Controller HV DC Bus */}
            <path
              id={`htv-bms-ctrl-${uid}`}
              d="M 332 46 L 388 46"
              fill="none"
              stroke={isRegen ? '#10B981' : '#22D3EE'}
              strokeWidth={isSolar ? '1.2' : '2.2'}
              strokeOpacity={isSolar ? '0.35' : '0.9'}
            />
            <path
              id={`htv-ctrl-bms-${uid}`}
              d="M 388 46 L 332 46"
              fill="none"
              stroke="transparent"
            />

            {/* Controller <-> BLDC 3-Phase */}
            <path
              id={`htv-ctrl-bldc-${uid}`}
              d="M 456 80 L 456 128"
              fill="none"
              stroke={isRegen ? '#10B981' : '#22D3EE'}
              strokeWidth={isSolar ? '1.2' : '2.2'}
              strokeOpacity={isSolar ? '0.35' : '0.92'}
            />
            <path
              id={`htv-bldc-ctrl-${uid}`}
              d="M 456 128 L 456 80"
              fill="none"
              stroke="transparent"
            />
            {/* Secondary phase lines */}
            <path
              d="M 448 80 L 448 128 M 464 80 L 464 128"
              fill="none"
              stroke={isRegen ? '#10B981' : '#22D3EE'}
              strokeWidth="0.9"
              strokeOpacity={isSolar ? '0.2' : '0.5'}
            />

            {/* BMS <-> MCU (UART/CAN Telemetry) */}
            <path
              id={`htv-bms-mcu-${uid}`}
              d="M 262 80 L 262 128"
              fill="none"
              stroke="#3B82F6"
              strokeWidth="1.5"
              strokeDasharray="4 3"
              strokeOpacity="0.85"
            />

            {/* MCU <-> Controller (PWM / CAN Control) */}
            <path
              id={`htv-mcu-ctrl-${uid}`}
              d="M 332 152 L 360 152 L 360 64 L 388 64"
              fill="none"
              stroke="#3B82F6"
              strokeWidth="1.5"
              strokeDasharray="4 3"
              strokeOpacity="0.85"
            />

            {/* BLDC Hall Feedback -> MCU */}
            <path
              id={`htv-hall-mcu-${uid}`}
              d="M 388 176 L 332 176"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="1.25"
              strokeDasharray="3 3"
              strokeOpacity={isSolar ? '0.3' : '0.8'}
            />

            {/* Solar -> MCU MPPT sense */}
            <path
              d="M 80 80 L 80 164 L 194 164"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="1.2"
              strokeDasharray="3 4"
              strokeOpacity={isSolar ? '0.85' : '0.4'}
            />

            {/* Animated Energy & Telemetry Pulses */}
            <g className="motion-reduce:hidden" filter={`url(#htv-glow-${uid})`}>
              {/* Solar flow */}
              <circle r={isSolar ? '3.5' : '2.4'} fill="#38BDF8">
                <animateMotion dur={isSolar ? '1.3s' : '2.8s'} repeatCount="indefinite">
                  <mpath href={`#htv-solar-bms-${uid}`} />
                </animateMotion>
              </circle>

              {/* HV DC Bus flow */}
              {isDrive && (
                <>
                  <circle r="3.4" fill="#22D3EE">
                    <animateMotion dur="1.2s" repeatCount="indefinite">
                      <mpath href={`#htv-bms-ctrl-${uid}`} />
                    </animateMotion>
                  </circle>
                  <circle r="3.4" fill="#22D3EE">
                    <animateMotion dur="1.0s" repeatCount="indefinite">
                      <mpath href={`#htv-ctrl-bldc-${uid}`} />
                    </animateMotion>
                  </circle>
                </>
              )}

              {isRegen && (
                <>
                  <circle r="3.4" fill="#10B981">
                    <animateMotion dur="1.15s" repeatCount="indefinite">
                      <mpath href={`#htv-bldc-ctrl-${uid}`} />
                    </animateMotion>
                  </circle>
                  <circle r="3.4" fill="#10B981">
                    <animateMotion dur="1.25s" repeatCount="indefinite">
                      <mpath href={`#htv-ctrl-bms-${uid}`} />
                    </animateMotion>
                  </circle>
                </>
              )}

              {/* CAN/UART Signal Pulses */}
              <circle r="2.5" fill="#60A5FA">
                <animateMotion dur="1.8s" repeatCount="indefinite">
                  <mpath href={`#htv-bms-mcu-${uid}`} />
                </animateMotion>
              </circle>
              <circle r="2.5" fill="#60A5FA">
                <animateMotion dur="2.1s" repeatCount="indefinite">
                  <mpath href={`#htv-mcu-ctrl-${uid}`} />
                </animateMotion>
              </circle>
              {!isSolar && (
                <circle r="2.2" fill="#93C5FD">
                  <animateMotion dur="1.6s" repeatCount="indefinite">
                    <mpath href={`#htv-hall-mcu-${uid}`} />
                  </animateMotion>
                </circle>
              )}
            </g>

            {/* NODE 1: Solar PV MPPT */}
            <g transform="translate(18, 14)">
              <rect
                width="124"
                height="66"
                rx="8"
                fill={`url(#htv-card-${uid})`}
                stroke={isSolar ? '#38BDF8' : '#1E293B'}
                strokeWidth={isSolar ? '1.5' : '1'}
              />
              <text x="10" y="20" fill="#38BDF8" fontSize="8.5" fontFamily="monospace" fontWeight="700">
                SOLAR PV · MPPT
              </text>
              <text x="10" y="38" fill="#F8FAFC" fontSize="13" fontFamily="monospace" fontWeight="700">
                {data.solarWatts} W
              </text>
              <text x="10" y="54" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
                η {data.mpptEfficiency} · DC-DC
              </text>
            </g>

            {/* NODE 2: Li-ion Pack + Smart BMS */}
            <g transform="translate(194, 14)">
              <rect
                width="138"
                height="66"
                rx="8"
                fill={`url(#htv-card-${uid})`}
                stroke="#22D3EE"
                strokeWidth="1.25"
                strokeOpacity="0.7"
              />
              <text x="10" y="20" fill="#22D3EE" fontSize="8.5" fontFamily="monospace" fontWeight="700">
                LI-ION PACK + BMS
              </text>
              <text x="10" y="38" fill="#F8FAFC" fontSize="13" fontFamily="monospace" fontWeight="700">
                {data.packVoltage} · {data.soc}%
              </text>
              <text x="10" y="54" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
                13S · ΔV {data.cellDeltaMv}mV
              </text>
            </g>

            {/* NODE 3: EV Motor Controller */}
            <g transform="translate(388, 14)">
              <rect
                width="194"
                height="66"
                rx="8"
                fill={`url(#htv-card-${uid})`}
                stroke={isDrive ? '#22D3EE' : isRegen ? '#10B981' : '#1E293B'}
                strokeWidth={isSolar ? '1' : '1.4'}
              />
              <text x="12" y="20" fill="#60A5FA" fontSize="8.5" fontFamily="monospace" fontWeight="700">
                EV FOC / BLDC CONTROLLER
              </text>
              <text x="12" y="38" fill="#F8FAFC" fontSize="13" fontFamily="monospace" fontWeight="700">
                {data.packCurrent}
              </text>
              <text x="12" y="54" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
                PWM 16 kHz · REGEN READY
              </text>
            </g>

            {/* NODE 4: Embedded MCU */}
            <g transform="translate(194, 128)">
              <rect
                width="138"
                height="72"
                rx="8"
                fill={`url(#htv-card-${uid})`}
                stroke="#3B82F6"
                strokeWidth="1.3"
                strokeOpacity="0.8"
              />
              <text x="10" y="20" fill="#60A5FA" fontSize="8.5" fontFamily="monospace" fontWeight="700">
                STM32 / ESP32 MCU
              </text>
              <text x="10" y="38" fill="#F8FAFC" fontSize="11.5" fontFamily="monospace" fontWeight="700">
                EMS + TELEMETRY
              </text>
              <text x="10" y="53" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
                {data.busRate}
              </text>
              <text x="10" y="65" fill="#38BDF8" fontSize="8" fontFamily="monospace">
                RELAY · ADC · IoT SYNC
              </text>
            </g>

            {/* NODE 5: BLDC Traction Motor */}
            <g transform="translate(388, 128)">
              <rect
                width="194"
                height="72"
                rx="8"
                fill={`url(#htv-card-${uid})`}
                stroke={isRegen ? '#10B981' : isDrive ? '#22D3EE' : '#1E293B'}
                strokeWidth={isSolar ? '1' : '1.4'}
              />
              <text x="12" y="20" fill="#22D3EE" fontSize="8.5" fontFamily="monospace" fontWeight="700">
                BLDC HUB / TRACTION MOTOR
              </text>
              <text x="12" y="39" fill="#F8FAFC" fontSize="13" fontFamily="monospace" fontWeight="700">
                {data.rpm} RPM
              </text>
              <text x="12" y="54" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
                3-PHASE U/V/W · HALL {data.hallState}
              </text>
              <text x="12" y="66" fill="#64748B" fontSize="8" fontFamily="monospace">
                TORQUE {data.torqueNm > 0 ? `+${data.torqueNm}` : data.torqueNm} Nm
              </text>
            </g>

            {/* Signal labels */}
            <text x="148" y="39" fill="#64748B" fontSize="7.5" fontFamily="monospace">
              DC IN
            </text>
            <text x="342" y="39" fill="#64748B" fontSize="7.5" fontFamily="monospace">
              HV BUS
            </text>
            <text x="472" y="108" fill="#64748B" fontSize="7.5" fontFamily="monospace">
              3Ø PWM
            </text>
            <text x="270" y="108" fill="#60A5FA" fontSize="7.5" fontFamily="monospace">
              UART
            </text>
            <text x="339" y="189" fill="#60A5FA" fontSize="7.5" fontFamily="monospace">
              HALL
            </text>
            <text x="26" y="158" fill="#38BDF8" fontSize="7.5" fontFamily="monospace">
              MPPT SENSE
            </text>
          </svg>
        </div>

        {/* Lower Telemetry Cards Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {/* Panel A: BLDC Torque-RPM Curve */}
          <div className="rounded-xl border border-slate-800/80 bg-[#070B13] p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                BLDC TORQUE–RPM
              </span>
              <span className="font-mono text-[10px] text-cyan-300">{data.efficiency}</span>
            </div>

            <svg viewBox="0 0 180 96" className="h-20 w-full" aria-label="BLDC torque versus RPM curve">
              {/* Axes */}
              <line x1="20" y1="84" x2="170" y2="84" stroke="#334155" strokeWidth="1" />
              <line x1="20" y1="12" x2="20" y2="84" stroke="#334155" strokeWidth="1" />

              {/* High-efficiency shaded zone */}
              <path
                d="M 55 84 L 55 28 L 122 28 Q 140 34 152 54 L 152 84 Z"
                fill="#06B6D4"
                fillOpacity="0.1"
              />

              {/* Torque envelope curve */}
              <path
                d="M 20 26 L 104 26 Q 134 26 164 68"
                fill="none"
                stroke="#22D3EE"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Power curve dashed */}
              <path
                d="M 20 84 Q 76 42 114 26 L 164 26"
                fill="none"
                stroke="#3B82F6"
                strokeWidth="1.2"
                strokeDasharray="3 3"
                strokeOpacity="0.85"
              />

              {/* Operating point crosshair */}
              <line
                x1={data.curvePoint.x}
                y1="14"
                x2={data.curvePoint.x}
                y2="84"
                stroke="#38BDF8"
                strokeWidth="0.8"
                strokeDasharray="2 2"
                strokeOpacity="0.6"
              />
              <line
                x1="20"
                y1={data.curvePoint.y}
                x2="168"
                y2={data.curvePoint.y}
                stroke="#38BDF8"
                strokeWidth="0.8"
                strokeDasharray="2 2"
                strokeOpacity="0.6"
              />
              <circle
                cx={data.curvePoint.x}
                cy={data.curvePoint.y}
                r="4"
                fill="#06080D"
                stroke="#22D3EE"
                strokeWidth="2"
              />
              <text x="148" y="94" fill="#64748B" fontSize="7" fontFamily="monospace">
                RPM
              </text>
              <text x="4" y="18" fill="#64748B" fontSize="7" fontFamily="monospace">
                Nm
              </text>
            </svg>

            <div className="mt-1.5 flex items-center justify-between font-mono text-[11px]">
              <span className="text-slate-300">{data.rpm} RPM</span>
              <span className={data.currentTone}>{data.torqueNm} Nm</span>
            </div>
          </div>

          {/* Panel B: Li-ion Cell Balance & SOC */}
          <div className="rounded-xl border border-slate-800/80 bg-[#070B13] p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                BMS CELL BALANCE
              </span>
              <span className="font-mono text-[10px] text-emerald-300">BALANCED</span>
            </div>

            <div className="flex h-20 items-end justify-between gap-1.5 px-1 pt-2">
              {data.cellVoltages.map((v, i) => {
                const pct = Math.min(100, Math.max(25, ((v - 3.2) / (4.2 - 3.2)) * 100));
                return (
                  <div key={i} className="flex flex-1 flex-col items-center gap-1">
                    <div className="relative flex h-14 w-full items-end overflow-hidden rounded-sm bg-slate-900">
                      <div
                        className="w-full rounded-sm bg-gradient-to-t from-blue-600 via-cyan-400 to-cyan-300 transition-all duration-500"
                        style={{ height: `${pct}%` }}
                      />
                    </div>
                    <span className="font-mono text-[8px] text-slate-500">C{i + 1}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-1.5 flex items-center justify-between font-mono text-[11px]">
              <span className="text-slate-300">SOC {data.soc}%</span>
              <span className="text-slate-400">{data.packTemp}</span>
            </div>
          </div>

          {/* Panel C: CAN/UART Signal & MPPT */}
          <div className="rounded-xl border border-slate-800/80 bg-[#070B13] p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                CAN / UART PULSE
              </span>
              <span className="font-mono text-[10px] text-blue-400">RX/TX OK</span>
            </div>

            <svg viewBox="0 0 180 80" className="h-20 w-full" aria-label="CAN and UART digital telemetry waveform">
              <line x1="0" y1="24" x2="180" y2="24" stroke="#1E293B" strokeWidth="0.7" strokeDasharray="2 3" />
              <line x1="0" y1="56" x2="180" y2="56" stroke="#1E293B" strokeWidth="0.7" strokeDasharray="2 3" />

              {/* CAN_H digital frame */}
              <path
                d="M 4 32 L 18 32 L 18 14 L 34 14 L 34 32 L 46 32 L 46 14 L 54 14 L 54 32 L 72 32 L 72 14 L 94 14 L 94 32 L 106 32 L 106 14 L 118 14 L 118 32 L 140 32 L 140 14 L 154 14 L 154 32 L 176 32"
                fill="none"
                stroke="#22D3EE"
                strokeWidth="1.5"
              />
              {/* UART / Hall trace */}
              <path
                d="M 4 64 L 26 64 L 26 48 L 52 48 L 52 64 L 78 64 L 78 48 L 104 48 L 104 64 L 130 64 L 130 48 L 156 48 L 156 64 L 176 64"
                fill="none"
                stroke="#3B82F6"
                strokeWidth="1.4"
                strokeOpacity="0.9"
              />

              <text x="4" y="10" fill="#22D3EE" fontSize="7" fontFamily="monospace">
                CAN/BMS FRAME
              </text>
              <text x="4" y="44" fill="#60A5FA" fontSize="7" fontFamily="monospace">
                HALL / PWM CLK
              </text>
            </svg>

            <div className="mt-1.5 flex items-center justify-between font-mono text-[11px]">
              <span className="text-slate-300">MPPT {data.solarWatts}W</span>
              <span className="text-cyan-300">{data.busRate}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroTelemetryVisual;
