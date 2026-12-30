import { BriefcaseBusiness } from "lucide-react";
import type { PortfolioProject } from "../../types/portfolio";
import { ProjectActions } from "./ProjectActions";
import { ProjectTechnologyList } from "./ProjectTechnologyList";

interface ProjectCardProps {
  project: PortfolioProject;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article aria-labelledby={`${project.id}-title`} className="project-card">
      <div className="project-content">
        <div className="project-title-row">
          <p className="project-number mono-label">
            PROJECT / {String(index + 2).padStart(2, "0")}
          </p>
          {project.status && project.status !== "Not specified" ? (
            <span className="project-status">
              <BriefcaseBusiness aria-hidden="true" size={12} /> {project.status}
            </span>
          ) : null}
        </div>
        <h3 id={`${project.id}-title`}>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        {project.keyFeatures?.length ? (
          <ul
            aria-label={`${project.name} verified features`}
            className="project-card-features"
          >
            {project.keyFeatures.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        ) : null}
        <ProjectTechnologyList
          label={`${project.name} technologies`}
          technologies={project.technologies}
        />
        <ProjectActions project={project} />
      </div>
    </article>
  );
}
