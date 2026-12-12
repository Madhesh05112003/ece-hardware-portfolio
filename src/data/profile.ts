import type { Profile } from '@/types/portfolio';

/**
 * Core engineer profile configuration.
 * Edit contact details, bio text, or target roles here to update the entire site.
 */
export const profile: Profile = {
  name: 'Madheshwaran A.K.',
  shortName: 'Madheshwaran',
  initials: 'MK',
  location: 'Chennai, Tamil Nadu, India',
  educationSummary: 'B.E. Electronics and Communication Engineering (2025)',
  headline: 'Electronics & Hardware Engineer',
  subheadline: 'EV Systems | Embedded Hardware | BMS | Testing & Validation',
  identity: 'ECE Hardware Engineer | EV R&D Engineer | Embedded Systems Developer',
  availabilityStatus: 'Open to Core Hardware, EV R&D & Embedded Opportunities',
  careerObjective:
    'Electronics and Communication Engineer with hands-on experience in EV powertrain diagnostics, motor controller calibration, lithium-ion battery management systems, and embedded microcontroller platforms (STM32, ESP32). Focused on building reliable, well-validated hardware systems across electric mobility, power electronics, and renewable energy storage.',
  aboutSummary: [
    'I am an Electronics and Communication Engineering graduate (2025) based in Chennai with field and R&D experience spanning electric vehicle powertrains, lithium-ion battery packs, embedded hardware, and utility-grade Solar PV / BESS commissioning.',
    'My work bridges circuit-level troubleshooting and full-vehicle validation—from BLDC hub motor assembly, Hall sensor diagnostics, and UART-based BMS-to-controller integration to motor controller calibration and remote energy system monitoring.',
  ],
  aboutHighlights: [
    {
      id: 'ece-hardware',
      title: 'Electronics & Electrical Hardware',
      description: 'Circuit analysis, PCB design fundamentals, wiring harness integration, and component-level fault isolation.',
      icon: 'circuit',
    },
    {
      id: 'ev-powertrain',
      title: 'EV Powertrain Systems',
      description: 'Controller calibration (throttle, acceleration, regen braking, drive modes) and full-vehicle electrical integration.',
      icon: 'zap',
    },
    {
      id: 'bldc-motor',
      title: 'BLDC Motor Technology',
      description: 'BLDC hub motor assembly, Hall sensor testing, PMSM fundamentals, and drive-level performance diagnostics.',
      icon: 'gauge',
    },
    {
      id: 'li-ion-bms',
      title: 'Lithium-Ion Battery Systems & BMS',
      description: 'Pack integration, SOC calibration, cell balancing verification, safety validation, and UART/BLE/CAN telemetry.',
      icon: 'battery',
    },
    {
      id: 'embedded-iot',
      title: 'Embedded Systems & IoT',
      description: 'STM32, ESP8266/ESP32, Arduino, and Raspberry Pi firmware with Embedded C, Python, PWM/ADC, and sensor networks.',
      icon: 'cpu',
    },
    {
      id: 'testing-validation',
      title: 'Hardware Testing & Troubleshooting',
      description: 'Range, load, thermal, and efficiency validation, root-cause failure analysis, and structured technical test reporting.',
      icon: 'wrench',
    },
    {
      id: 'solar-bess',
      title: 'Solar PV & Energy Storage',
      description: 'PV site commissioning, inverter inspection, online telemetry calibration, and BESS performance verification.',
      icon: 'sun',
    },
  ],
  targetRoles: [
    'Hardware Engineer',
    'Electronics Design Engineer',
    'EV R&D Engineer',
    'Testing & Validation Engineer',
    'Embedded Systems Engineer',
    'Battery Systems Engineer',
    'Power Electronics Engineer',
  ],
  heroMetrics: [
    { label: 'Core Focus', value: 'EV & BMS', unit: 'Powertrain' },
    { label: 'Embedded Stack', value: 'STM32 / ESP32', unit: 'C • UART • CAN' },
    { label: 'Hardware Projects', value: '09', unit: 'Engineering Builds' },
    { label: 'Academic Standing', value: '7.98', unit: 'CGPA • B.E. ECE' },
  ],
  links: {
    // Easy edit: update email address below if needed (verified from attached resume PDF)
    email: 'madhesh5112003@email.com',
    phone: '+91-9344740919',
    linkedin: 'https://www.linkedin.com/in/madheshwaran-a-k-5b81a7228/',
    // Easy edit: update GitHub profile URL below if needed
    github: 'https://github.com/madhesh05112003',
    tribridPortfolio: 'https://madhesh05112003.github.io/tribrid-protfolio/',
  },
  resumePath: '/Madheshwaran_AK_Resume.pdf',
  portraitPath: '/images/profile-suit.jpg',
  portraitAltPath: '/images/profile-alt.jpg',
};
