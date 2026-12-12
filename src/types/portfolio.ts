/**
 * Shared TypeScript interfaces for Madheshwaran A.K.'s Engineering Portfolio.
 * All data modules under `src/data/` conform strictly to these types.
 */

export interface SocialLinks {
  email: string;
  phone?: string;
  linkedin: string;
  github: string;
  tribridPortfolio: string;
}

export interface ProfileHighlight {
  id: string;
  title: string;
  description: string;
  icon: 'cpu' | 'zap' | 'battery' | 'gauge' | 'wrench' | 'sun' | 'circuit';
}

export interface HeroMetric {
  label: string;
  value: string;
  unit?: string;
}

export interface Profile {
  name: string;
  shortName: string;
  initials: string;
  location: string;
  educationSummary: string;
  headline: string;
  subheadline: string;
  identity: string;
  availabilityStatus: string;
  careerObjective: string;
  aboutSummary: string[];
  aboutHighlights: ProfileHighlight[];
  targetRoles: string[];
  heroMetrics: HeroMetric[];
  links: SocialLinks;
  resumePath: string;
  portraitPath: string;
  portraitAltPath: string;
}

export type SkillCategoryId =
  | 'hardware'
  | 'electric-vehicles'
  | 'embedded-systems'
  | 'software'
  | 'energy-systems';

export interface SkillItem {
  name: string;
  detail?: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  shortCode: string;
  tagline: string;
  accent: 'blue' | 'cyan';
  skills: SkillItem[];
}

export type ProjectCategory =
  | 'All'
  | 'EV & Powertrain'
  | 'Embedded & IoT'
  | 'UAV & Drones'
  | 'Battery & BMS'
  | 'Renewable Energy';

export type ProjectDomainCategory = Exclude<ProjectCategory, 'All'>;

export interface TechnicalSpec {
  label: string;
  value: string;
}

export interface ArchitectureBlock {
  subsystem: string;
  role: string;
  details: string;
}

export interface ProjectGalleryPhoto {
  src: string;
  caption: string;
  stage: string;
}

export interface TechnicalDocSummaryItem {
  title: string;
  detail: string;
}

export interface Project {
  /** Zero-padded display number, e.g., "01" */
  number: string;
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectDomainCategory;
  /** Optional additional filter domains for multi-disciplinary projects */
  categories?: ProjectDomainCategory[];
  tags: string[];
  date?: string;
  status: string;
  featured: boolean;
  /** Path under `public/`, e.g., `/images/projects/project-01-tribrid.jpg` */
  image: string;
  imageAlt: string;
  liveUrl?: string;
  repoUrl?: string;
  /** Dedicated in-app project page hash route, e.g., `#/projects/resq-net` */
  detailRoute?: string;
  /** Custom primary card CTA text, e.g., `Explore Project` or `View Project` */
  ctaLabel?: string;
  /** Optional custom highlight badge shown on flagship/featured cards */
  badgeLabel?: string;
  /** Optional path to real demo video under `public/videos/` */
  videoUrl?: string;
  videoCaption?: string;
  /** Optional real workshop/field photos shown inside modals/galleries */
  galleryPhotos?: ProjectGalleryPhoto[];
  /** Optional technical documentation digest (e.g., extracted from live build report) */
  technicalDocsSummary?: TechnicalDocSummaryItem[];
  summary: string;
  overview: string;
  workingPrinciple: string;
  components: string[];
  contributions: string[];
  technicalSpecs: TechnicalSpec[];
  architectureSpecs?: ArchitectureBlock[];
  /** Flag to render the bespoke TriBridArchitectureDiagram inside the modal/spotlight */
  hasArchitectureDiagram?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  period: string;
  isCurrent: boolean;
  domain: string;
  focusAreas: string[];
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  eventOrContext: string;
  year?: string;
  category: 'Engineering' | 'Athletics' | 'Leadership';
  description: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  year: string;
  scoreLabel: string;
  scoreValue: string;
  isPrimary?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer?: string;
  year?: string;
  domain: 'EV & BMS' | 'Embedded & Coding' | 'Solar & Energy' | 'Hands-On Training';
  focus?: string;
}

/* ============================================================================
 * Dedicated Project Page Types — ResQ-Net (AegisMesh) & UAV Drone
 * ========================================================================== */

export type PlaceholderIconKey =
  | 'mcu'
  | 'display'
  | 'lora'
  | 'gps'
  | 'audio'
  | 'wiring'
  | 'enclosure'
  | 'map'
  | 'simulator'
  | 'motor'
  | 'controller'
  | 'radio'
  | 'battery'
  | 'survey';

export interface ProjectGalleryMediaItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  kind: 'photo' | 'video' | 'diagram' | 'placeholder';
  src?: string;
  poster?: string;
  suggestedFilename?: string;
  iconKey?: PlaceholderIconKey;
}

export interface ResQNetSpecGroup {
  id: string;
  code: string;
  title: string;
  subsystem: string;
  summary: string;
  specs: TechnicalSpec[];
}

export interface ResQNetFeatureItem {
  id: string;
  number: string;
  title: string;
  category: 'Mesh & RF' | 'Tactical UI' | 'Audio & Alerts' | 'Sensors & Power';
  description: string;
}

export interface ResQNetCoreSpec {
  core: string;
  title: string;
  priority: string;
  responsibilities: string[];
}

export interface ResQNetOptimizationItem {
  id: string;
  number: string;
  title: string;
  detail: string;
}

export interface ResQNetTimelinePhase {
  phase: string;
  title: string;
  status: 'completed' | 'in-progress' | 'planned';
  description: string;
}

export interface ResQNetProjectData {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  statusBanner: string;
  tags: string[];
  summary: string;
  overview: string[];
  videoUrl: string;
  videoCaption: string;
  hasSimulator: boolean;
  simulatorNote: string;
  specGroups: ResQNetSpecGroup[];
  mainFeatures: ResQNetFeatureItem[];
  firmwareArchitecture: {
    framework: string;
    rtos: string;
    overview: string;
    cores: ResQNetCoreSpec[];
  };
  developmentOptimizations: ResQNetOptimizationItem[];
  honestStatus: {
    currentStage: string;
    summary: string;
    verifiedNow: string[];
    nextMilestones: string[];
  };
  timeline: ResQNetTimelinePhase[];
  gallery: ProjectGalleryMediaItem[];
}

export interface UavBomRow {
  itemNumber: string;
  component: string;
  specification: string;
  quantity: string;
  role: string;
}

export interface UavFeatureItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface UavWorkingStep {
  step: string;
  title: string;
  description: string;
}

export interface UavApplicationItem {
  id: string;
  title: string;
  description: string;
  readinessNote: string;
}

export interface UavStatusStage {
  stage: string;
  title: string;
  status: 'completed' | 'in-progress' | 'planned';
  detail: string;
}

export interface UavDroneProjectData {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  statusBanner: string;
  tags: string[];
  heroImage: string;
  heroImageAlt: string;
  summary: string;
  overview: string[];
  objectives: string[];
  bomTable: UavBomRow[];
  technicalFeatures: UavFeatureItem[];
  workingPrinciple: UavWorkingStep[];
  developmentNotes: Array<{ title: string; detail: string }>;
  demonstratedCapabilities: string[];
  intendedApplications: UavApplicationItem[];
  developmentStatus: UavStatusStage[];
  gallery: ProjectGalleryMediaItem[];
}
