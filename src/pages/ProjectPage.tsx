import type { PortfolioProject } from "../types/portfolio";
import { ProjectCaseStudy, ProjectNotFound } from "../components/sections/ProjectCaseStudy";

interface ProjectPageProps {
  project: PortfolioProject | undefined;
}

export default function ProjectPage({ project }: ProjectPageProps) {
  return project ? <ProjectCaseStudy project={project} /> : <ProjectNotFound />;
}
