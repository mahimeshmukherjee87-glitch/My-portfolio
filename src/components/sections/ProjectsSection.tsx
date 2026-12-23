import { ArrowUpRight, Code2, CodeXml, ExternalLink } from "lucide-react";
import type { PortfolioProject } from "../../types/portfolio";
import { projects } from "../../data/projects";
import { Button } from "../common/Button";
import { Container } from "../common/Container";
import { SectionHeading } from "../ui/SectionHeading";

function ProjectPreview({ project }: { project: PortfolioProject }) {
  const screenshot = project.screenshots?.[0];

  if (screenshot) {
    return (
      <img
        alt={`${project.name} project preview`}
        className="project-image"
        src={screenshot}
      />
    );
  }

  return (
    <div
      aria-label={`${project.name} preview not provided`}
      className="project-placeholder"
      role="img"
    >
      <div className="placeholder-grid" />
      <div className="placeholder-content">
        <span className="placeholder-icon">
          <Code2 aria-hidden="true" size={22} />
        </span>
        <span className="mono-label">PROJECT PREVIEW</span>
        <span className="placeholder-title">{project.name}</span>
        <span className="placeholder-note">Visual preview not added yet</span>
      </div>
      <span aria-hidden="true" className="placeholder-index">
        00{projects.indexOf(project) + 1}
      </span>
    </div>
  );
}

function ProjectCard({ project }: { project: PortfolioProject }) {
  const featured = project.priority === "featured";

  return (
    <article className={`project-card${featured ? " project-card--featured" : ""}`}>
      <ProjectPreview project={project} />
      <div className="project-content">
        <div className="project-title-row">
          <div>
            <p className="project-number mono-label">
              PROJECT / {project.id.toUpperCase()}
            </p>
            <h3>{project.name}</h3>
          </div>
          {project.status ? <span className="project-status">{project.status}</span> : null}
        </div>
        <p className="project-description">{project.description}</p>
        {project.keyFeatures?.length ? (
          <ul aria-label={`${project.name} verified features`} className="project-features">
            {project.keyFeatures.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        ) : null}
        {project.technologies.length ? (
          <ul aria-label={`${project.name} technologies`} className="project-tech">
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        ) : null}
        <div className="project-actions">
          {project.githubUrl ? (
            <Button
              aria-label={`Source code for ${project.name}`}
              href={project.githubUrl}
              rel="noreferrer"
              target="_blank"
              variant="quiet"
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
              variant="quiet"
            >
              <ExternalLink aria-hidden="true" size={16} /> Live demo
            </Button>
          ) : null}
          {project.caseStudyUrl ? (
            <Button href={project.caseStudyUrl} variant="quiet">
              Case study <ArrowUpRight aria-hidden="true" size={16} />
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section
      aria-labelledby="projects-title"
      className="section section--muted"
      id="projects"
    >
      <Container>
        <SectionHeading
          description="A few projects that bring together interface work, backend services, and third-party integrations."
          eyebrow="04 / Selected work"
          id="projects-title"
          title="Projects, in progress and in practice."
        />
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
