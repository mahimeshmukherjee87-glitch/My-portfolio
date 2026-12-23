import { ArrowUpRight } from "lucide-react";
import { skillGroups } from "../../data/skills";
import { Container } from "../common/Container";
import { SectionHeading } from "../ui/SectionHeading";

export function SkillsSection() {
  return (
    <section aria-labelledby="skills-title" className="section section--muted" id="skills">
      <Container>
        <SectionHeading
          description="A practical set of tools for creating interfaces, APIs, and connected application features."
          eyebrow="02 / Technical toolkit"
          id="skills-title"
          title="The tools I work with."
        />
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <article className="skill-card" key={group.label}>
              <div className="skill-card-top">
                <span className="skill-index">0{index + 1}</span>
                <ArrowUpRight aria-hidden="true" size={17} />
              </div>
              <h3>{group.label}</h3>
              <p>{group.description}</p>
              <ul aria-label={`${group.label} skills`} className="skill-tags">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
