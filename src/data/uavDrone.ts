import type { UavDroneProjectData } from '@/types/portfolio';

/**
 * Dedicated engineering specification & showcase dataset for the Custom F450 UAV Drone.
 * Powers the dedicated `#/projects/uav-drone` engineering detail page.
 *
 * STRICT HONESTY STANDARD:
 * Reflects ONLY verified BOM hardware (F450, 4x 1000KV BLDC, 4x 30A ESC, 4x CW/CCW props,
 * KK2.1.5 flight controller, FlySky FS-CT6B TX/RX, 2200mAh LiPo, XT60 harness) and
 * demonstrated manual hover flight. Does NOT claim GPS, obstacle avoidance, FPV video,
 * or autonomous flight as currently installed.
 */
export const uavDroneData: UavDroneProjectData = {
  id: 'uav-drone-aerial-survey',
  title: 'UAV Drone – Aerial Site Survey & Monitoring',
  subtitle: 'Custom F450 Quadcopter for Aerial Survey & Infrastructure Monitoring',
  badge: 'Custom F450 Multi-Rotor Hardware Build',
  statusBanner: 'Airframe Assembled • KK2.1.5 Calibrated • Manual Hover Flight Validated',
  tags: ['UAV Development', 'Drone Technology', 'BLDC Motors', 'Embedded Systems', 'Aerial Survey', 'Site Monitoring'],
  heroImage: '/images/uav/f450-hover-flight-demo.jpg',
  heroImageAlt:
    'Madheshwaran A.K. piloting the custom F450 quadcopter UAV in stable manual hover flight using the FlySky FS-CT6B 2.4 GHz RC transmitter.',
  summary:
    'Custom-built F450 quadcopter with BLDC propulsion, ESC motor control, KK2.1.5 flight stabilization, and FlySky remote control for aerial survey and monitoring applications.',
  overview: [
    'This custom-built F450 quadcopter was engineered from individual propulsion, power distribution, and flight stabilization components to gain hands-on mastery over multi-rotor aerodynamics, high-current BLDC motor control, and PID/PI attitude stabilization.',
    'Built around a rigid 450 mm X-configuration airframe with four 1000KV brushless motors, four 30A Electronic Speed Controllers, a KK2.1.5 LCD flight controller, and a FlySky FS-CT6B 2.4 GHz 6-channel radio link, the platform has completed bench calibration and demonstrated stable manual hover flight as a modular foundation for future site-survey and monitoring payloads.',
  ],
  objectives: [
    'Design, wire, and assemble a balanced F450 X-configuration quadcopter airframe with clean high-current power distribution.',
    'Match 1000KV BLDC motors, 30A ESCs, counter-rotating CW/CCW propellers, and a 2200 mAh LiPo battery for reliable lift-to-weight hover margin.',
    'Configure and tune the KK2.1.5 flight controller (motor layout, receiver channel mapping, ESC throttle calibration, and PI stabilization gains).',
    'Validate safe arming, responsive 2.4 GHz manual radio control via FlySky FS-CT6B, and stable outdoor/indoor hover flight.',
    'Establish a dependable, maintainable multi-rotor base platform capable of carrying future lightweight inspection or survey payloads.',
  ],
  bomTable: [
    {
      itemNumber: '01',
      component: 'F450 Quadcopter Frame',
      specification: '450 mm X-Configuration Nylon-Fiberglass Arms + Integrated PDB Center Plates',
      quantity: '1 Unit',
      role: 'Primary structural airframe, motor mounting geometry, and central power distribution chassis',
    },
    {
      itemNumber: '02',
      component: 'Brushless DC (BLDC) Motors',
      specification: '1000KV Outrunner Brushless Motors (3-Phase)',
      quantity: '4 Units',
      role: 'Generate vertical lift and differential pitch, roll, and yaw thrust across all four arms',
    },
    {
      itemNumber: '03',
      component: 'Electronic Speed Controllers (ESCs)',
      specification: '30A Brushless ESCs with BEC Output & PWM Throttle Input',
      quantity: '4 Units',
      role: 'Convert DC battery power into 3-phase variable-frequency motor drive per KK2.1.5 PWM commands',
    },
    {
      itemNumber: '04',
      component: 'Matched Propellers',
      specification: 'Balanced Multi-Rotor Propellers (2× Clockwise + 2× Counter-Clockwise)',
      quantity: '4 Units (2 CW, 2 CCW)',
      role: 'Produce balanced thrust while cancelling net reaction torque across diagonal motor pairs',
    },
    {
      itemNumber: '05',
      component: 'Flight Controller',
      specification: 'KK2.1.5 Multi-Rotor LCD Flight Control Board (Onboard Gyro & Accelerometer)',
      quantity: '1 Unit',
      role: 'Mixes 4-channel pilot commands with onboard IMU feedback for real-time attitude stabilization',
    },
    {
      itemNumber: '06',
      component: 'RC Transmitter',
      specification: 'FlySky FS-CT6B 2.4 GHz 6-Channel Proportional Radio Transmitter',
      quantity: '1 Unit',
      role: 'Provides direct manual pilot control over throttle, yaw, pitch, roll, and auxiliary switches',
    },
    {
      itemNumber: '07',
      component: 'RC Receiver',
      specification: 'FlySky 2.4 GHz 6-Channel RF Receiver Module',
      quantity: '1 Unit',
      role: 'Receives 2.4 GHz control signals and feeds channel PWM inputs into the KK2.1.5 board',
    },
    {
      itemNumber: '08',
      component: 'Battery Pack',
      specification: '2200 mAh Lithium Polymer (LiPo) High-Discharge Pack',
      quantity: '1 Unit',
      role: 'Delivers high-current DC traction energy to all four ESCs and flight electronics',
    },
    {
      itemNumber: '09',
      component: 'Power Connectors & Harness',
      specification: 'XT60 High-Current Connector, Silicone Power Leads & Vibration Mounts',
      quantity: '1 Set',
      role: 'Provides low-resistance, reverse-polarity-protected power routing from battery to ESC bus',
    },
  ],
  technicalFeatures: [
    {
      id: 'uav-feat-01',
      number: '01',
      title: 'Balanced 450 mm X-Configuration Airframe',
      description: 'Rigid F450 frame layout provides generous center-plate mounting room, clean center-of-gravity alignment, and straightforward field repairability.',
    },
    {
      id: 'uav-feat-02',
      number: '02',
      title: 'Quad 1000KV BLDC Thrust System',
      description: 'Four matched 1000KV brushless outrunners deliver smooth torque response and ample lift reserve for stable hover control.',
    },
    {
      id: 'uav-feat-03',
      number: '03',
      title: '30A ESC Motor Speed Regulation',
      description: 'Four calibrated 30A ESCs provide headroom over steady hover current with synchronized throttle endpoints across all arms.',
    },
    {
      id: 'uav-feat-04',
      number: '04',
      title: 'Counter-Rotating CW/CCW Torque Balance',
      description: 'Paired 2× CW and 2× CCW propellers neutralize rotational torque and enable crisp differential yaw authority.',
    },
    {
      id: 'uav-feat-05',
      number: '05',
      title: 'KK2.1.5 Onboard Attitude Stabilization',
      description: 'Integrated gyro and accelerometer sensors with onboard LCD tuning allow direct field adjustment of PI gains and self-leveling without a laptop.',
    },
    {
      id: 'uav-feat-06',
      number: '06',
      title: '2.4 GHz 6-Channel Proportional Radio Link',
      description: 'FlySky FS-CT6B transmitter and paired 6-channel receiver deliver reliable line-of-sight manual flight control.',
    },
    {
      id: 'uav-feat-07',
      number: '07',
      title: 'High-Current XT60 Power Distribution',
      description: 'Soldered central power distribution with XT60 disconnect handles peak takeoff current cleanly with minimal voltage sag.',
    },
    {
      id: 'uav-feat-08',
      number: '08',
      title: 'Modular Payload-Ready Platform',
      description: 'Open top/bottom deck geometry supports future expansion with lightweight cameras, telemetry radios, or upgraded flight controllers.',
    },
  ],
  workingPrinciple: [
    {
      step: '01',
      title: 'High-Current Power Distribution',
      description: 'The 2200 mAh LiPo pack connects via an XT60 plug into the central power distribution board, supplying parallel DC power to all four 30A ESCs while an ESC BEC provides regulated 5 V to the KK2.1.5 and receiver.',
    },
    {
      step: '02',
      title: '2.4 GHz Pilot Command Acquisition',
      description: 'Stick inputs (Throttle, Aileron/Roll, Elevator/Pitch, Rudder/Yaw) from the FlySky FS-CT6B transmitter are sent over 2.4 GHz RF to the onboard 6-channel receiver.',
    },
    {
      step: '03',
      title: 'IMU Sensing & KK2.1.5 Mixing',
      description: 'The KK2.1.5 flight controller compares desired pilot stick rates against real-time onboard gyroscope and accelerometer measurements, applying PI stabilization control.',
    },
    {
      step: '04',
      title: 'Differential ESC PWM Modulation',
      description: 'Four independent PWM throttle signals drive the 30A ESCs, adjusting individual 1000KV BLDC motor RPMs hundreds of times per second to hold level hover or execute maneuvers.',
    },
    {
      step: '05',
      title: 'Counter-Rotating Aerodynamic Thrust',
      description: 'Diagonal CW and CCW propeller pairs generate balanced vertical thrust; varying diagonal RPM pairs produces controlled yaw while fore/aft or left/right thrust deltas produce pitch and roll.',
    },
  ],
  developmentNotes: [
    {
      title: 'Power Bus & Polarity Verification',
      detail: 'Soldered all four 30A ESC power leads and the XT60 battery lead onto the F450 center distribution plate, followed by continuity and short-circuit verification before first battery energization.',
    },
    {
      title: 'ESC Endpoint Calibration & Motor Direction Check',
      detail: 'Performed prop-off synchronized throttle-range calibration across all four 30A ESCs via the KK2.1.5 board and swapped two motor phase wires wherever needed to verify exact X-quad CW/CCW rotation.',
    },
    {
      title: 'Receiver Mapping & PI Gain Tuning',
      detail: 'Verified FlySky FS-CT6B channel centering, stick directions, and arming/disarming safety sequence on the KK2.1.5 LCD screen, then iteratively tuned self-level and roll/pitch PI gains for stable hover.',
    },
    {
      title: 'Center-of-Gravity & Vibration Discipline',
      detail: 'Mounted the 2200 mAh LiPo pack along the geometric center axis and secured ESCs cleanly along the arms with zip ties to minimize airframe oscillation during hover tests.',
    },
  ],
  demonstratedCapabilities: [
    'Complete mechanical and electrical assembly of the custom F450 quadcopter airframe and XT60 power bus.',
    'Verified 4-motor ESC calibration, CW/CCW spin verification, and KK2.1.5 receiver/sensor checks.',
    'Demonstrated stable line-of-sight manual hover flight piloted via the FlySky FS-CT6B 2.4 GHz transmitter.',
  ],
  intendedApplications: [
    {
      id: 'app-01',
      title: 'Solar PV Plant Visual Inspection',
      description: 'Quick overhead visual checks of rooftop and ground-mounted solar arrays for panel misalignment or shading.',
      readinessNote: 'Intended target use — requires adding a lightweight camera/gimbal payload in a future upgrade.',
    },
    {
      id: 'app-02',
      title: 'Construction & Campus Site Survey',
      description: 'Low-altitude site layout observation and civil progress documentation over open yards and campuses.',
      readinessNote: 'Intended target use — future phase with optical payload & telemetry integration.',
    },
    {
      id: 'app-03',
      title: 'Utility & Electrical Infrastructure Monitoring',
      description: 'Safer visual inspection of elevated utility fixtures, rooftops, and perimeter fencing from a standoff distance.',
      readinessNote: 'Intended target use — requires camera/FPV link addition beyond current manual hover build.',
    },
    {
      id: 'app-04',
      title: 'Agricultural Field Assessment',
      description: 'Low-altitude overflight platform for small-plot crop observation and boundary checks.',
      readinessNote: 'Intended target use — future expansion with mission controller and imaging payload.',
    },
    {
      id: 'app-05',
      title: 'Embedded Flight-Control R&D Testbed',
      description: 'Open-frame hardware bench for evaluating ESC efficiency, battery C-rate sag, and future STM32/ESP32 telemetry add-ons.',
      readinessNote: 'Active platform capability — ready for incremental sensor and telemetry experiments.',
    },
  ],
  developmentStatus: [
    {
      stage: 'Stage 01',
      title: 'Component Sizing & F450 Airframe Assembly',
      status: 'completed',
      detail: 'Selected matched 1000KV BLDC motors, 30A ESCs, 2200 mAh LiPo, and assembled the 450 mm X-frame with XT60 power distribution.',
    },
    {
      stage: 'Stage 02',
      title: 'Wiring, ESC Calibration & KK2.1.5 Setup',
      status: 'completed',
      detail: 'Completed ESC endpoint synchronization, CW/CCW motor direction verification, FlySky receiver binding, and sensor calibration.',
    },
    {
      stage: 'Stage 03',
      title: 'Stabilized Manual Hover Flight Validation',
      status: 'completed',
      detail: 'Verified arming safety, lift-off balance, PI stabilization tuning, and controlled manual hover flight under FlySky FS-CT6B control.',
    },
    {
      stage: 'Stage 04',
      title: 'Flight Endurance & Battery Sag Profiling',
      status: 'in-progress',
      detail: 'Measuring hover current draw, LiPo voltage recovery, and thermal headroom across repeated test flights.',
    },
    {
      stage: 'Stage 05',
      title: 'Future Payload & Telemetry Expansion',
      status: 'planned',
      detail: 'Planned upgrade path for lightweight optical payload mounting and telemetry integration for dedicated aerial site-survey missions.',
    },
  ],
  gallery: [
    {
      id: 'uav-photo-01',
      title: 'Live Hover Flight Demonstration',
      caption: 'Real photograph of Madheshwaran A.K. piloting the custom F450 quadcopter in stable manual hover flight with the FlySky FS-CT6B transmitter.',
      category: 'Live Flight Test',
      kind: 'photo',
      src: '/images/uav/f450-hover-flight-demo.jpg',
    },
    {
      id: 'uav-photo-02',
      title: 'Top-Down F450 Quadcopter Assembly',
      caption: 'Real photograph of the assembled F450 airframe showing 4× 1000KV BLDC motors, 30A ESCs, KK2.1.5 flight controller, and CW/CCW propellers.',
      category: 'Hardware Assembly',
      kind: 'photo',
      src: '/images/uav/f450-top-assembly.jpg',
    },
    {
      id: 'uav-diag-03',
      title: 'F450 Power & Control Architecture Diagram',
      caption: 'Verified block schematic showing 2200 mAh LiPo -> XT60 -> 4× 30A ESCs -> 4× 1000KV BLDC motors and FlySky -> KK2.1.5 control flow.',
      category: 'System Schematic',
      kind: 'diagram',
    },
    {
      id: 'uav-ph-04',
      title: '1000KV BLDC Motor & 30A ESC Close-Up',
      caption: 'Close-up documentation slot for motor arm mounting, bullet connectors, and ESC heat-shrink routing.',
      category: 'Propulsion Detail',
      kind: 'placeholder',
      suggestedFilename: 'public/images/uav/bldc-esc-closeup.jpg',
      iconKey: 'motor',
    },
    {
      id: 'uav-ph-05',
      title: 'KK2.1.5 Flight Controller & LCD Tuning',
      caption: 'Close-up documentation slot for the KK2.1.5 LCD calibration screens, PI gain settings, and receiver pinout.',
      category: 'Flight Control',
      kind: 'placeholder',
      suggestedFilename: 'public/images/uav/kk215-controller.jpg',
      iconKey: 'controller',
    },
    {
      id: 'uav-ph-06',
      title: 'FlySky FS-CT6B 2.4 GHz Transmitter & RX',
      caption: 'Close-up documentation slot for the 6-channel radio controller setup and receiver binding bench.',
      category: 'Radio Link',
      kind: 'placeholder',
      suggestedFilename: 'public/images/uav/flysky-tx-rx.jpg',
      iconKey: 'radio',
    },
    {
      id: 'uav-ph-07',
      title: '2200 mAh LiPo & XT60 Power Harness',
      caption: 'Close-up documentation slot for center-plate power soldering, XT60 connector, and LiPo strap placement.',
      category: 'Power Distribution',
      kind: 'placeholder',
      suggestedFilename: 'public/images/uav/lipo-xt60-power.jpg',
      iconKey: 'battery',
    },
    {
      id: 'uav-ph-08',
      title: 'Future Site-Survey Payload Mount Concept',
      caption: 'Schematic placeholder illustrating the planned lightweight inspection payload expansion path for aerial site survey.',
      category: 'Future Roadmap',
      kind: 'placeholder',
      suggestedFilename: 'public/images/uav/survey-payload-concept.jpg',
      iconKey: 'survey',
    },
  ],
};
