import type { SkillGroup } from "../types/portfolio";

export const skillGroups: readonly SkillGroup[] = [
  {
    label: "Languages",
    description: "Tools I use to shape application behavior.",
    skills: ["Java", "Python", "JavaScript"],
  },
  {
    label: "Frontend",
    description: "Building clear, responsive interfaces for the web.",
    skills: ["HTML", "CSS", "React.js", "Tailwind CSS"],
  },
  {
    label: "Backend",
    description: "Developing APIs and application services.",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    label: "Data & integrations",
    description: "Connecting persistence, identity, and external services.",
    skills: ["MongoDB", "JWT", "bcrypt", "Cloudinary", "Nodemailer", "OpenAI API"],
  },
];
