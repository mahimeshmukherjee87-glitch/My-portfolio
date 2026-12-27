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
  icon: SkillGroupIcon;
  skills: readonly string[];
}

export type SkillGroupIcon =
  | "languages"
  | "frontend"
  | "backend"
  | "databases"
  | "testing"
  | "tooling"
  | "integrations"
  | "additional";

export interface ExperienceEntry {
  company: string;
  role: string;
  employmentType: "Internship";
  period: string;
  location: string;
  project: string;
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
  cgpa: string;
  location: string;
}

export interface CertificationEntry {
  name: string;
  provider: string;
  certificateUrl: string | null;
}
