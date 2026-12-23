import type { PortfolioProject } from "../types/portfolio";

export const projects: readonly PortfolioProject[] = [
  {
    id: "worksync-ai",
    name: "WorkSync AI",
    description:
      "A workspace and team collaboration application with backend authorization and workspace management functionality.",
    priority: "featured",
    status: "In Development",
    screenshots: null,
    liveDemoUrl: null,
    githubUrl: null,
    caseStudyUrl: null,
    technologies: [],
    keyFeatures: ["Backend authorization", "Workspace management"],
  },
  {
    id: "bank-transaction-system",
    name: "Bank Transaction System",
    description:
      "A banking system project built with an Express and MongoDB backend stack.",
    priority: "standard",
    status: null,
    screenshots: null,
    liveDemoUrl: null,
    githubUrl: "https://github.com/Mahi-06-24/Banking-System-",
    caseStudyUrl: null,
    technologies: ["Node.js", "Express.js", "MongoDB", "JWT", "bcrypt", "Nodemailer"],
    keyFeatures: null,
  },
  {
    id: "music-streaming-backend",
    name: "Music Streaming Backend",
    description: "A music streaming project using React and a Node.js backend.",
    priority: "standard",
    status: null,
    screenshots: null,
    liveDemoUrl: null,
    githubUrl: "https://github.com/Mahi-06-24/Spotify---Clone-",
    caseStudyUrl: null,
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Cloudinary"],
    keyFeatures: null,
  },
  {
    id: "imagify",
    name: "Imagify — AI Image Generator",
    description:
      "An image generation project integrating the OpenAI API with a web application.",
    priority: "standard",
    status: null,
    screenshots: null,
    liveDemoUrl: null,
    githubUrl: "https://github.com/Mahi-06-24/Imagify-",
    caseStudyUrl: null,
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "OpenAI API", "Cloudinary"],
    keyFeatures: null,
  },
];
