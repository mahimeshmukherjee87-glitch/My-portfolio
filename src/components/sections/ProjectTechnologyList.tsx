import { getProjectTechnologyIcon } from "./projectIcons";

interface ProjectTechnologyListProps {
  technologies: readonly string[];
  label?: string;
}

export function ProjectTechnologyList({
  technologies,
  label = "Technologies",
}: ProjectTechnologyListProps) {
  return (
    <ul aria-label={label} className="project-tech">
      {technologies.map((technology) => {
        const Icon = getProjectTechnologyIcon(technology);

        return (
          <li key={technology}>
            <Icon aria-hidden="true" className="project-tech-icon" size={13} />
            <span>{technology}</span>
          </li>
        );
      })}
    </ul>
  );
}
