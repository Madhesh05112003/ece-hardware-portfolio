import type { Project, ProjectCategory } from '@/types/portfolio';

/**
 * Filter tabs shown in the Projects section.
 */
export const projectCategories: ProjectCategory[] = [
  'All',
  'EV & Powertrain',
  'Battery & BMS',
  'Embedded & IoT',
  'Renewable Energy',
];

/**
 * Engineering projects showcase.
 * To add a new project later, append a new `Project` object to this array and place
 * its visual asset inside `public/images/projects/`.
 */
export const projects: Project[] = [
  {
    number: '01',
    id: 'self-recharging-solar-tribrid',
    slug: 'self-recharging-solar-tribrid-vehicle',
    title: 'Self-Recharging Solar Tri-Brid Vehicle',
    subtitle: 'Flagship Multi-Source Hybrid EV with Rule-Based EMS & IoT Telemetry',
    category: 'EV & Powertrain',
    tags: ['Tri-Brid EV', 'BLDC Propulsion', 'Solar PV', 'Alternator Regen', 'ESP8266 IoT', 'Rule-Based EMS'],
    date: 'March 2025',
    status: 'First Prize • Prototype Validated',
    featured: true,
    image: '/images/projects/project-01-tribrid.jpg',
    imageAlt:
      'Dark-studio technical cutaway of the Self-Recharging Solar Tri-Brid Vehicle showing BLDC hub motor, battery pack, solar roof, and power distribution.',
    liveUrl: 'https://madhesh05112003.github.io/tribrid-protfolio/',
    summary:
      'Award-winning tri-fuel hybrid electric vehicle combining Electric (BLDC + Li-ion), Petrol, and LPG propulsion with dual self-recharging via rooftop Solar PV and alternator-assisted energy recovery, coordinated by an ESP8266 relay-based Energy Management System.',
    overview:
      'Engineered to address EV range anxiety and charging infrastructure gaps, the Self-Recharging Solar Tri-Brid Vehicle integrates electric BLDC propulsion alongside petrol and LPG auxiliary sources. A rule-based Energy Management System (EMS) automatically arbitrates between Electric, LPG, and Petrol operating modes based on vehicle speed and battery State of Charge (SOC), while rooftop solar PV panels and an alternator-assisted regenerative charging loop replenish the battery bank during operation.',
    workingPrinciple:
      'During nominal urban speeds with healthy battery SOC, the rule-based EMS engages the BLDC electric drivetrain powered by the lithium-ion battery pack. Rooftop Solar PV feeds a charge controller to continuously trickle-charge the battery under sunlight, while an alternator-assisted charging circuit harvests mechanical energy during engine operation or deceleration. When SOC drops below threshold or load demand spikes, an ESP8266 microcontroller drives relay switching to transition seamlessly to LPG or Petrol modes while streaming live voltage, SOC, and mode telemetry to a Blynk IoT mobile interface.',
    components: [
      'BLDC Traction Motor & EV Motor Controller',
      'Lithium-Ion Battery Pack with BMS & Power Distribution Bus',
      'Rooftop Solar PV Panel & Charge Controller',
      'Alternator-Assisted Regenerative Charging Coupling',
      'Petrol + LPG Auxiliary Powertrain Subsystems',
      'ESP8266 Wi-Fi Microcontroller & Multi-Channel Relay Module',
      'Voltage / Current / Speed Sensing Network & Blynk IoT Dashboard',
    ],
    contributions: [
      'Architected the multi-source tri-brid electrical power distribution and battery management topology integrating Solar PV, alternator charging, and BLDC traction.',
      'Designed and validated the rule-based Energy Management System (EMS) logic for automatic Electric / LPG / Petrol mode selection using vehicle speed and battery SOC thresholds.',
      'Implemented ESP8266 IoT telemetry and relay switching control linked to the Blynk mobile interface for real-time monitoring.',
      'Executed prototype-level validation covering charging behavior, motor performance, energy flow, and full system integration — winning First Prize at the Engineering Technical Event.',
    ],
    technicalSpecs: [
      { label: 'Propulsion Concept', value: 'Tri-Brid (Electric + Petrol + LPG)' },
      { label: 'Primary Drive', value: 'BLDC Motor & EV Controller' },
      { label: 'Energy Harvesting', value: 'Solar PV + Alternator-Assisted Charging' },
      { label: 'Control Architecture', value: 'Rule-Based EMS (Speed & SOC Arbitrated)' },
      { label: 'Embedded & IoT', value: 'ESP8266 Relay Controller + Blynk Telemetry' },
      { label: 'Recognition', value: 'First Prize — Engineering Technical Event' },
    ],
    architectureSpecs: [
      {
        subsystem: 'Energy Inputs',
        role: 'Dual Self-Recharging & Tri-Fuel Supply',
        details: 'Solar PV canopy charging, alternator-assisted regenerative charging, and Petrol/LPG auxiliary sources.',
      },
      {
        subsystem: 'Energy Storage & Protection',
        role: 'Li-ion Battery Pack & BMS',
        details: 'Regulated DC bus with cell protection, SOC sensing, and power distribution to traction and control loads.',
      },
      {
        subsystem: 'Intelligent Control & IoT',
        role: 'ESP8266 Rule-Based EMS + Relay Matrix',
        details: 'Evaluates SOC and speed to switch Electric/LPG/Petrol modes automatically and publishes live telemetry to Blynk.',
      },
      {
        subsystem: 'Traction Stage',
        role: 'EV Controller -> BLDC Motor',
        details: 'Delivers efficient electric propulsion with throttle response and validated energy-flow coordination.',
      },
    ],
    hasArchitectureDiagram: true,
  },
  {
    number: '02',
    id: 'tribtide-hybrid-vehicle',
    slug: 'tribtide-hybrid-vehicle',
    title: 'TRIBTIDE Hybrid Vehicle',
    subtitle: 'BLDC Hybrid Powertrain with Dual Solar & Alternator Energy Recovery',
    category: 'EV & Powertrain',
    tags: ['Hybrid EV', 'BLDC Propulsion', 'Alternator Regen', 'Solar PV', 'Power Distribution'],
    status: 'Prototype Validated',
    featured: false,
    image: '/images/projects/project-02-tribtide.jpg',
    imageAlt:
      'Dark engineering render of the TRIBTIDE Hybrid Vehicle powertrain assembly featuring BLDC motor, alternator regenerative coupling, and power busbars.',
    summary:
      'Hybrid electric vehicle powertrain concept combining BLDC electric propulsion, alternator-assisted regenerative charging, solar PV replenishment, and structured battery power distribution.',
    overview:
      'The TRIBTIDE Hybrid Vehicle explores a compact multi-input hybrid drivetrain engineered to maximize energy utilization across variable duty cycles. It couples BLDC traction with solar PV charging and an alternator-assisted regenerative charging mechanism managed through a unified power distribution and battery management layout.',
    workingPrinciple:
      'Energy from the solar PV array and alternator-assisted regenerative loop feeds into a protected power distribution architecture that replenishes the traction battery pack. The battery supplies regulated DC power to the BLDC traction controller, enabling prototype-level evaluation of charging rates, bus stability, and propulsion output.',
    components: [
      'BLDC Propulsion Motor & Traction Controller',
      'Alternator-Assisted Regenerative Charging Assembly',
      'Solar PV Panel & Charge Regulation Stage',
      'Battery Pack, BMS & Busbar Power Distribution Unit',
      'Protection Fuses, Isolation Switches & Measurement Shunts',
    ],
    contributions: [
      'Integrated the BLDC propulsion drive with dual solar PV and alternator-assisted charging pathways.',
      'Structured battery management and DC power distribution circuits for safe multi-source energy routing.',
      'Performed prototype-level testing and validation of charging response, load handling, and drivetrain stability.',
    ],
    technicalSpecs: [
      { label: 'Drivetrain', value: 'BLDC Electric Propulsion' },
      { label: 'Charging Sources', value: 'Alternator-Assisted Regen + Solar PV' },
      { label: 'Power Architecture', value: 'BMS & Managed DC Power Distribution' },
      { label: 'Validation Stage', value: 'Prototype-Level System Testing' },
    ],
  },
  {
    number: '03',
    id: 'ev-two-wheeler-restoration',
    slug: 'ev-two-wheeler-restoration',
    title: 'EV Two-Wheeler Restoration',
    subtitle: 'Full Electrical Retrofit, BLDC Hub Motor Diagnostics & Controller Calibration',
    category: 'EV & Powertrain',
    tags: ['Two-Wheeler EV', 'BLDC Hub Motor', 'Hall Sensors', 'Li-Ion Pack', 'Controller Calibration'],
    date: 'March 2024',
    status: 'Field Validated',
    featured: false,
    image: '/images/projects/project-03-ev-two-wheeler.jpg',
    imageAlt:
      'Dark-studio workshop view of an electric two-wheeler BLDC hub motor assembly, lithium-ion pack module, Hall sensor bench, and oscilloscope diagnostics.',
    summary:
      'End-to-end restoration and electric conversion of a two-wheeler covering BLDC hub motor assembly, Hall sensor verification, lithium-ion pack integration, and motor controller calibration.',
    overview:
      'Converted and restored a two-wheeler platform to a fully operational electric drivetrain. The project involved systematic electrical fault tracing, BLDC hub motor mechanical/electrical assembly, Hall-effect commutation sensor testing, lithium-ion battery integration, and controller tuning for smooth throttle delivery.',
    workingPrinciple:
      'A lithium-ion battery pack delivers DC traction power through an isolation breaker to the BLDC motor controller. Three Hall-effect rotor position sensors inside the hub motor feed commutation timing back to the controller, which modulates three-phase stator windings proportional to the Hall-effect throttle input.',
    components: [
      'BLDC Hub Motor with Integrated Hall-Effect Sensors',
      'Programmable EV Motor Controller & Throttle Assembly',
      'Lithium-Ion Battery Pack with BMS Protection',
      'DC-DC Auxiliary Converter, Main Contactor & Wiring Harness',
      'Digital Multimeter & Oscilloscope Diagnostic Setup',
    ],
    contributions: [
      'Executed component-level electric bike troubleshooting, fault isolation, and wiring harness restoration.',
      'Assembled the BLDC hub motor and verified Hall sensor switching waveforms and phase continuity.',
      'Integrated the lithium-ion battery pack and diagnosed/calibrated the motor controller for reliable road performance.',
    ],
    technicalSpecs: [
      { label: 'Vehicle Class', value: 'Electric Two-Wheeler (Retrofit & Restore)' },
      { label: 'Motor Topology', value: 'BLDC Hub Motor with 3x Hall Sensors' },
      { label: 'Energy Storage', value: 'Integrated Li-Ion Pack + BMS' },
      { label: 'Diagnostics', value: 'Hall Sensor Verification & Controller Calibration' },
    ],
  },
  {
    number: '04',
    id: 'electric-three-wheeler-cargo',
    slug: 'electric-three-wheeler-cargo-vehicle',
    title: 'Electric Three-Wheeler Cargo Vehicle',
    subtitle: 'Heavy-Duty Electric Loader Electrical Integration & Full-Vehicle Validation',
    category: 'EV & Powertrain',
    tags: ['Three-Wheeler EV', 'Cargo Loader', 'Wiring Harness', 'BLDC Drive', 'Vehicle Testing'],
    date: 'April 2025',
    status: 'Vehicle-Level Tested',
    featured: false,
    image: '/images/projects/project-04-ev-cargo.jpg',
    imageAlt:
      'Dark technical render of an electric three-wheeler cargo vehicle chassis showing battery pack, motor controller, throttle harness, and rear powertrain.',
    summary:
      'Complete electrical system integration and full vehicle-level performance validation of a heavy-duty BLDC-driven electric three-wheeler cargo loader.',
    overview:
      'Engineered the complete low- and high-current electrical architecture for a heavy-duty electric three-wheeler cargo loader. The scope spanned traction battery and motor cabling, controller and throttle integration, custom wiring harness routing, and loaded full-vehicle performance validation.',
    workingPrinciple:
      'High-current DC cables route traction power from the battery bank through safety fusing to a high-torque BLDC controller driving the rear axle motor. A dedicated auxiliary harness connects the throttle, forward/reverse selector, brake cut-off interlocks, and dashboard instrumentation for safe commercial operation.',
    components: [
      'Heavy-Duty BLDC Traction Motor & Rear Drivetrain',
      'High-Current EV Motor Controller & Throttle Assembly',
      'Traction Battery Bank, Main Fuse & Isolation Disconnect',
      'Complete Vehicle Wiring Harness & Safety Interlocks',
      'DC-DC Converter & Operator Control Instrumentation',
    ],
    contributions: [
      'Completed end-to-end electrical system integration connecting traction battery, motor phases, controller, and operator controls.',
      'Built and routed the full vehicle wiring harness with proper strain relief, protection, and interlock verification.',
      'Conducted full vehicle-level load, acceleration, and electrical reliability testing on the completed cargo loader.',
    ],
    technicalSpecs: [
      { label: 'Platform', value: 'Electric Three-Wheeler Cargo / Heavy-Duty Loader' },
      { label: 'Traction Drive', value: 'BLDC Motor & High-Torque EV Controller' },
      { label: 'Integration Scope', value: 'Battery, Motor, Throttle & Full Wiring Harness' },
      { label: 'Verification', value: 'Full Vehicle-Level Performance Testing' },
    ],
  },
  {
    number: '05',
    id: 'smart-bms-monitoring-concept',
    slug: 'smart-bms-monitoring-concept',
    title: 'Smart BMS Monitoring Concept',
    subtitle: 'SOC/SOH Telemetry, Multi-Protocol UART/BLE/Wi-Fi Diagnostics & Cycle Logging',
    category: 'Battery & BMS',
    tags: ['Smart BMS', 'SOC & SOH', 'UART / BLE / Wi-Fi', 'Data Logging', 'Cycle-Life'],
    status: 'Architecture & Telemetry Concept',
    featured: false,
    image: '/images/projects/project-05-smart-bms.jpg',
    imageAlt:
      'Macro dark-studio photograph of a matte-black Smart BMS PCB mounted on cylindrical lithium-ion cells with glowing cyan status LEDs and wireless module.',
    summary:
      'Connected battery diagnostics concept for real-time SOC and SOH monitoring, multi-interface UART / Bluetooth / Wi-Fi BMS communication, and long-term cycle-life data logging.',
    overview:
      'Designed as an intelligent diagnostics layer for lithium-ion EV and stationary battery packs, the Smart BMS Monitoring Concept extracts cell-level voltages, pack current, temperature, State of Charge (SOC), and State of Health (SOH) over wired UART and wireless Bluetooth/Wi-Fi links for structured health analytics.',
    workingPrinciple:
      'The BMS front-end samples individual cell group voltages, shunt current, and NTC thermistors while managing passive/active balancing and protection FETs. Telemetry frames are exposed over a UART bus to an embedded wireless bridge (BLE/Wi-Fi), which logs charge/discharge cycles and flags cell imbalance, thermal drift, or capacity fade.',
    components: [
      'Battery Management System (BMS) Analog Front-End & Balancing Stage',
      'Current Sense Shunt & Multi-Point NTC Temperature Sensors',
      'UART-to-Bluetooth / Wi-Fi Embedded Telemetry Bridge (ESP32)',
      'SOC / SOH Estimation & Cycle-Life Data Logger',
      'Fault Alerting & Cell-Balance Visualization Interface',
    ],
    contributions: [
      'Defined the telemetry architecture for real-time Battery SOC, SOH, cell voltage spread, and thermal visibility.',
      'Mapped UART, Bluetooth, and Wi-Fi communication workflows between the BMS, controller, and diagnostic client.',
      'Structured battery health data logging parameters to track degradation trends and cycle-life metrics.',
    ],
    technicalSpecs: [
      { label: 'Core Metrics', value: 'Battery SOC, SOH, Cell Voltages & Thermal Profile' },
      { label: 'Interfaces', value: 'UART • Bluetooth (BLE) • Wi-Fi' },
      { label: 'Analytics', value: 'Health Data Logging & Cycle-Life Tracking' },
      { label: 'Target Use', value: 'EV Traction Packs & Stationary BESS' },
    ],
  },
  {
    number: '06',
    id: 'smart-home-automation',
    slug: 'smart-home-automation',
    title: 'Smart Home Automation',
    subtitle: 'IoT Appliance Control & Sensor Telemetry with ESP8266/ESP32 & Raspberry Pi',
    category: 'Embedded & IoT',
    tags: ['IoT', 'ESP8266 / ESP32', 'Raspberry Pi', 'Relay Control', 'Python', 'Sensors'],
    date: 'March 2023',
    status: 'Completed & Demonstrated',
    featured: false,
    image: '/images/projects/project-06-smart-home.jpg',
    imageAlt:
      'Dark-studio embedded hardware bench featuring an ESP32 and Raspberry Pi IoT controller PCB, relay module array, and environmental sensors.',
    summary:
      'Wireless IoT home automation platform combining ESP8266/ESP32 microcontrollers and Raspberry Pi with multi-channel relay switching, sensor integration, and mobile monitoring.',
    overview:
      'Developed an embedded IoT automation system capable of controlling electrical loads and monitoring ambient conditions remotely. Combining Raspberry Pi (Python) with ESP8266/ESP32 Wi-Fi nodes and optically isolated relay banks, the architecture enables responsive mobile control and automated sensor-triggered routines.',
    workingPrinciple:
      'Environmental and state sensors feed real-time inputs to the embedded controller (Raspberry Pi / ESP32). Control logic evaluates user commands received over Wi-Fi from a mobile dashboard alongside local sensor thresholds, actuating isolated relay channels to safely switch AC/DC appliances while reporting live status back to the mobile client.',
    components: [
      'Raspberry Pi 3 & ESP8266 / ESP32 Wi-Fi Nodes',
      'Opto-Isolated Multi-Channel Relay Module',
      'Environmental & Status Sensor Array',
      'Python / Embedded C Control Firmware',
      'Wireless Mobile Monitoring & Switching Interface',
    ],
    contributions: [
      'Built the hardware interface connecting Raspberry Pi / ESP nodes to relay drivers and environmental sensors.',
      'Authored Python and embedded firmware for wireless telemetry, state synchronization, and reliable relay actuation.',
      'Validated end-to-end mobile monitoring and automated load switching under real-time network conditions.',
    ],
    technicalSpecs: [
      { label: 'Controllers', value: 'Raspberry Pi 3 + ESP8266 / ESP32' },
      { label: 'Actuation', value: 'Multi-Channel Isolated Relay Control' },
      { label: 'Software Stack', value: 'Python & Embedded C Firmware' },
      { label: 'Connectivity', value: 'Wi-Fi Wireless Mobile Monitoring' },
    ],
  },
  {
    number: '07',
    id: 'solar-pv-bess-engineering',
    slug: 'solar-pv-and-bess-engineering',
    title: 'Solar PV and BESS Engineering',
    subtitle: 'Grid-Tied PV Commissioning, Inverter Validation & BESS Remote Telemetry',
    category: 'Renewable Energy',
    tags: ['Solar PV', 'BESS', 'Inverter Inspection', 'Online Monitoring', 'Commissioning'],
    date: 'April – July 2025',
    status: 'Field Commissioned',
    featured: false,
    image: '/images/projects/project-07-solar-bess.jpg',
    imageAlt:
      'Architectural dark twilight view of a commercial Solar PV array paired with modular Battery Energy Storage System cabinets and power inverters.',
    summary:
      'Field engineering execution across residential and commercial Solar PV installations, inverter compliance inspection, online remote monitoring setup, and BESS performance verification.',
    overview:
      'Encompasses hands-on site commissioning and validation of residential and commercial Solar PV plants alongside Battery Energy Storage Systems (BESS). Delivered structured inverter safety inspections, online monitoring platform calibration, charge/discharge efficiency documentation, and cross-team commissioning records.',
    workingPrinciple:
      'Photovoltaic strings feed DC power into grid-tied/hybrid inverters paired with modular BESS racks. During commissioning, string voltages, earthing, inverter protections, and safety compliance are verified; data loggers are calibrated to stream live generation, SOC, power/energy flow, and fault alarms to cloud monitoring portals.',
    components: [
      'Residential & Commercial Solar PV String Arrays',
      'Grid-Tied / Hybrid Solar Inverters & AC/DC Protection Gear',
      'Modular Battery Energy Storage System (BESS) Units',
      'Online Data Loggers & Remote Monitoring Platforms',
      'Performance Verification & Commissioning Test Protocols',
    ],
    contributions: [
      'Executed Solar PV installation, commissioning, inverter testing, and electrical safety compliance inspections.',
      'Configured and calibrated online monitoring platforms to validate live plant output and resolve operational anomalies.',
      'Documented BESS performance verification covering charge/discharge cycles, SOC accuracy, efficiency checks, and alarm testing.',
    ],
    technicalSpecs: [
      { label: 'Energy Scope', value: 'Residential & Commercial Solar PV + BESS' },
      { label: 'Commissioning', value: 'Inverter Inspection & Safety Compliance' },
      { label: 'Telemetry', value: 'Online Calibration & Remote Monitoring Setup' },
      { label: 'Verification', value: 'BESS Charge/Discharge, SOC & Alarm Documentation' },
    ],
  },
];
