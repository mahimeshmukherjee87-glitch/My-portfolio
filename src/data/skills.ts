import type { SkillGroup } from "../types/portfolio";

export const skillGroups: readonly SkillGroup[] = [
  {
    label: "Programming Languages",
    description: "Core languages used across application work and projects.",
    icon: "languages",
    skills: ["JavaScript", "Java", "Python"],
  },
  {
    label: "Frontend Development",
    description: "Interface, state, routing, and data-fetching tools for the web.",
    icon: "frontend",
    skills: [
      "React.js",
      "React Hooks",
      "Redux Toolkit",
      "TanStack Query",
      "React Router",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
  },
  {
    label: "Backend & APIs",
    description: "Server-side application development, validation, and access control.",
    icon: "backend",
    skills: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "Axios",
      "JWT Authentication",
      "bcrypt",
      "Middleware",
      "Zod",
      "Role-Based Access Control",
    ],
  },
  {
    label: "Databases",
    description: "Document and relational data modelling and queries.",
    icon: "databases",
    skills: ["MongoDB", "Mongoose", "SQL", "Schema Design", "MongoDB Aggregation"],
  },
  {
    label: "Testing & Quality Assurance",
    description: "Automated test tooling and manual functional verification.",
    icon: "testing",
    skills: [
      "Vitest",
      "React Testing Library",
      "Supertest",
      "Integration Testing",
      "Manual Functional Testing",
    ],
  },
  {
    label: "DevOps & Development Tools",
    description: "Source control, build tooling, and code quality tools.",
    icon: "tooling",
    skills: ["Git", "GitHub", "GitHub Actions", "Vite", "ESLint", "Prettier"],
  },
  {
    label: "Third-Party Integrations",
    description: "Services connected to applications through their APIs.",
    icon: "integrations",
    skills: ["OpenAI API", "Cloudinary", "Nodemailer"],
  },
  {
    label: "Additional Exposure",
    description: "Tools listed as additional skills in the approved CV.",
    icon: "additional",
    skills: ["Docker", "Jest"],
  },
];
