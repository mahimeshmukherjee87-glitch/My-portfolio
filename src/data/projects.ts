import type { PortfolioProject } from "../types/portfolio";

export const projects: readonly PortfolioProject[] = [
  {
    id: "worksync-ai",
    name: "WorkSync AI — Team Collaboration Platform",
    description:
      "A team collaboration and workspace management app in development, with current work focused on secure identity and workspace access.",
    priority: "featured",
    status: "In Development",
    screenshots: [],
    liveDemoUrl: null,
    githubUrl: null,
    caseStudyUrl: "/projects/worksync-ai/",
    technologies: [
      "React.js",
      "Redux Toolkit",
      "TanStack Query",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
    ],
    keyFeatures: [
      "Email OTP verification",
      "JWT authentication and session security",
      "Workspace membership authorization",
      "MongoDB transactions",
      "Responsive dashboard shell",
    ],
    caseStudy: {
      overview:
        "WorkSync AI is a team collaboration and workspace management application. The current development work establishes secure authentication, workspace access rules, and a responsive dashboard shell.",
      problemStatement:
        "Workspace tools need clear membership and role boundaries so each team can use collaboration features within the access it has been granted. The project focuses on those foundations while the broader product remains in development.",
      architecture: [
        {
          label: "Client",
          detail:
            "React.js provides the interface. Redux Toolkit handles client state, TanStack Query coordinates server state, and Tailwind CSS supplies the styling system.",
        },
        {
          label: "API",
          detail:
            "A Node.js and Express.js backend supports authentication and workspace management operations.",
        },
        {
          label: "Persistence",
          detail:
            "MongoDB and Mongoose store application data. MongoDB transactions support operations that need coordinated data changes.",
        },
      ],
      implementedFeatures: [
        "User registration and login",
        "Email OTP verification",
        "JWT authentication and session security",
        "Workspace management backend",
        "Role-based access control and workspace membership authorization",
        "MongoDB transactions",
        "Responsive dashboard shell",
        "Automated tests and GitHub Actions CI/CD",
      ],
      securityAndAuthorization: [
        "JWT authentication protects signed-in application flows.",
        "Role checks and workspace membership authorization guard workspace access.",
        "Email OTP verification supports the account registration flow.",
      ],
      technicalChallenges: [
        "Keeping workspace actions scoped to authorized members and roles.",
        "Maintaining consistent data changes across related MongoDB records with transactions.",
        "Separating client interaction state from server-backed workspace state.",
      ],
      testingAndVerification: [
        "Automated tests and a GitHub Actions workflow are part of the project. No test count or performance measurement is presented here.",
      ],
      currentDevelopmentStatus:
        "In development. The dashboard shell is responsive; sample dashboard data does not represent completed production modules. No AI-powered product feature is claimed.",
      futureEnhancements: [
        "Continue the planned workspace modules and connect dashboard views to live workspace data as those modules are completed.",
      ],
    },
  },
  {
    id: "bank-transaction-system",
    name: "Bank Transaction System",
    description:
      "A backend learning project exploring authenticated account workflows, protected REST APIs, and transaction email notifications. It is not an operational banking service.",
    priority: "standard",
    status: "Learning Project",
    screenshots: [],
    liveDemoUrl: null,
    githubUrl: "https://github.com/Mahi-06-24/Banking-System-",
    caseStudyUrl: "/projects/bank-transaction-system/",
    technologies: ["Node.js", "Express.js", "MongoDB", "JWT", "bcrypt", "Nodemailer"],
    keyFeatures: [
      "User authentication and protected REST APIs",
      "Account management",
      "Password hashing and authorization middleware",
      "Transaction email notifications",
      "Error handling",
    ],
    caseStudy: {
      overview:
        "A backend-oriented software learning and development project for practicing authentication, account management, protected APIs, and transaction email notifications. It is a project exercise, not a live banking product.",
      problemStatement:
        "The project brings identity, authorization, account workflows, and user notifications together in a small REST API so those backend concerns can be implemented and reviewed as one system.",
      architecture: [
        {
          label: "API",
          detail: "Node.js and Express.js expose the REST API and account workflows.",
        },
        {
          label: "Data",
          detail: "MongoDB stores application and account data.",
        },
        {
          label: "Identity and notifications",
          detail:
            "JWT, bcrypt, authorization middleware, and Nodemailer support authentication, protected operations, and transaction email notifications.",
        },
      ],
      implementedFeatures: [
        "User authentication",
        "Protected REST APIs",
        "Account management",
        "Password hashing",
        "Authorization middleware",
        "Transaction email notifications",
        "Error handling",
      ],
      securityAndAuthorization: [
        "Passwords are hashed with bcrypt.",
        "JWT authentication and authorization middleware protect API operations.",
      ],
      technicalChallenges: [
        "Applying authorization consistently to account endpoints.",
        "Handling API errors and transaction notification delivery as separate concerns.",
      ],
      currentDevelopmentStatus:
        "Learning and development project. It is not an operational banking service.",
    },
  },
  {
    id: "music-streaming-backend",
    name: "Music Streaming Backend",
    description:
      "A catalogue-focused React.js and Node.js project covering music libraries, artist and album management, role-based administration, and media storage integrations.",
    priority: "standard",
    status: "Not specified",
    screenshots: [],
    liveDemoUrl: null,
    githubUrl: "https://github.com/Mahi-06-24/Spotify---Clone-",
    caseStudyUrl: "/projects/music-streaming-backend/",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Cloudinary"],
    keyFeatures: [
      "Music library REST APIs",
      "Artist and album management",
      "Role-based administration",
      "Audio and image storage integration",
      "Secure authentication and MongoDB aggregation",
    ],
    caseStudy: {
      overview:
        "A music catalogue application project with a React.js client and a Node.js/Express.js backend. The supplied project details focus on catalogue APIs, role-based administration, and media storage integrations.",
      problemStatement:
        "A music library needs structured artist and album data, controlled administrative operations, and a way to connect catalogue records with stored audio and image files.",
      architecture: [
        {
          label: "Client",
          detail: "React.js provides the application interface.",
        },
        {
          label: "API and data",
          detail:
            "Node.js and Express.js provide REST APIs backed by MongoDB, including aggregation for catalogue data.",
        },
        {
          label: "Media and identity",
          detail:
            "Cloudinary integrates audio and image storage, while JWT supports authenticated access and role-based administration.",
        },
      ],
      implementedFeatures: [
        "Music library REST APIs",
        "Artist and album management",
        "Role-based administration",
        "Audio and image storage integration",
        "Secure authentication",
        "MongoDB aggregation",
      ],
      securityAndAuthorization: [
        "JWT-based authentication protects signed-in features.",
        "Administrative actions are separated through role-based access.",
      ],
      technicalChallenges: [
        "Combining catalogue records through MongoDB aggregation.",
        "Connecting media storage with artist and album management workflows.",
        "Keeping administrative operations behind role-based authorization.",
      ],
      currentDevelopmentStatus:
        "The current project status was not supplied; this case study makes no completion or deployment claim.",
    },
  },
  {
    id: "imagify",
    name: "Imagify — AI Image Generator",
    description:
      "A full-stack project integrating an external text-to-image API with protected user flows, prompt history, and image storage.",
    priority: "standard",
    status: "Not specified",
    screenshots: [],
    liveDemoUrl: null,
    githubUrl: "https://github.com/Mahi-06-24/Imagify-",
    caseStudyUrl: "/projects/imagify/",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "OpenAI API",
      "JWT",
      "Cloudinary",
    ],
    keyFeatures: [
      "Text-to-image generation API integration",
      "User authentication and prompt history",
      "MongoDB schema design",
      "Image storage",
      "Protected backend APIs",
    ],
    caseStudy: {
      overview:
        "Imagify is a full-stack application project that connects a text-to-image workflow to an external AI API. The work described here is API integration; it does not include training or developing an AI model.",
      problemStatement:
        "The application connects a user prompt workflow with authenticated backend requests, prompt history, and storage for generated image files.",
      architecture: [
        {
          label: "Client",
          detail: "React.js provides the prompt and image-generation interface.",
        },
        {
          label: "API and persistence",
          detail:
            "Node.js and Express.js handle protected backend APIs, with MongoDB supporting application records and prompt history.",
        },
        {
          label: "External services",
          detail:
            "The OpenAI API is integrated for text-to-image generation, and Cloudinary is used for image storage.",
        },
      ],
      implementedFeatures: [
        "Text-to-image generation API integration",
        "User authentication",
        "Prompt history",
        "MongoDB schema design",
        "Image storage",
        "Protected backend APIs",
      ],
      securityAndAuthorization: [
        "JWT authentication supports signed-in user flows.",
        "Backend API routes are protected for authenticated access.",
      ],
      technicalChallenges: [
        "Integrating an external image-generation API into an authenticated application workflow.",
        "Associating prompt history and stored image files with application records.",
        "Keeping backend generation and storage operations behind protected routes.",
      ],
      currentDevelopmentStatus:
        "The current project status was not supplied; this case study makes no completion or deployment claim.",
    },
  },
];
