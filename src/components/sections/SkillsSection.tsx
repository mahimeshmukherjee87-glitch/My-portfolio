import {
  Accessibility,
  AlignLeft,
  Atom,
  Braces,
  Cloud,
  Code2,
  Coffee,
  Container as ContainerIcon,
  Database,
  GitBranch,
  LockKeyhole,
  Mail,
  Network,
  Package,
  PanelsTopLeft,
  PlugZap,
  ServerCog,
  ShieldCheck,
  Sparkles,
  SquareCode,
  Table2,
  TestTubeDiagonal,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { skillGroups } from "../../data/skills";
import type { SkillGroupIcon } from "../../types/portfolio";
import { Container } from "../common/Container";
import { SectionHeading } from "../ui/SectionHeading";

const icons: Record<SkillGroupIcon, LucideIcon> = {
  languages: Braces,
  frontend: Atom,
  backend: ServerCog,
  databases: Database,
  testing: TestTubeDiagonal,
  tooling: GitBranch,
  integrations: PlugZap,
  additional: Package,
};

const skillIcons: Record<string, LucideIcon> = {
  JavaScript: SquareCode,
  Java: Coffee,
  Python: Code2,
  "React.js": Atom,
  "React Hooks": Atom,
  "Redux Toolkit": Workflow,
  "React Router": Workflow,
  "Node.js": ServerCog,
  "Express.js": ServerCog,
  "RESTful APIs": Network,
  "JWT Authentication": ShieldCheck,
  bcrypt: LockKeyhole,
  MongoDB: Database,
  Mongoose: Database,
  SQL: Table2,
  Vitest: TestTubeDiagonal,
  "React Testing Library": Accessibility,
  "GitHub Actions": GitBranch,
  "OpenAI API": Sparkles,
  Cloudinary: Cloud,
  Nodemailer: Mail,
  Docker: ContainerIcon,
  Jest: TestTubeDiagonal,
  Prettier: AlignLeft,
  "Tailwind CSS": PanelsTopLeft,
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
                className={`skill-card skill-card--${group.icon}`}
                key={group.label}
                tabIndex={0}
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
                  {group.skills.map((skill) => {
                    const SkillIcon = skillIcons[skill];
                    return (
                      <li key={skill}>
                        {SkillIcon && (
                          <SkillIcon
                            aria-hidden="true"
                            className="skill-tag-icon"
                            size={13}
                          />
                        )}
                        <span>{skill}</span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
