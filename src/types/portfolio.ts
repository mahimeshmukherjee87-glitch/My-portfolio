export interface Profile {
  name: string;
  title: string;
  location: string;
  email: string;
  linkedInUrl: string;
  githubUrl: string;
  summary: string;
  photoUrl: string | null;
  resumeUrl: string | null;
}

export interface SkillGroup {
  label: string;
  description: string;
  skills: readonly string[];
}

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: readonly string[];
}

export type ProjectStatus = "In Development" | "Completed" | "Archived";

export interface PortfolioProject {
  id: string;
  name: string;
  description: string;
  priority?: "featured" | "standard";
  status?: ProjectStatus | null;
  screenshots?: readonly string[] | null;
  liveDemoUrl?: string | null;
  githubUrl?: string | null;
  caseStudyUrl?: string | null;
  technologies: readonly string[];
  keyFeatures?: readonly string[] | null;
}

export interface EducationEntry {
  program: string;
  institution: string;
  period: string;
}

export interface CertificationEntry {
  name: string;
  provider: string;
  certificateUrl: string | null;
}
