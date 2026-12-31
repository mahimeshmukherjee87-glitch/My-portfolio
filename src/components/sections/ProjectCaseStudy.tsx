import { ArrowLeft, BriefcaseBusiness } from "lucide-react";
import type { PortfolioProject } from "../../types/portfolio";
import { Button } from "../common/Button";
import { Container } from "../common/Container";
import { ProjectActions } from "./ProjectActions";
import { ProjectGallery } from "./ProjectGallery";
import { ProjectTechnologyList } from "./ProjectTechnologyList";
import { getProjectArchitectureIcon } from "./projectIcons";

interface ProjectCaseStudyProps {
  project: PortfolioProject;
}

interface CaseStudyListProps {
  title: string;
  items?: readonly string[];
}

function CaseStudyList({ title, items }: CaseStudyListProps) {
  if (!items?.length) return null;
  const headingId = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-heading`;

  return (
    <section
      aria-labelledby={headingId}
      className="case-study-panel case-study-panel--detail"
    >
      <p className="mono-label">PROJECT NOTES</p>
      <h2 id={headingId}>{title}</h2>
      <ul className="case-study-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectCaseStudy({ project }: ProjectCaseStudyProps) {
  const caseStudy = project.caseStudy;

  if (!caseStudy) {
    return <ProjectNotFound />;
  }

  return (
    <section
      aria-labelledby={`${project.id}-case-study-title`}
      className="case-study-page"
      id={`case-study-${project.id}`}
    >
      <Container>
        <nav aria-label="Breadcrumb" className="case-study-breadcrumb">
          <a href="/#projects">
            <ArrowLeft aria-hidden="true" size={15} /> All projects
          </a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{project.name}</span>
        </nav>

        <header className="case-study-header">
          <div className="case-study-title-block">
            <p className="mono-label">PROJECT CASE STUDY</p>
            <h1 id={`${project.id}-case-study-title`}>{project.name}</h1>
            {project.status && project.status !== "Not specified" ? (
              <p className="case-study-status">
                <BriefcaseBusiness aria-hidden="true" size={15} />
                <span>Project status: {project.status}</span>
              </p>
            ) : null}
            <p className="case-study-lede">{project.description}</p>
            <ProjectTechnologyList
              label={`${project.name} technology stack`}
              technologies={project.technologies}
            />
            <ProjectActions featured project={project} showCaseStudy={false} />
          </div>
          <ProjectGallery project={project} />
        </header>

        <div className="case-study-content">
          <section
            aria-labelledby="case-study-overview-heading"
            className="case-study-panel case-study-panel--overview"
          >
            <p className="mono-label">01 / PROJECT CONTEXT</p>
            <h2 id="case-study-overview-heading">Project Overview</h2>
            <p>{caseStudy.overview}</p>
          </section>

          <section
            aria-labelledby="case-study-problem-heading"
            className="case-study-panel case-study-panel--problem"
          >
            <p className="mono-label">02 / PROBLEM</p>
            <h2 id="case-study-problem-heading">Problem Statement</h2>
            <p>{caseStudy.problemStatement}</p>
          </section>

          <section
            aria-labelledby="case-study-architecture-heading"
            className="case-study-panel case-study-panel--architecture"
          >
            <p className="mono-label">03 / SYSTEM DESIGN</p>
            <h2 id="case-study-architecture-heading">Technical Architecture</h2>
            <div className="case-study-architecture">
              {caseStudy.architecture.map((layer, index) => {
                const Icon = getProjectArchitectureIcon(layer.label);

                return (
                  <article className="architecture-layer" key={layer.label}>
                    <div className="architecture-layer-top">
                      <span
                        aria-hidden="true"
                        className="architecture-layer-index mono-label"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span aria-hidden="true" className="architecture-layer-icon">
                        <Icon size={17} strokeWidth={1.8} />
                      </span>
                    </div>
                    <h3>{layer.label}</h3>
                    <p>{layer.detail}</p>
                  </article>
                );
              })}
            </div>
          </section>

          <section
            aria-labelledby="case-study-features-heading"
            className="case-study-panel case-study-panel--features"
          >
            <p className="mono-label">04 / VERIFIED CAPABILITIES</p>
            <h2 id="case-study-features-heading">Implemented Features</h2>
            <ul className="case-study-feature-grid">
              {caseStudy.implementedFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>

          <CaseStudyList
            items={caseStudy.securityAndAuthorization}
            title="Security and Authorization"
          />
          <CaseStudyList
            items={caseStudy.technicalChallenges}
            title="Technical Challenges"
          />
          <CaseStudyList
            items={caseStudy.testingAndVerification}
            title="Testing and Verification"
          />

          <section
            aria-labelledby="case-study-status-heading"
            className="case-study-panel case-study-panel--status"
          >
            <p className="mono-label">CURRENT STATE</p>
            <h2 id="case-study-status-heading">Current Development Status</h2>
            <p>{caseStudy.currentDevelopmentStatus}</p>
          </section>

          <CaseStudyList items={caseStudy.futureEnhancements} title="Future Enhancements" />
        </div>

        <div className="case-study-return">
          <Button href="/#projects" variant="secondary">
            <ArrowLeft aria-hidden="true" size={16} /> Return to Projects
          </Button>
        </div>
      </Container>
    </section>
  );
}

export function ProjectNotFound() {
  return (
    <section aria-labelledby="project-not-found-title" className="case-study-page">
      <Container>
        <div className="project-not-found">
          <p className="mono-label">PROJECT / 404</p>
          <h1 id="project-not-found-title">That case study could not be found.</h1>
          <p>Return to the selected work section to choose another project.</p>
          <Button href="/#projects" variant="secondary">
            <ArrowLeft aria-hidden="true" size={16} /> Return to Projects
          </Button>
        </div>
      </Container>
    </section>
  );
}
