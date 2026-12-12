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
  | 'Battery & BMS'
  | 'Embedded & IoT'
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

export interface Project {
  /** Zero-padded display number, e.g., "01" */
  number: string;
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectDomainCategory;
  tags: string[];
  date?: string;
  status: string;
  featured: boolean;
  /** Path under `public/`, e.g., `/images/projects/project-01-tribrid.jpg` */
  image: string;
  imageAlt: string;
  liveUrl?: string;
  repoUrl?: string;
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
