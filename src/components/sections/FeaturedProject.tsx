import { BriefcaseBusiness } from "lucide-react";
import type { PortfolioProject } from "../../types/portfolio";
import { ProjectActions } from "./ProjectActions";
import { ProjectGallery } from "./ProjectGallery";
import { ProjectTechnologyList } from "./ProjectTechnologyList";

interface FeaturedProjectProps {
  project: PortfolioProject;
}

export function FeaturedProject({ project }: FeaturedProjectProps) {
  return (
    <article aria-labelledby={`${project.id}-title`} className="featured-project">
      <div className="featured-project-content">
        <div className="featured-project-meta">
          <p className="mono-label">FEATURED WORK / 01</p>
          {project.status && project.status !== "Not specified" ? (
            <span className="project-status">
              <BriefcaseBusiness aria-hidden="true" size={13} /> {project.status}
            </span>
          ) : null}
        </div>
        <h3 id={`${project.id}-title`}>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        {project.keyFeatures?.length ? (
          <ul
            aria-label={`${project.name} verified features`}
            className="featured-project-features"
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
        <ProjectActions featured project={project} />
      </div>
      <ProjectGallery compact project={project} />
    </article>
  );
}
