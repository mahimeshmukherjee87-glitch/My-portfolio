import { Layers } from "lucide-react";
import type { PortfolioProject } from "../../types/portfolio";
import { getProjectArchitectureIcon } from "./projectIcons";

interface ProjectGalleryProps {
  project: PortfolioProject;
  compact?: boolean;
}

export function ProjectGallery({ project, compact = false }: ProjectGalleryProps) {
  const screenshots = project.screenshots ?? [];

  if (screenshots.length === 0) {
    const architecture = project.caseStudy?.architecture ?? [];

    return (
      <div
        aria-label={`${project.name}: text-first architecture summary`}
        className={`project-architecture-summary${compact ? " project-architecture-summary--compact" : ""}`}
        role="group"
      >
        <div className="project-architecture-summary-heading">
          <span aria-hidden="true" className="project-gallery-mark">
            <Layers size={21} strokeWidth={1.7} />
          </span>
          <div>
            <p className="mono-label">TEXT-FIRST / SYSTEM MAP</p>
            {!compact ? <h2>{project.name}</h2> : null}
          </div>
        </div>
        {architecture.length ? (
          <ol
            aria-label={`${project.name} architecture layers`}
            className="project-architecture-track"
          >
            {architecture.map((layer, index) => {
              const Icon = getProjectArchitectureIcon(layer.label);
              return (
                <li className="project-architecture-step" key={layer.label}>
                  <span
                    aria-hidden="true"
                    className="project-architecture-index mono-label"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span aria-hidden="true" className="project-architecture-icon">
                    <Icon size={16} strokeWidth={1.8} />
                  </span>
                  <span className="project-architecture-label">{layer.label}</span>
                </li>
              );
            })}
          </ol>
        ) : null}
        <p className="project-architecture-note">
          No owner-approved project screenshots are available; this view summarizes verified
          architecture records.
        </p>
      </div>
    );
  }

  return (
    <div
      aria-label={`${project.name} project screenshots`}
      className={`project-gallery${compact ? " project-gallery--compact" : ""}`}
      role="group"
    >
      {screenshots.map((screenshot) => (
        <figure className="project-gallery-item" key={screenshot.src}>
          <img
            alt={screenshot.alt}
            decoding="async"
            height={screenshot.height}
            loading="lazy"
            src={screenshot.src}
            width={screenshot.width}
          />
          {screenshot.caption ? <figcaption>{screenshot.caption}</figcaption> : null}
        </figure>
      ))}
    </div>
  );
}
