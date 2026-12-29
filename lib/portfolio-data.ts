export type SocialLink = {
  label: string;
  icon: "github" | "linkedin" | "mail" | "resume";
  /** Leave undefined until a verified URL is supplied. */
  href?: string;
};

export type Experience = {
  role: string;
  organisation: string;
  period: string;
  summary: string;
};

export type Project = {
  name: string;
  category: string;
  description: string;
  contributions: string[];
  technologies: string[];
  links?: { label: string; href: string }[];
};

export const portfolio = {
  name: "Abdulkameel Bolatito Amoho",
  title: "Software Engineer",
  summary:
    "Software Engineer with experience building modern web applications across frontend interfaces, backend services, databases, and cloud infrastructure. Focused on maintainable software, reliable APIs, secure authentication systems, and practical deployment solutions.",
  intro: [
    "I build web applications end to end: considered interfaces, dependable APIs, and data layers that stay clear as products grow.",
    "My work leans toward practical infrastructure — containers, Linux servers and cloud deployments — with an emphasis on software that remains maintainable after launch.",
  ],
  links: [
    { label: "GitHub", icon: "github", href: "https://github.com/BOLA02" },
    {
      label: "LinkedIn",
      icon: "linkedin",
      href: "https://www.linkedin.com/in/bolatitoamao",
    },
    { label: "Email", icon: "mail", href: "mailto:kamilamoho2020@gmail.com" },
    {
      label: "Résumé",
      icon: "resume",
      href: "/abdulkmaeel.pdf",
    },
  ] as SocialLink[],
  skills: [
    ["Languages", "JavaScript, TypeScript, SQL"],
    ["Frontend", "React, Next.js, Tailwind CSS"],
    ["State management", "React Query, Zustand"],
    [
      "Backend",
      "Python, Node.js, Express.js, REST APIs, Authentication and Authorization",
    ],
    ["Databases & caching", "SQL, Non-SQL, Redis"],
    ["Cloud & DevOps", "AWS, Docker, Linux, Nginx, GitHub Actions, CI/CD"],
    ["Tools", "Git, GitHub Action"],
  ],
  projects: [
    {
      name: "OyaEat",
      category: "Food ordering & delivery platform",
      description:
        "A multi-sided platform for customers, vendors, riders, and administrators to manage food ordering and delivery workflows.",
      contributions: [
        "Built full-stack workflows with REST APIs and role-aware access.",
        "Implemented Google authentication, vendor onboarding, isolated customer sessions and carts, and database migrations.",
      ],
      technologies: [
        "Next.js",
        "TypeScript",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Prisma",
      ],
      links: [{ label: "Visit website", href: "https://www.oyaeat.com.ng/" }],
    },
    {
      name: "Fantsuam Microfinance",
      category: "Financial management application",
      description:
        "A financial management application integrated with a centralized identity ecosystem.",
      contributions: [
        "Contributed across the Next.js and Express application layers and MySQL integration.",
        "Supported single sign-on integration and isolated Docker deployment behind an Nginx reverse proxy on Linux.",
      ],
      technologies: [
        "Next.js",
        "TypeScript",
        "Node.js",
        "Express",
        "MySQL",
        "Prisma",
        "Docker",
      ],
      links: [{ label: "Visit website", href: "https://www.fantsuam.com.ng/" }],
    },
    {
      name: "Studymate AI",
      category: "AI-powered learning assistant",
      description:
        "A learning assistant that analyzes content to generate structured summaries, flashcards, and quizzes with privacy-conscious local AI processing.",
      contributions: [
        "Built a Chrome extension, API server, and AI-engine workflow for real-time content analysis.",
        "Designed validation around structured learning outputs.",
      ],
      technologies: [
        "TypeScript",
        "Node.js",
        "Express",
        "Zod",
        "Ollama",
        "Chrome Extension",
      ],
    },
    {
      name: "Workspace Booking & Finance System",
      category: "Operations system",
      description:
        "A system for capacity-aware workspace scheduling, revenue and expense tracking, and administrative reporting.",
      contributions: [
        "Implemented scheduling and capacity management workflows.",
        "Built administrative financial views and filtered CSV and JSON export functionality.",
      ],
      technologies: ["React", "Node.js", "Express", "Prisma", "PostgreSQL"],
    },
    {
      name: "ProjectForge",
      category: "Backend & AWS deployment practice",
      description:
        "A practical backend and cloud deployment project focused on dependable application delivery.",
      contributions: [
        "Worked with EC2, RDS PostgreSQL, Linux configuration, Prisma migrations, and application health checks.",
      ],
      technologies: [
        "Node.js",
        "PostgreSQL",
        "Prisma",
        "AWS EC2",
        "AWS RDS",
        "Linux",
      ],
      links: [
        {
          label: "Visit website",
          href: "https://ai-research-gamma-sand.vercel.app/",
        },
      ],
    },
  ] satisfies Project[],
  cloudSummary:
    "Hands-on deployment work across AWS EC2, RDS for PostgreSQL, S3 and IAM, with Docker, Linux server configuration, Nginx reverse proxying and GitHub Actions for repeatable releases.",
  experience: [] as Experience[],
  cloudExperience: [
    "Hands-on deployment work with Amazon EC2, RDS for PostgreSQL, S3, IAM, VPC fundamentals, security groups, and application health checks.",
    "Linux server administration, DNS and HTTPS configuration, and Nginx reverse-proxy setup for deployed applications.",
    "Docker and Docker Compose deployment workflows, database migrations, and isolated application environments.",
    "GitHub Actions and CI/CD concepts for repeatable builds and deployments.",
  ],
  interests: [
    "Reliable web systems",
    "API design",
    "Secure application access",
    "Practical cloud infrastructure",
    "Maintainable developer workflows",
  ],
  education: "Bsc Computer Science, Miva Open University · Expected graduation 2029",
} as const;
