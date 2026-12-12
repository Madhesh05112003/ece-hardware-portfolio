import type { Project, ProjectCategory } from '@/types/portfolio';

/**
 * Filter tabs shown in the Projects section.
 */
export const projectCategories: ProjectCategory[] = [
  'All',
  'EV & Powertrain',
  'Embedded & IoT',
  'UAV & Drones',
  'Battery & BMS',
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
    subtitle: 'Flagship Multi-Source Hybrid EV with Automatic Speed-Based EMS, Triple Charging & IoT Telemetry',
    category: 'EV & Powertrain',
    categories: ['EV & Powertrain', 'Renewable Energy', 'Embedded & IoT'],
    tags: ['Tri-Brid EV', '1 kW BLDC', '48V 30Ah Li-Ion', '75W Solar MPPT', 'Light-Coil Regen', 'ESP8266 + Blynk'],
    date: 'March 2025',
    status: 'First Prize • Road Validated Prototype',
    featured: true,
    badgeLabel: 'Flagship Award-Winning Build',
    image: '/images/tribrid/completed-vehicle-campus.jpg',
    imageAlt:
      'Completed Self-Recharging Solar Tri-Brid Vehicle prototype parked on campus showing hand-laid panels, solar roof, and TRIB front badge.',
    liveUrl: 'https://madhesh05112003.github.io/tribrid-protfolio/',
    videoUrl: '/videos/tribrid-demo.mp4',
    videoCaption: 'Live campus road test and propulsion showcase of the Self-Recharging Solar Tri-Brid Vehicle.',
    galleryPhotos: [
      {
        src: '/images/tribrid/completed-vehicle-campus.jpg',
        caption: 'Completed Self-Recharging Solar Tri-Brid Vehicle on campus ahead of road validation runs.',
        stage: 'Completed Prototype',
      },
      {
        src: '/images/tribrid/chassis-fabrication.jpg',
        caption: 'Tubular steel space-frame chassis fabrication with suspension, steering column, and floor pan alignment.',
        stage: 'Chassis Fabrication',
      },
      {
        src: '/images/tribrid/powertrain-lpg-assembly.jpg',
        caption: 'Rear cradle integration showing petrol engine, light-coil self-recharge coupling, LPG plumbing, and energy bus wiring.',
        stage: 'Powertrain & LPG Integration',
      },
      {
        src: '/images/tribrid/first-prize-trophy-team.jpg',
        caption: 'First Prize award ceremony celebrating the Self-Recharging Solar Tri-Brid Vehicle at the Engineering Technical Event.',
        stage: 'First Prize Recognition',
      },
      {
        src: '/images/tribrid/team-faculty-showcase.jpg',
        caption: 'Project team and faculty guide Dr. Balamurugan S presenting the running vehicle at Dhanalakshmi College of Engineering.',
        stage: 'Campus Showcase & Team',
      },
    ],
    summary:
      'First-Prize road-validated tri-fuel hybrid electric vehicle combining a 1 kW BLDC drive (0–20 km/h), LPG circuit (20–50 km/h), and petrol engine (50+ km/h) with triple battery charging (75 W Solar MPPT, engine light-coil self-recharge, and 48 V AC mains) managed by an ESP8266 + Blynk IoT controller.',
    overview:
      'Built from a custom tubular steel space frame at the Department of ECE, Dhanalakshmi College of Engineering (2025), the Self-Recharging Solar Tri-Brid Vehicle solves both EV range anxiety and charging infrastructure dependence. Four energy paths converge on a 48 V 30 Ah lithium-ion traction pack and 12 V 65/85 Ah auxiliary battery protected by a BMS, while an ESP8266 controller monitors vehicle speed and battery state to switch automatically between Electric, LPG, and Petrol propulsion with zero driver intervention.',
    workingPrinciple:
      'Rule-based EMS logic on the ESP8266 switches drivetrains via a 4-channel relay bank according to vehicle speed and battery SOC: 0–20 km/h runs 100% Electric on the 1 kW BLDC motor (0 g tailpipe CO₂ urban crawl); 20–50 km/h engages the LPG regulator, solenoid valve, and carburettor for economical mid-speed cruising; above 50 km/h (or steep grade) shifts to Petrol for high torque. Simultaneously, three independent charging paths replenish the pack — a roof-mounted 75 W 12 V solar array via a 12 V/24 V 20 A MPPT controller, an engine light-coil self-recharge dynamo loop whenever Petrol or LPG runs, and a 500 W inverter + 48 V 5 A lithium charger path — while live voltage, current, SOC, GPS route, and overheat/over-current cut-offs stream to the Blynk cloud dashboard.',
    components: [
      '48 V 30 Ah Lithium-Ion Traction Pack + 12 V 65/85 Ah Lead-Acid Auxiliary & BMS',
      '1 kW BLDC Traction Motor & EV Motor Controller (0–20 km/h Electric Band)',
      'Petrol Engine with Light-Coil Self-Recharge Dynamo (50+ km/h & Grade Fallback)',
      'LPG Regulator, Solenoid Valve & Carburettor Conversion Circuit (20–50 km/h Band)',
      '75 W 12 V Rooftop Solar Panel + 12 V/24 V 20 A MPPT Charge Controller',
      '500 W Inverter (12 V DC -> 220 V AC) + 48 V 5 A Lithium Battery Charger',
      'ESP8266 Wi-Fi MCU, 4-Channel Relay Bank, GPS Module, Thermostat Cut-Off & Blynk IoT Dashboard',
    ],
    contributions: [
      'Engineered and wired the complete multi-source electrical architecture linking the 48 V 30 Ah Li-ion pack, 12 V auxiliary battery, 500 W inverter, 20 A MPPT controller, BMS, and 4-channel relay energy bus.',
      'Developed and bench-tested the ESP8266 rule-based Energy Management System (EMS) for seamless live speed/SOC switching across Electric (0–20 km/h), LPG (20–50 km/h), and Petrol (50+ km/h) modes.',
      'Integrated Blynk IoT live telemetry (pack voltage, current, SOC, solar watts, GPS tracking, thermal/over-current fault cut-off, and OTA firmware updates).',
      'Executed full campus road validation covering acceleration/braking, stall-free moving mode transitions, grade climbing, solar harvest verification, and light-coil self-recharge confirmation — earning First Prize.',
    ],
    technicalSpecs: [
      { label: 'Traction & Aux Storage', value: '48 V 30 Ah Li-Ion (BMS) + 12 V 65/85 Ah Lead-Acid' },
      { label: 'Electric Propulsion', value: '1 kW BLDC Motor + Controller (0–20 km/h)' },
      { label: 'Hybrid Speed Bands', value: 'Electric 0–20 • LPG 20–50 • Petrol 50+ km/h' },
      { label: 'Triple Charging Paths', value: '75 W Solar (20 A MPPT) • Light-Coil Regen • 48 V 5 A AC' },
      { label: 'Power Conversion', value: '500 W Inverter (12 V DC -> 220 V AC) + 4-Ch Relay Bank' },
      { label: 'Control & Telemetry', value: 'ESP8266 + GPS + Blynk IoT (Thermal/Over-Current Cut-Off)' },
    ],
    architectureSpecs: [
      {
        subsystem: 'Triple Charging Inputs',
        role: 'Solar PV + Engine Light-Coil + AC Mains',
        details: '75 W 12 V solar panel via 20 A MPPT controller, light-coil self-recharge loop during engine operation, and 500 W inverter + 48 V 5 A lithium charger.',
      },
      {
        subsystem: 'Energy Storage & BMS',
        role: '48 V 30 Ah Li-Ion + 12 V Aux Rail',
        details: 'BMS-protected traction pack and 12 V 65/85 Ah auxiliary battery powering drivetrain, solenoid valves, fuel pump, and telemetry electronics without brownouts.',
      },
      {
        subsystem: 'ESP8266 IoT EMS Brain',
        role: 'Automatic Mode Switching & Fault Cut-Off',
        details: 'Monitors speed and battery state, drives the 4-channel relay bank for Electric/LPG/Petrol transitions, and streams voltage, current, SOC, and GPS tracks to Blynk.',
      },
      {
        subsystem: 'Tri-Fuel Propulsion',
        role: '1 kW BLDC • LPG • Petrol Engine',
        details: 'Zero-emission electric urban crawl (0–20 km/h), economical LPG suburban cruise (20–50 km/h), and petrol torque fallback (50+ km/h & steep inclines).',
      },
    ],
    technicalDocsSummary: [
      {
        title: 'Automatic Speed-Based Mode Switching',
        detail: 'Electric 0–20 km/h (0 g CO₂ city crawl) -> LPG 20–50 km/h (solenoid valve + regulator) -> Petrol 50+ km/h (high torque & grade climbing), verified stall-free while moving.',
      },
      {
        title: 'Self-Recharging Triple Input Loop',
        detail: '75 W roof solar panel + 20 A MPPT controller, engine light-coil self-recharge loop recovering energy during LPG/petrol operation, plus 500 W inverter and 48 V 5 A charger.',
      },
      {
        title: 'Campus Road Test Validation (8/8 Passed)',
        detail: 'Verified acceleration & braking across all 3 modes, live mode transitions, incline torque, solar yield vs spec, light-coil charging into pack, live Blynk GPS track, thermal monitoring, and brownout-free auxiliary stability.',
      },
      {
        title: 'Engineering Documentation & Team',
        detail: '85-page project report & research paper authored by Madheshwaran A.K., Chandrasekhar M, and Jana Pradap S under Dr. Balamurugan S (M.E., Ph.D.), Dept. of ECE, Dhanalakshmi College of Engineering.',
      },
    ],
    hasArchitectureDiagram: true,
  },
  {
    number: '08',
    id: 'resq-net-aegismesh',
    slug: 'resq-net',
    title: 'ResQ-Net (AegisMesh)',
    subtitle: 'Smart Disaster Communication & Emergency Response System',
    category: 'Embedded & IoT',
    categories: ['Embedded & IoT'],
    tags: ['ESP32-P4', 'Embedded C/C++', 'ESP-IDF', 'FreeRTOS', 'LoRa', 'GPS', 'IoT'],
    date: '2025 – Present',
    status: 'Board-Level Prototyping & Firmware Validation',
    featured: true,
    badgeLabel: 'Flagship Embedded Systems Platform',
    image: '',
    imageAlt: 'ResQ-Net (AegisMesh) ESP32-P4 offline disaster communication and LoRa mesh hardware demo',
    detailRoute: '#/projects/resq-net',
    ctaLabel: 'Explore Project',
    videoUrl: '/videos/resq-net-demo.mp4',
    videoCaption: 'Live hardware and capacitive touchscreen UI demonstration of ResQ-Net (AegisMesh) on ESP32-P4.',
    summary:
      'An advanced offline emergency communication and disaster response platform integrating LoRa mesh networking, GPS tracking, voice communication, SOS alerts, and tactical mapping.',
    overview:
      'ResQ-Net (AegisMesh) is an infrastructure-independent disaster communication terminal engineered around the dual-core RISC-V ESP32-P4 running ESP-IDF and FreeRTOS. It combines long-range Ebyte LoRa mesh messaging, FM RDS emergency broadcasting, GPS team tracking with offline MicroSD map tiles, Codec2 compressed Push-to-Talk voice, and BME680/INA219 environmental & power telemetry on a 3.5-inch 480×320 capacitive TFT touchscreen.',
    workingPrinciple:
      'Dual-core FreeRTOS task partitioning isolates real-time wireless/sensor workloads on Core 0 (LoRa mesh transceiver, GPS UART parser, FM RDS transmitter, BME680/INA219/MCP23017 I2C polling, priority message queue) from responsive HMI and audio processing on Core 1 (non-blocking 480×320 TFT partial rendering, PSRAM map tile caching, MicroSD storage, and Codec2 PTT voice audio).',
    components: [
      'ESP32-P4 Dual-Core RISC-V MCU (32 MB Flash, 32 MB PSRAM)',
      'Waveshare 3.5" 480×320 Capacitive TFT Touchscreen',
      'Ebyte LoRa Mesh Module + FM RDS Emergency Broadcast Transmitter',
      'GPS Receiver Module (Live Team Tracking & Breadcrumb Trails)',
      'Audio Subsystem with Codec2 Voice Compression & Push-to-Talk (PTT)',
      'BME680 Environmental Sensor, INA219 Power Monitor & MCP23017 GPIO Expander',
      'MicroSD Storage for Offline Map Tiles & Voice Note Archiving',
    ],
    contributions: [
      'Architected dual-core ESP-IDF + FreeRTOS firmware separating Core 0 communications/telemetry from Core 1 non-blocking touchscreen UI and Codec2 voice pipelines.',
      'Implemented PSRAM-backed offline map caching, partial-area display rendering, and priority-based SOS message scheduling.',
      'Integrated I2C sensor telemetry (BME680, INA219, MCP23017), GPS team tracking, and MicroSD storage at the board-level prototyping stage.',
    ],
    technicalSpecs: [
      { label: 'Main Controller', value: 'ESP32-P4 Dual-Core RISC-V (32 MB Flash / 32 MB PSRAM)' },
      { label: 'Firmware Stack', value: 'Embedded C/C++ • ESP-IDF • FreeRTOS Dual-Core' },
      { label: 'Display HMI', value: 'Waveshare 3.5" 480×320 Capacitive TFT (Partial Render)' },
      { label: 'Offline Comms', value: 'Ebyte LoRa Mesh + FM RDS Emergency Transmitter' },
      { label: 'Navigation & Voice', value: 'GPS Team Tracking + Offline Maps + Codec2 PTT Audio' },
      { label: 'Sensors & Storage', value: 'BME680 • INA219 • MCP23017 • MicroSD Tiles/Voice' },
    ],
  },
  {
    number: '09',
    id: 'uav-drone-aerial-survey',
    slug: 'uav-drone',
    title: 'UAV Drone – Aerial Site Survey & Monitoring',
    subtitle: 'Custom F450 Quadcopter for Aerial Survey & Infrastructure Monitoring',
    category: 'UAV & Drones',
    categories: ['UAV & Drones', 'Embedded & IoT'],
    tags: ['UAV Development', 'Drone Technology', 'BLDC Motors', 'Embedded Systems', 'Aerial Survey', 'Site Monitoring'],
    date: '2025',
    status: 'Hover Flight Demonstrated • Custom F450 Build',
    featured: false,
    badgeLabel: 'Custom F450 UAV Build',
    image: '/images/uav/f450-hover-flight-demo.jpg',
    imageAlt:
      'Madheshwaran A.K. piloting the custom-built F450 quadcopter UAV in stable manual hover flight using a FlySky FS-CT6B RC transmitter.',
    detailRoute: '#/projects/uav-drone',
    ctaLabel: 'View Project',
    galleryPhotos: [
      {
        src: '/images/uav/f450-hover-flight-demo.jpg',
        caption: 'Live manual hover flight test piloted with the FlySky FS-CT6B 2.4 GHz RC transmitter.',
        stage: 'Hover Flight Validation',
      },
      {
        src: '/images/uav/f450-top-assembly.jpg',
        caption: 'Top-down F450 quadcopter assembly showing 4× 1000KV BLDC motors, 30A ESCs, KK2.1.5 controller, and CW/CCW props.',
        stage: 'Airframe & Avionics Assembly',
      },
    ],
    summary:
      'Custom-built F450 quadcopter with BLDC propulsion, ESC motor control, KK2.1.5 flight stabilization, and FlySky remote control for aerial survey and monitoring applications.',
    overview:
      'Assembled and flight-stabilized a custom F450 X-frame quadcopter built from discrete propulsion, power distribution, and flight control hardware. Powered by a 2200 mAh LiPo pack driving four 30A ESCs and 1000KV brushless DC motors under KK2.1.5 stabilization and FlySky FS-CT6B 2.4 GHz 6-channel radio control, the platform validates stable manual hover as a foundation for future modular site-survey payloads.',
    workingPrinciple:
      'A 2200 mAh LiPo battery feeds regulated DC power through an XT60 harness to four 30A Electronic Speed Controllers (ESCs) driving four 1000KV BLDC motors fitted with counter-rotating CW/CCW propellers. Operator stick commands from the FlySky FS-CT6B 2.4 GHz transmitter are decoded by the 6-channel receiver and fused with onboard gyro/accelerometer feedback inside the KK2.1.5 flight controller to compute balanced PWM throttle signals for each ESC.',
    components: [
      'F450 Quadcopter X-Frame (450 mm Rigid Airframe)',
      '4× 1000KV Brushless DC (BLDC) Motors',
      '4× 30A Electronic Speed Controllers (ESCs)',
      '4× Matched Propellers (2× CW + 2× CCW)',
      'KK2.1.5 LCD Multi-Rotor Flight Controller',
      'FlySky FS-CT6B 2.4 GHz 6-Channel RC Transmitter & 6-Ch Receiver',
      '2200 mAh LiPo Battery Pack & XT60 Power Distribution Wiring',
    ],
    contributions: [
      'Selected matched propulsion and power components (F450 frame, 4× 1000KV BLDC, 4× 30A ESC, 2200 mAh LiPo) and assembled the complete airframe and XT60 power harness.',
      'Calibrated ESC throttle endpoints, motor spin directions (2 CW / 2 CCW), receiver channel mapping, and KK2.1.5 PI stabilization gains.',
      'Conducted pre-flight bench checks and demonstrated stable manual hover flight under FlySky FS-CT6B control.',
    ],
    technicalSpecs: [
      { label: 'Airframe', value: 'F450 X-Configuration Quadcopter Frame' },
      { label: 'Propulsion', value: '4× 1000KV BLDC Motors + 4× 30A ESCs (2 CW / 2 CCW)' },
      { label: 'Flight Controller', value: 'KK2.1.5 Multi-Rotor Stabilization Board' },
      { label: 'Radio Link', value: 'FlySky FS-CT6B 2.4 GHz 6-Ch TX + 6-Ch RX' },
      { label: 'Power System', value: '2200 mAh LiPo Battery + XT60 Distribution' },
      { label: 'Demonstrated Status', value: 'Manual Hover Flight Stabilized & Validated' },
    ],
  },
  {
    number: '02',
    id: 'tribtide-hybrid-vehicle',
    slug: 'tribtide-hybrid-vehicle',
    title: 'TRIBTIDE Hybrid Vehicle',
    subtitle: 'BLDC Hybrid Powertrain with Dual Solar & Alternator Energy Recovery',
    category: 'EV & Powertrain',
    categories: ['EV & Powertrain', 'Renewable Energy'],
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
    categories: ['EV & Powertrain'],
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
    categories: ['EV & Powertrain'],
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
    categories: ['Battery & BMS'],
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
    categories: ['Embedded & IoT'],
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
    categories: ['Renewable Energy'],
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
