import {
  Braces,
  Database,
  FlaskConical,
  GitBranch,
  Package,
  PanelsTopLeft,
  PlugZap,
  ServerCog,
  type LucideIcon,
} from "lucide-react";
import { skillGroups } from "../../data/skills";
import type { SkillGroupIcon } from "../../types/portfolio";
import { Container } from "../common/Container";
import { SectionHeading } from "../ui/SectionHeading";

const icons: Record<SkillGroupIcon, LucideIcon> = {
  languages: Braces,
  frontend: PanelsTopLeft,
  backend: ServerCog,
  databases: Database,
  testing: FlaskConical,
  tooling: GitBranch,
  integrations: PlugZap,
  additional: Package,
};

export function SkillsSection() {
  return (
    <section aria-labelledby="skills-title" className="section section--muted" id="skills">
      <Container>
        <SectionHeading
          description="A practical toolkit for building web interfaces, backend services, and connected product features."
          eyebrow="02 / Technical toolkit"
          id="skills-title"
          title="Skills across the stack."
        />
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.icon];

            return (
              <article
                aria-labelledby={`skill-group-${index + 1}`}
                className="skill-card"
                key={group.label}
              >
                <div className="skill-card-top">
                  <span aria-hidden="true" className="skill-icon">
                    <Icon size={19} strokeWidth={1.8} />
                  </span>
                  <span aria-hidden="true" className="skill-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 id={`skill-group-${index + 1}`}>{group.label}</h3>
                <p>{group.description}</p>
                <ul aria-label={`${group.label} skills`} className="skill-tags">
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
