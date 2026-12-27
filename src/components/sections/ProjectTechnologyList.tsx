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
      {technologies.map((technology) => (
        <li key={technology}>{technology}</li>
      ))}
    </ul>
  );
}
