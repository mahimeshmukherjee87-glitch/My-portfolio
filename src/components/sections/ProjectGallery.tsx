import { ImageOff } from "lucide-react";
import type { PortfolioProject } from "../../types/portfolio";

interface ProjectGalleryProps {
  project: PortfolioProject;
  compact?: boolean;
}

export function ProjectGallery({ project, compact = false }: ProjectGalleryProps) {
  const screenshots = project.screenshots ?? [];

  if (screenshots.length === 0) {
    return (
      <div
        aria-label={`${project.name}: text-first project presentation`}
        className={`project-gallery-empty${compact ? " project-gallery-empty--compact" : ""}`}
        role="group"
      >
        <span aria-hidden="true" className="project-gallery-mark">
          <ImageOff size={22} strokeWidth={1.7} />
        </span>
        <p className="mono-label">TEXT-FIRST PROJECT VIEW</p>
        {!compact ? <h2>{project.name}</h2> : null}
        <p className="project-gallery-note">
          No approved project screenshots were supplied.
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
