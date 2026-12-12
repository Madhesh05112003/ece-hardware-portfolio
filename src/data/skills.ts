import type { SkillCategory } from '@/types/portfolio';

/**
 * Categorized technical skill matrix.
 * Add or update skills within any domain below without modifying UI components.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'hardware',
    title: 'Hardware',
    shortCode: 'HW-01',
    tagline: 'Circuit-level engineering, prototyping, and component diagnostics',
    accent: 'cyan',
    skills: [
      { name: 'PCB Design', detail: 'Schematic capture & board layout fundamentals' },
      { name: 'Circuit Analysis', detail: 'Analog/digital fault tracing & power distribution' },
      { name: 'Electrical Troubleshooting', detail: 'Harness continuity, isolation & root-cause analysis' },
      { name: 'Sensor Integration', detail: 'Hall-effect, current, thermal & environmental sensors' },
      { name: 'Electronic Testing', detail: 'Bench instrumentation & component-level verification' },
    ],
  },
  {
    id: 'electric-vehicles',
    title: 'Electric Vehicles',
    shortCode: 'EV-02',
    tagline: 'Propulsion systems, traction controllers, and traction battery architecture',
    accent: 'blue',
    skills: [
      { name: 'BLDC Motors', detail: 'Hub motor assembly, phase & Hall sensor diagnostics' },
      { name: 'PMSM Fundamentals', detail: 'Permanent magnet synchronous drive principles' },
      { name: 'EV Controllers', detail: 'Throttle, acceleration, regen braking & drive-mode calibration' },
      { name: 'Battery Management Systems', detail: 'SOC calibration, cell balancing & safety validation' },
      { name: 'EV Powertrain', detail: 'Full-vehicle electrical integration & wiring harnesses' },
      { name: 'Testing and Validation', detail: 'Range, load, thermal & efficiency test execution' },
    ],
  },
  {
    id: 'embedded-systems',
    title: 'Embedded Systems',
    shortCode: 'EMB-03',
    tagline: 'Microcontroller firmware, industrial buses, and connected telemetry',
    accent: 'cyan',
    skills: [
      { name: 'Embedded C', detail: 'Register-level peripherals, PWM, ADC/DAC & timers' },
      { name: 'STM32', detail: 'ARM Cortex-M architecture & peripheral interfacing' },
      { name: 'Arduino', detail: 'Rapid hardware prototyping & actuator control' },
      { name: 'ESP8266 / ESP32', detail: 'Wi-Fi / BLE telemetry & IoT relay switching' },
      { name: 'Raspberry Pi', detail: 'Linux edge automation & Python sensor pipelines' },
      { name: 'IoT', detail: 'Cloud dashboards, remote alerts & wireless monitoring' },
      { name: 'UART / RS485 / CAN Fundamentals', detail: 'BMS-to-controller signaling & bus tracing' },
    ],
  },
  {
    id: 'software',
    title: 'Software',
    shortCode: 'SW-04',
    tagline: 'Engineering simulation, ECAD/MCAD design, and scripting toolchain',
    accent: 'blue',
    skills: [
      { name: 'MATLAB / Simulink', detail: 'Control modeling & powertrain simulation' },
      { name: 'SolidWorks', detail: 'Mechanical CAD enclosures & chassis assemblies' },
      { name: 'ANSYS', detail: 'Thermal & structural engineering analysis' },
      { name: 'KiCad', detail: 'Schematic capture & multi-layer PCB design' },
      { name: 'Scilab', detail: 'Numerical computation & signal analysis' },
      { name: 'Python', detail: 'Automation scripting, data logging & Raspberry Pi IoT' },
      { name: 'VS Code', detail: 'Firmware development & version-controlled workflows' },
    ],
  },
  {
    id: 'energy-systems',
    title: 'Energy Systems',
    shortCode: 'ENG-05',
    tagline: 'Solar generation, grid-tied inverters, and stationary battery storage',
    accent: 'cyan',
    skills: [
      { name: 'Solar PV', detail: 'Residential & commercial installation & commissioning' },
      { name: 'Battery Energy Storage Systems', detail: 'BESS charge/discharge testing & SOC verification' },
      { name: 'Inverter Systems', detail: 'Inspection, functional validation & safety compliance' },
      { name: 'Remote Monitoring', detail: 'Online telemetry calibration & live operational diagnostics' },
      { name: 'Electrical Commissioning', detail: 'System integration testing & technical documentation' },
    ],
  },
];
