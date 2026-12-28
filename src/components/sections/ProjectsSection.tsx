import { projects } from "../../data/projects";
import { Container } from "../common/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { FeaturedProject } from "./FeaturedProject";
import { ProjectCard } from "./ProjectCard";

export function ProjectsSection() {
  const featuredProject = projects.find((project) => project.priority === "featured");
  const standardProjects = projects.filter((project) => project.priority !== "featured");

  return (
    <section
      aria-labelledby="projects-title"
      className="section section--muted"
      id="projects"
    >
      <Container>
        <SectionHeading
          description="A closer look at the products and backend systems I have been building and learning from."
          eyebrow="04 / Selected work"
          id="projects-title"
          title="Projects, with the engineering behind them."
        />
        {featuredProject ? <FeaturedProject project={featuredProject} /> : null}
        <div className="projects-grid">
          {standardProjects.map((project, index) => (
            <ProjectCard index={index} key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
