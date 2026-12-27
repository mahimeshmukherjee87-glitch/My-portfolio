import { ArrowUpRight, CodeXml, ExternalLink } from "lucide-react";
import type { PortfolioProject } from "../../types/portfolio";
import { Button } from "../common/Button";

interface ProjectActionsProps {
  project: PortfolioProject;
  featured?: boolean;
  showCaseStudy?: boolean;
}

export function ProjectActions({
  project,
  featured = false,
  showCaseStudy = true,
}: ProjectActionsProps) {
  return (
    <div className="project-actions">
      {project.githubUrl ? (
        <Button
          aria-label={`Source code for ${project.name}`}
          href={project.githubUrl}
          rel="noreferrer"
          target="_blank"
          variant={featured ? "secondary" : "quiet"}
        >
          <CodeXml aria-hidden="true" size={16} /> View source
        </Button>
      ) : null}
      {project.liveDemoUrl ? (
        <Button
          aria-label={`Live demo for ${project.name}`}
          href={project.liveDemoUrl}
          rel="noreferrer"
          target="_blank"
          variant={featured ? "secondary" : "quiet"}
        >
          <ExternalLink aria-hidden="true" size={16} /> Live demo
        </Button>
      ) : null}
      {showCaseStudy && project.caseStudyUrl ? (
        <Button
          aria-label={`View case study for ${project.name}`}
          href={project.caseStudyUrl}
          variant={featured ? "primary" : "quiet"}
        >
          View case study <ArrowUpRight aria-hidden="true" size={16} />
        </Button>
      ) : null}
    </div>
  );
}
