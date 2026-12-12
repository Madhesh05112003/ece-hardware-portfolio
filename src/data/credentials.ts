import type {
  AchievementItem,
  CertificationItem,
  EducationItem,
} from '@/types/portfolio';

/**
 * Verified engineering, athletic, and leadership achievements.
 */
export const achievements: AchievementItem[] = [
  {
    id: 'first-prize-tribrid',
    title: 'First Prize – Self-Recharging Solar Tri-Brid Vehicle',
    eventOrContext: 'Engineering Technical Event',
    year: '2025',
    category: 'Engineering',
    description:
      'Awarded First Prize for engineering and demonstrating the Self-Recharging Solar Tri-Brid Vehicle featuring BLDC propulsion, Solar PV & alternator charging, and an ESP8266 rule-based Energy Management System.',
  },
  {
    id: 'gold-medalist-hurdles',
    title: 'Gold Medalist – National Level 110m Hurdles',
    eventOrContext: 'SBKF National Games 2025',
    year: '2025',
    category: 'Athletics',
    description:
      'Secured Gold Medal in the National Level 110m Hurdles at SBKF National Games 2025, reflecting high-pressure discipline, precision execution, and competitive endurance.',
  },
  {
    id: 'ncc-senior-under-officer',
    title: 'Senior Under Officer, NCC – Leadership & Best Company Award',
    eventOrContext: 'National Cadet Corps (NCC)',
    year: '2024',
    category: 'Leadership',
    description:
      'Served as Senior Under Officer leading cadet operations and team discipline, contributing to the Best Company Award (2024).',
  },
];

/**
 * Verified academic background.
 */
export const education: EducationItem[] = [
  {
    id: 'be-ece-2025',
    degree: 'B.E. Electronics and Communication Engineering',
    institution: 'Dhanalakshmi College of Engineering',
    location: 'Chennai, Tamil Nadu',
    year: '2025',
    scoreLabel: 'CGPA',
    scoreValue: '7.98',
    isPrimary: true,
  },
];

/**
 * Verified technical certifications and specialized hands-on training.
 */
export const certifications: CertificationItem[] = [
  {
    id: 'advanced-ev-engineering',
    title: 'Advanced Electric Vehicle Engineering',
    issuer: 'E-Drive by My Equation',
    year: '2026',
    domain: 'EV & BMS',
    focus: 'Powertrain systems, BMS, vehicle dynamics, and ADAS',
  },
  {
    id: 'bms-diyguru',
    title: 'Battery Management System (BMS)',
    issuer: 'DIYguru & Emobility Academy',
    year: '2025',
    domain: 'EV & BMS',
    focus: 'Lithium-ion pack protection, cell balancing, and SOC/SOH estimation',
  },
  {
    id: 'ev-technician-dr-reddys',
    title: 'Electric Vehicles Technician Course',
    issuer: "Dr. Reddy's Foundation, Ambattur",
    year: '2025',
    domain: 'EV & BMS',
    focus: 'EV electrical assembly, diagnostics, and hands-on servicing',
  },
  {
    id: 'solar-plant-msme',
    title: 'Solar Plant Installation Training',
    issuer: 'MSME, Chennai',
    year: '2024',
    domain: 'Solar & Energy',
    focus: 'Solar PV system sizing, installation, and electrical safety',
  },
  {
    id: 'cisco-embedded-network',
    title: 'Cisco Embedded Systems and Network Essentials',
    issuer: 'Cisco',
    domain: 'Embedded & Coding',
    focus: 'Embedded device fundamentals and communication networking',
  },
  {
    id: 'embedded-c',
    title: 'Embedded C',
    domain: 'Embedded & Coding',
    focus: 'Low-level microcontroller programming and peripheral control',
  },
  {
    id: 'python-fundamentals',
    title: 'Python Fundamentals',
    domain: 'Embedded & Coding',
    focus: 'Scripting, data handling, and IoT edge automation',
  },
  {
    id: 'embedded-internship-retech',
    title: 'Embedded System Internship',
    issuer: 'Retech Solutions Pvt. Ltd., Tambaram',
    year: '2023',
    domain: 'Hands-On Training',
    focus: 'Applied microcontroller interfacing and embedded hardware development',
  },
  {
    id: 'ev-freelancer-vaahan',
    title: 'EV Two & Rickshaw Freelancer',
    issuer: 'Vaahan, Tambaram',
    year: '2023',
    domain: 'Hands-On Training',
    focus: 'Practical EV two-wheeler and e-rickshaw electrical troubleshooting',
  },
];
