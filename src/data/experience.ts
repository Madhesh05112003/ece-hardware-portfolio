import type { ExperienceItem } from '@/types/portfolio';

/**
 * Verified professional engineering experience.
 * Strictly reflects verified roles, timelines, domains, and technical deliverables.
 */
export const experiences: ExperienceItem[] = [
  {
    id: 'rd-engineer-ev-systems',
    role: 'R&D Engineer – Electric Vehicle Systems',
    period: 'Aug 2025 – Present',
    isCurrent: true,
    domain: 'EV Powertrain • Battery Systems • Diagnostics • Controller Calibration',
    focusAreas: [
      'EV Powertrain Diagnostics',
      'Li-Ion Pack & BMS Integration',
      'Controller Calibration',
      'BLDC Hub Motors & Harnesses',
    ],
    summary:
      'Hands-on R&D engineering across electric two-wheeler and three-wheeler platforms, spanning vehicle-level electrical diagnostics, BLDC hub motor assembly, lithium-ion BMS integration, and traction controller calibration.',
    responsibilities: [
      'Diagnosed and resolved electrical, electronic, and mechanical faults across EV components and full vehicles, including electric two-wheeler and three-wheeler servicing using test methods aligned with VCU-level validation.',
      'Calibrated EV motor controllers across throttle response, acceleration profiles, regenerative braking, and drive modes, and executed range, load, thermal, and efficiency validation to drive root-cause failure analysis.',
      'Built and validated lithium-ion battery packs with BMS integration, cell balancing verification, and SOC calibration, working hands-on with UART-based BMS-to-controller communication.',
      'Assembled and tested BLDC hub motors and vehicle wiring harnesses, and authored structured technical and test reports for product traceability.',
    ],
    technologies: [
      'BLDC Hub Motors',
      'EV Controllers',
      'Li-Ion BMS',
      'UART Diagnostics',
      'SOC Calibration',
      'Cell Balancing',
      'Thermal & Load Validation',
    ],
  },
  {
    id: 'solar-site-engineer-monitoring',
    role: 'Solar Site Engineer – Online Monitoring Systems',
    period: 'April 2025 – July 2025',
    isCurrent: false,
    domain: 'Solar PV Systems • Site Execution • Remote Monitoring • BESS Documentation',
    focusAreas: [
      'Solar PV Commissioning',
      'Inverter Safety Compliance',
      'Online Telemetry Setup',
      'BESS Verification Records',
    ],
    summary:
      'Site execution and telemetry engineering for residential and commercial Solar PV installations and Battery Energy Storage Systems (BESS), ensuring electrical safety compliance and verified remote monitoring performance.',
    responsibilities: [
      'Executed Solar PV installation, commissioning, and system integration testing for residential and commercial sites, including inverter inspection and electrical safety compliance verification.',
      'Performed online calibration, remote monitoring platform setup, and live plant performance verification to detect and resolve operational anomalies.',
      'Assisted in documenting BESS performance verification covering charge/discharge tests, SOC monitoring, power and energy measurements, efficiency checks, alarm verification, and remote monitoring validation.',
      'Coordinated technical documentation across site execution, engineering, commissioning, and project teams to ensure accurate and timely delivery of Solar PV and BESS records.',
    ],
    technologies: [
      'Solar PV Systems',
      'BESS Validation',
      'Inverter Testing',
      'Remote Monitoring',
      'SOC & Efficiency Checks',
      'Commissioning Compliance',
    ],
  },
];
