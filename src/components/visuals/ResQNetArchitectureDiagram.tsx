import React, { useId, useState } from 'react';

export type ResQNetFocusView = 'full' | 'core0' | 'core1' | 'power-storage';

export interface ResQNetArchitectureDiagramProps {
  /** Additional wrapper classes */
  className?: string;
  /** Enable interactive subsystem filter controls */
  interactive?: boolean;
  /** Initial highlighted subsystem view */
  defaultView?: ResQNetFocusView;
}

const VIEW_META: Record<
  ResQNetFocusView,
  { label: string; badge: string; summary: string }
> = {
  full: {
    label: 'Full System',
    badge: 'DUAL-CORE SMP ARCHITECTURE',
    summary:
      'Complete ESP32-P4 Dual-Core RISC-V disaster communication architecture isolating RF mesh networking & sensors on Core 0 from non-blocking touchscreen UI & Codec2 audio on Core 1.',
  },
  core0: {
    label: 'Core 0 · Comms & Sensors',
    badge: 'CORE 0 // REAL-TIME RF & TELEMETRY',
    summary:
      'Core 0 runs FreeRTOS tasks for Ebyte LoRa mesh networking (SPI), GPS team coordinate tracking (UART), FM RDS emergency broadcasts, and I2C telemetry (BME680, INA219, MCP23017) via a priority message scheduler.',
  },
  core1: {
    label: 'Core 1 · UI & Audio',
    badge: 'CORE 1 // HMI & CODEC2 VOICE',
    summary:
      'Core 1 drives the Waveshare 3.5" 480×320 capacitive TFT with non-blocking partial rendering, manages the 32MB PSRAM offline map tile cache, and handles Codec2 Push-to-Talk voice compression.',
  },
  'power-storage': {
    label: 'Power & Storage',
    badge: 'POWER TELEMETRY & OFFLINE STORAGE',
    summary:
      'INA219 current/voltage monitoring feeds real-time power telemetry to Core 0 while 32MB Flash, 32MB PSRAM tile caching, and MicroSD storage sustain fully offline maps and voice recordings.',
  },
};

/**
 * Interactive technical block-architecture SVG diagram for ResQ-Net (AegisMesh).
 * Maps ESP32-P4 Dual-Core RISC-V FreeRTOS task separation across RF comms,
 * GPS tracking, FM RDS, I2C sensors, capacitive TFT HMI, Codec2 PTT audio, and MicroSD storage.
 */
export const ResQNetArchitectureDiagram: React.FC<ResQNetArchitectureDiagramProps> = ({
  className = '',
  interactive = true,
  defaultView = 'full',
}) => {
  const [view, setView] = useState<ResQNetFocusView>(defaultView);
  const uid = useId().replace(/:/g, '');

  const isCore0Active = view === 'full' || view === 'core0';
  const isCore1Active = view === 'full' || view === 'core1';
  const isPowerStorageActive = view === 'full' || view === 'power-storage';
  const isSensorsActive = view === 'full' || view === 'core0' || view === 'power-storage';
  const isStorageActive = view === 'full' || view === 'core1' || view === 'power-storage';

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
              SYSTEM ARCHITECTURE — RESQ-NET (AEGISMESH)
            </h4>
          </div>
          <p className="mt-0.5 font-mono text-[10px] text-slate-400">
            ESP32-P4 DUAL-CORE RISC-V · 32MB FLASH / 32MB PSRAM · ESP-IDF + FREERTOS
          </p>
        </div>

        {interactive && (
          <div
            role="tablist"
            aria-label="ResQ-Net subsystem focus"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#05070C] p-0.5"
          >
            {(Object.keys(VIEW_META) as ResQNetFocusView[]).map((key) => {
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
                  {VIEW_META[key].label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Responsive SVG Schematic */}
      <div className="overflow-x-auto bg-[#060910] p-3 sm:p-5">
        <svg
          viewBox="0 0 1040 532"
          className="h-auto w-full min-w-[740px]"
          role="img"
          aria-label="ResQ-Net AegisMesh system architecture showing ESP32-P4 Core 0 handling LoRa mesh, GPS, FM RDS, BME680, INA219, and MCP23017, and Core 1 handling Waveshare 3.5 inch TFT touchscreen, PSRAM map cache, MicroSD storage, and Codec2 PTT audio"
        >
          <defs>
            <pattern
              id={`rq-grid-${uid}`}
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

            <linearGradient id={`rq-node-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#131B2C" />
              <stop offset="100%" stopColor="#0A101B" />
            </linearGradient>

            <linearGradient id={`rq-soc-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0F1729" />
              <stop offset="100%" stopColor="#080D17" />
            </linearGradient>

            <marker
              id={`rq-arr-cyan-${uid}`}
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
              id={`rq-arr-blue-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#3B82F6" />
            </marker>
            <marker
              id={`rq-arr-emerald-${uid}`}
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
              id={`rq-arr-amber-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#F59E0B" />
            </marker>
          </defs>

          <rect width="1040" height="532" rx="10" fill={`url(#rq-grid-${uid})`} />

          {/* Stage Column Headers */}
          <g fontFamily="monospace" fontSize="9.5" fill="#64748B" fontWeight="700">
            <text x="24" y="28">01 // RF COMMS, NAV &amp; I2C SENSORS</text>
            <text x="346" y="28">02 // ESP32-P4 DUAL-CORE RISC-V SOC</text>
            <text x="786" y="28">03 // HMI, AUDIO &amp; STORAGE</text>
          </g>

          {/* ==================== CENTRAL SOC CHASSIS ==================== */}
          <g>
            <rect
              x="346"
              y="46"
              width="348"
              height="392"
              rx="12"
              fill={`url(#rq-soc-${uid})`}
              stroke="#3B82F6"
              strokeWidth="1.6"
              strokeOpacity="0.85"
            />

            {/* SoC Header Strip */}
            <rect
              x="358"
              y="56"
              width="324"
              height="26"
              rx="6"
              fill="#1E3A8A"
              fillOpacity="0.32"
              stroke="#2563EB"
              strokeOpacity="0.45"
            />
            <text
              x="370"
              y="73"
              fill="#93C5FD"
              fontSize="9.5"
              fontFamily="monospace"
              fontWeight="700"
            >
              ESP32-P4 · ESP-IDF · FREERTOS SMP
            </text>

            {/* Memory & Cache Ribbon */}
            <g opacity={isPowerStorageActive || isCore1Active ? 1 : 0.45}>
              <rect
                x="358"
                y="90"
                width="102"
                height="28"
                rx="5"
                fill="#070C16"
                stroke={isPowerStorageActive ? '#22D3EE' : '#1E293B'}
                strokeWidth="1.1"
              />
              <text x="368" y="108" fill="#E2E8F0" fontSize="8.5" fontFamily="monospace" fontWeight="700">
                32MB FLASH
              </text>

              <rect
                x="468"
                y="90"
                width="214"
                height="28"
                rx="5"
                fill="#070C16"
                stroke={isStorageActive ? '#22D3EE' : '#1E293B'}
                strokeWidth="1.1"
              />
              <text x="478" y="108" fill="#22D3EE" fontSize="8.5" fontFamily="monospace" fontWeight="700">
                32MB PSRAM · MAP TILE CACHE
              </text>
            </g>

            {/* CORE 0 Sub-block */}
            <g opacity={isCore0Active ? 1 : 0.35}>
              <rect
                x="358"
                y="130"
                width="324"
                height="130"
                rx="9"
                fill={`url(#rq-node-${uid})`}
                stroke="#22D3EE"
                strokeWidth={isCore0Active ? '1.6' : '1.1'}
              />
              <text
                x="372"
                y="150"
                fill="#22D3EE"
                fontSize="9.5"
                fontFamily="monospace"
                fontWeight="700"
              >
                CORE 0 // COMMS, TELEMETRY &amp; POWER
              </text>
              <text x="372" y="170" fill="#E2E8F0" fontSize="10" fontFamily="monospace">
                • Priority-Based Message Scheduler
              </text>
              <text x="372" y="189" fill="#CBD5E1" fontSize="10" fontFamily="monospace">
                • LoRa Mesh Routing &amp; SOS Alerts
              </text>
              <text x="372" y="208" fill="#CBD5E1" fontSize="10" fontFamily="monospace">
                • GPS Position &amp; Trail Telemetry
              </text>
              <text x="372" y="227" fill="#CBD5E1" fontSize="10" fontFamily="monospace">
                • FM RDS Broadcast &amp; I2C Sensor Poll
              </text>
              <text x="372" y="246" fill="#34D399" fontSize="8.5" fontFamily="monospace">
                TASKS: SPI · UART · I2C · POWER GUARD
              </text>
            </g>

            {/* Inter-Core FreeRTOS IPC Channel */}
            <g>
              <rect
                x="376"
                y="269"
                width="288"
                height="22"
                rx="11"
                fill="#070C17"
                stroke="#3B82F6"
                strokeWidth="1"
                strokeDasharray="3 2"
              />
              <text
                x="520"
                y="283"
                textAnchor="middle"
                fill="#60A5FA"
                fontSize="8.2"
                fontFamily="monospace"
                fontWeight="700"
              >
                FREERTOS IPC QUEUES ⇄ SHARED PSRAM BUFFER
              </text>
            </g>

            {/* CORE 1 Sub-block */}
            <g opacity={isCore1Active ? 1 : 0.35}>
              <rect
                x="358"
                y="300"
                width="324"
                height="126"
                rx="9"
                fill={`url(#rq-node-${uid})`}
                stroke="#38BDF8"
                strokeWidth={isCore1Active ? '1.6' : '1.1'}
              />
              <text
                x="372"
                y="320"
                fill="#38BDF8"
                fontSize="9.5"
                fontFamily="monospace"
                fontWeight="700"
              >
                CORE 1 // HMI DISPLAY &amp; VOICE AUDIO
              </text>
              <text x="372" y="340" fill="#E2E8F0" fontSize="10" fontFamily="monospace">
                • Non-Blocking UI + Partial Rendering
              </text>
              <text x="372" y="359" fill="#CBD5E1" fontSize="10" fontFamily="monospace">
                • Offline Tactical Map Tile Engine
              </text>
              <text x="372" y="378" fill="#CBD5E1" fontSize="10" fontFamily="monospace">
                • Codec2 Voice Compression &amp; PTT
              </text>
              <text x="372" y="397" fill="#CBD5E1" fontSize="10" fontFamily="monospace">
                • MicroSD Map &amp; Voice Recording I/O
              </text>
              <text x="372" y="415" fill="#38BDF8" fontSize="8.5" fontFamily="monospace">
                ZERO-STALL UI · PSRAM TILE PIPELINE
              </text>
            </g>
          </g>

          {/* ==================== SIGNAL & BUS PATHS ==================== */}

          {/* Left 1: Ebyte LoRa <-> Core 0 (SPI) */}
          <path
            id={`rq-lora-path-${uid}`}
            d="M 254 84 L 298 84 L 298 164 L 356 164"
            fill="none"
            stroke="#22D3EE"
            strokeWidth={isCore0Active ? '2.1' : '1.1'}
            strokeOpacity={isCore0Active ? '0.92' : '0.2'}
            markerStart={`url(#rq-arr-cyan-${uid})`}
            markerEnd={`url(#rq-arr-cyan-${uid})`}
          />

          {/* Left 2: GPS -> Core 0 (UART) */}
          <path
            id={`rq-gps-path-${uid}`}
            d="M 254 184 L 356 184"
            fill="none"
            stroke="#10B981"
            strokeWidth={isCore0Active ? '2' : '1.1'}
            strokeOpacity={isCore0Active ? '0.9' : '0.2'}
            markerEnd={`url(#rq-arr-emerald-${uid})`}
          />

          {/* Left 3: Core 0 -> FM RDS TX */}
          <path
            id={`rq-fm-path-${uid}`}
            d="M 356 212 L 314 212 L 314 282 L 256 282"
            fill="none"
            stroke="#F59E0B"
            strokeWidth={isCore0Active ? '1.9' : '1.1'}
            strokeOpacity={isCore0Active ? '0.88' : '0.2'}
            markerEnd={`url(#rq-arr-amber-${uid})`}
          />

          {/* Left 4: I2C Sensors & GPIO <-> Core 0 */}
          <path
            id={`rq-i2c-path-${uid}`}
            d="M 254 392 L 328 392 L 328 240 L 356 240"
            fill="none"
            stroke="#3B82F6"
            strokeWidth={isSensorsActive ? '2' : '1.1'}
            strokeDasharray="4 3"
            strokeOpacity={isSensorsActive ? '0.92' : '0.2'}
            markerStart={`url(#rq-arr-blue-${uid})`}
            markerEnd={`url(#rq-arr-blue-${uid})`}
          />

          {/* Right 1: Core 1 <-> Waveshare 3.5" TFT Touch */}
          <path
            id={`rq-tft-path-${uid}`}
            d="M 684 328 L 716 328 L 716 100 L 784 100"
            fill="none"
            stroke="#22D3EE"
            strokeWidth={isCore1Active ? '2.2' : '1.1'}
            strokeOpacity={isCore1Active ? '0.94' : '0.2'}
            markerStart={`url(#rq-arr-cyan-${uid})`}
            markerEnd={`url(#rq-arr-cyan-${uid})`}
          />

          {/* Right 2: Core 1 <-> Codec2 Audio & PTT */}
          <path
            id={`rq-audio-path-${uid}`}
            d="M 684 358 L 732 358 L 732 242 L 784 242"
            fill="none"
            stroke="#3B82F6"
            strokeWidth={isCore1Active ? '2' : '1.1'}
            strokeOpacity={isCore1Active ? '0.92' : '0.2'}
            markerStart={`url(#rq-arr-blue-${uid})`}
            markerEnd={`url(#rq-arr-blue-${uid})`}
          />

          {/* Right 3: Core 1 <-> MicroSD Offline Storage */}
          <path
            id={`rq-sd-path-${uid}`}
            d="M 684 392 L 784 392"
            fill="none"
            stroke="#10B981"
            strokeWidth={isStorageActive ? '2.1' : '1.1'}
            strokeOpacity={isStorageActive ? '0.94' : '0.2'}
            markerStart={`url(#rq-arr-emerald-${uid})`}
            markerEnd={`url(#rq-arr-emerald-${uid})`}
          />

          {/* Animated Signal Packets */}
          <g className="motion-reduce:hidden">
            {isCore0Active && (
              <>
                <circle r="3.2" fill="#22D3EE">
                  <animateMotion dur="2.1s" repeatCount="indefinite">
                    <mpath href={`#rq-lora-path-${uid}`} />
                  </animateMotion>
                </circle>
                <circle r="3" fill="#10B981">
                  <animateMotion dur="1.7s" repeatCount="indefinite">
                    <mpath href={`#rq-gps-path-${uid}`} />
                  </animateMotion>
                </circle>
                <circle r="2.8" fill="#F59E0B">
                  <animateMotion dur="2.5s" repeatCount="indefinite">
                    <mpath href={`#rq-fm-path-${uid}`} />
                  </animateMotion>
                </circle>
              </>
            )}
            {isSensorsActive && (
              <circle r="2.8" fill="#60A5FA">
                <animateMotion dur="2.3s" repeatCount="indefinite">
                  <mpath href={`#rq-i2c-path-${uid}`} />
                </animateMotion>
              </circle>
            )}
            {isCore1Active && (
              <>
                <circle r="3.2" fill="#22D3EE">
                  <animateMotion dur="2.0s" repeatCount="indefinite">
                    <mpath href={`#rq-tft-path-${uid}`} />
                  </animateMotion>
                </circle>
                <circle r="3" fill="#60A5FA">
                  <animateMotion dur="2.2s" repeatCount="indefinite">
                    <mpath href={`#rq-audio-path-${uid}`} />
                  </animateMotion>
                </circle>
              </>
            )}
            {isStorageActive && (
              <circle r="3" fill="#10B981">
                <animateMotion dur="1.6s" repeatCount="indefinite">
                  <mpath href={`#rq-sd-path-${uid}`} />
                </animateMotion>
              </circle>
            )}
          </g>

          {/* ==================== COLUMN 1: CORE 0 PERIPHERALS ==================== */}

          {/* 1A: Ebyte LoRa Mesh Module */}
          <g transform="translate(24, 46)" opacity={isCore0Active ? 1 : 0.35}>
            <rect
              width="230"
              height="74"
              rx="8"
              fill={`url(#rq-node-${uid})`}
              stroke="#22D3EE"
              strokeWidth="1.4"
            />
            <text x="12" y="21" fill="#22D3EE" fontSize="9" fontFamily="monospace" fontWeight="700">
              EBYTE LoRa MESH (SPI)
            </text>
            <text x="12" y="40" fill="#F8FAFC" fontSize="11.5" fontFamily="sans-serif" fontWeight="600">
              Long-Range Mesh Transceiver
            </text>
            <text x="12" y="58" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
              Off-Grid Relay · SOS Priority Packets
            </text>
          </g>

          {/* 1B: GPS Receiver */}
          <g transform="translate(24, 146)" opacity={isCore0Active ? 1 : 0.35}>
            <rect
              width="230"
              height="74"
              rx="8"
              fill={`url(#rq-node-${uid})`}
              stroke="#10B981"
              strokeWidth="1.4"
            />
            <text x="12" y="21" fill="#34D399" fontSize="9" fontFamily="monospace" fontWeight="700">
              GPS RECEIVER (UART)
            </text>
            <text x="12" y="40" fill="#F8FAFC" fontSize="11.5" fontFamily="sans-serif" fontWeight="600">
              GNSS Team Position &amp; Trails
            </text>
            <text x="12" y="58" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
              Live Fix · Breadcrumb Coordinates
            </text>
          </g>

          {/* 1C: FM RDS Emergency Transmitter */}
          <g transform="translate(24, 246)" opacity={isCore0Active ? 1 : 0.35}>
            <rect
              width="230"
              height="74"
              rx="8"
              fill={`url(#rq-node-${uid})`}
              stroke="#F59E0B"
              strokeWidth="1.4"
            />
            <text x="12" y="21" fill="#FBBF24" fontSize="9" fontFamily="monospace" fontWeight="700">
              FM RDS EMERGENCY TX
            </text>
            <text x="12" y="40" fill="#F8FAFC" fontSize="11.5" fontFamily="sans-serif" fontWeight="600">
              Civilian Alert Broadcast
            </text>
            <text x="12" y="58" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
              Local FM Text &amp; Voice Warning Feed
            </text>
          </g>

          {/* 1D: I2C Environmental, Power & GPIO Expansion */}
          <g transform="translate(24, 346)" opacity={isSensorsActive ? 1 : 0.35}>
            <rect
              width="230"
              height="92"
              rx="8"
              fill={`url(#rq-node-${uid})`}
              stroke={isPowerStorageActive ? '#22D3EE' : '#3B82F6'}
              strokeWidth="1.5"
            />
            <text x="12" y="21" fill="#60A5FA" fontSize="9" fontFamily="monospace" fontWeight="700">
              I2C SENSORS &amp; EXPANSION
            </text>
            <text x="12" y="40" fill="#E2E8F0" fontSize="9.5" fontFamily="monospace">
              • BME680  Env / Air Quality
            </text>
            <text x="12" y="58" fill="#22D3EE" fontSize="9.5" fontFamily="monospace">
              • INA219  Bus V/I Power Monitor
            </text>
            <text x="12" y="76" fill="#CBD5E1" fontSize="9.5" fontFamily="monospace">
              • MCP23017 16-Bit GPIO Expander
            </text>
          </g>

          {/* ==================== COLUMN 3: CORE 1 PERIPHERALS ==================== */}

          {/* 3A: Waveshare 3.5" TFT Touchscreen */}
          <g transform="translate(786, 46)" opacity={isCore1Active ? 1 : 0.35}>
            <rect
              width="230"
              height="108"
              rx="8"
              fill={`url(#rq-node-${uid})`}
              stroke="#22D3EE"
              strokeWidth="1.5"
            />
            <text x="12" y="21" fill="#22D3EE" fontSize="9" fontFamily="monospace" fontWeight="700">
              WAVESHARE 3.5&quot; TFT TOUCH
            </text>
            <text x="12" y="41" fill="#F8FAFC" fontSize="11.5" fontFamily="sans-serif" fontWeight="600">
              480×320 Capacitive HMI
            </text>
            <text x="12" y="61" fill="#CBD5E1" fontSize="9" fontFamily="monospace">
              • Non-Blocking UI Rendering
            </text>
            <text x="12" y="78" fill="#CBD5E1" fontSize="9" fontFamily="monospace">
              • Partial Region Screen Updates
            </text>
            <text x="12" y="95" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
              • Tactical Offline Map &amp; SOS HUD
            </text>
          </g>

          {/* 3B: Audio & Codec2 PTT Subsystem */}
          <g transform="translate(786, 188)" opacity={isCore1Active ? 1 : 0.35}>
            <rect
              width="230"
              height="108"
              rx="8"
              fill={`url(#rq-node-${uid})`}
              stroke="#3B82F6"
              strokeWidth="1.5"
            />
            <text x="12" y="21" fill="#60A5FA" fontSize="9" fontFamily="monospace" fontWeight="700">
              AUDIO &amp; PTT SUBSYSTEM
            </text>
            <text x="12" y="41" fill="#F8FAFC" fontSize="11.5" fontFamily="sans-serif" fontWeight="600">
              Codec2 Digital Voice Link
            </text>
            <text x="12" y="61" fill="#CBD5E1" fontSize="9" fontFamily="monospace">
              • Ultra-Low-Bitrate Compression
            </text>
            <text x="12" y="78" fill="#CBD5E1" fontSize="9" fontFamily="monospace">
              • Push-to-Talk (PTT) Hardware Key
            </text>
            <text x="12" y="95" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
              • Mic Preamp / Speaker Output
            </text>
          </g>

          {/* 3C: MicroSD Offline Storage */}
          <g transform="translate(786, 330)" opacity={isStorageActive ? 1 : 0.35}>
            <rect
              width="230"
              height="108"
              rx="8"
              fill={`url(#rq-node-${uid})`}
              stroke="#10B981"
              strokeWidth="1.5"
            />
            <text x="12" y="21" fill="#34D399" fontSize="9" fontFamily="monospace" fontWeight="700">
              MICROSD OFFLINE STORAGE
            </text>
            <text x="12" y="41" fill="#F8FAFC" fontSize="11.5" fontFamily="sans-serif" fontWeight="600">
              Map Tiles &amp; Voice Archive
            </text>
            <text x="12" y="61" fill="#CBD5E1" fontSize="9" fontFamily="monospace">
              • Pre-Loaded Offline Map Tiles
            </text>
            <text x="12" y="78" fill="#CBD5E1" fontSize="9" fontFamily="monospace">
              • Compressed Voice Note Logs
            </text>
            <text x="12" y="95" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
              • Streams to 32MB PSRAM Cache
            </text>
          </g>

          {/* ==================== WIRE BUS LABELS (COLLISION-FREE) ==================== */}
          <g fontFamily="monospace" fontSize="8" fontWeight="600">
            <text x="260" y="76" fill="#22D3EE">SPI</text>
            <text x="260" y="176" fill="#34D399">UART</text>
            <text x="260" y="274" fill="#FBBF24">RDS/RF</text>
            <text x="260" y="384" fill="#60A5FA">I2C BUS</text>

            <text x="724" y="92" fill="#22D3EE">TFT/TOUCH</text>
            <text x="738" y="234" fill="#60A5FA">I2S/PTT</text>
            <text x="706" y="384" fill="#34D399">SDIO / SPI</text>
          </g>

          {/* ==================== BOTTOM HARDWARE BUS SUMMARY BAR ==================== */}
          <g transform="translate(24, 462)">
            <rect
              width="992"
              height="48"
              rx="8"
              fill="#070B14"
              stroke="#1E293B"
              strokeWidth="1"
            />
            <text x="16" y="20" fill="#22D3EE" fontSize="8.5" fontFamily="monospace" fontWeight="700">
              BUS TOPOLOGY &amp; STATUS
            </text>
            <text x="16" y="37" fill="#94A3B8" fontSize="8.8" fontFamily="monospace">
              SPI (LoRa · Display · SD)  |  UART (GPS)  |  I2C (BME680 · INA219 · MCP23017)  |  I2S/PCM (Codec2 Audio)  |  BOARD-LEVEL HARDWARE VALIDATION
            </text>
          </g>
        </svg>
      </div>

      {/* Footer Legend & Active View Summary */}
      <div className="flex flex-col gap-3 border-t border-slate-800/80 bg-[#070A11] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <p className="max-w-2xl text-xs leading-relaxed text-slate-300">
          <span className="mr-2 font-mono text-[10px] font-semibold tracking-wider text-cyan-300 uppercase">
            [{VIEW_META[view].badge}]
          </span>
          {VIEW_META[view].summary}
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[10px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-cyan-400" /> SPI / Display
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-emerald-400" /> GPS / Storage
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 bg-amber-400" /> FM RDS TX
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-4 border-t border-dashed border-blue-400" /> I2C / Audio
          </span>
        </div>
      </div>
    </div>
  );
};

export default ResQNetArchitectureDiagram;
