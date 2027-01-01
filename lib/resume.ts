/**
 * The content of the home page. Work is sorted into three lines, drawn in the
 * same colours on the route map, the project lists and the skills.
 */
export type Line = "web" | "cloud" | "ai";

export const LINES: { id: Line; name: string }[] = [
  { id: "web", name: "Web platforms" },
  { id: "cloud", name: "Cloud and delivery" },
  { id: "ai", name: "AI and agents" },
];

export const EMAIL = "bp71712@gmail.com";
export const GITHUB_URL = "https://github.com/BhanuPrakash056";
export const LINKEDIN_URL = "https://linkedin.com/in/bhanuprakash-r";
export const CONTACT_FORM_URL =
  "https://tropical-nitrogen-82b.notion.site/3860cebcf1b1801eb45af28d107ba0b3";

export interface Role {
  id: string;
  title: string;
  company: string;
  period: string;
  /** Short forms for the route map. */
  stop: { title: string; place: string };
  /** True when the role is on the AI line as well as web and cloud. */
  ai?: boolean;
  highlights: string[];
  more: string[];
}

/** Newest first. */
export const ROLES: Role[] = [
  {
    id: "platform",
    title: "Senior Engineer, Platform Engineering",
    company: "Elanco",
    period: "Nov 2026 to now",
    stop: { title: "Senior Engineer, Platform", place: "Elanco, Nov 2026" },
    ai: true,
    highlights: [
      "Build AI agents and shared developer tooling as part of the enterprise AI platform team.",
      "Co-created the central plugin repository behind an internal AI plugin marketplace, and the agentic workflow that keeps it updated.",
      "Co-built and piloted a security agent that picks up vulnerability alerts, upgrades the package and runs the tests.",
    ],
    more: [
      "Migrated existing agents from a legacy editor format to the Plugins 1.0 standard.",
    ],
  },
  {
    id: "senior",
    title: "Senior Software Engineer I",
    company: "Elanco",
    period: "Apr to Oct 2026",
    stop: { title: "Senior Software Engineer I", place: "Elanco, Apr 2026" },
    highlights: [
      "Promoted directly from Software Engineer I, skipping the intermediate level.",
      "Delivered the re-enrollment module that replaced a legacy system. The final production migration ran with zero errors on a fixed deadline.",
      "Completed the Node.js 20 to 22 migration on Cloud Run five months early, then prompted other teams to do the same.",
    ],
    more: [
      "Led a configurable enrollment flow that lets sales teams choose the right forms for each account.",
      "Started Playwright test automation for a core user flow and helped set the platform's first test benchmark.",
      "Co-owned the IT Innovation Lab and mentored two interns to independent delivery.",
    ],
  },
  {
    id: "engineer",
    title: "Software Engineer I",
    company: "Elanco",
    period: "Oct 2024 to Apr 2026",
    stop: { title: "Software Engineer I", place: "Elanco, 2024" },
    highlights: [
      "Helped expand an enrollment platform from one business vertical to four within a year.",
      "Built its business-led enrollment flow from scratch.",
      "Automated CI/CD pipelines and infrastructure with Terraform, cutting deployment time by 30%.",
    ],
    more: [
      "Led full-stack development of enterprise applications serving thousands of users globally.",
      "Architected microservices with Node.js and React, improving application performance by 40% through code optimization and caching.",
      "Worked with cross-functional teams to deliver features while maintaining 99.9% uptime.",
      "Mentored junior developers and reviewed code.",
    ],
  },
  {
    id: "trainee",
    title: "Trainee Engineer",
    company: "Elanco",
    period: "Oct 2023 to Oct 2024",
    stop: { title: "Trainee Engineer", place: "Elanco, 2023" },
    highlights: [
      "Delivered an internal metrics dashboard end to end as sole developer, after a four-person project was reduced to one.",
      "Built a new internal developer portal from scratch, including its UI and UX, in a three-person platform team.",
    ],
    more: [
      "Developed production applications with Next.js and server-side rendering, improving page load times by 50%.",
      "Designed REST APIs and PostgreSQL schemas, and optimized their queries.",
      "Worked with AWS services including EC2, S3, Lambda and RDS.",
      "Containerized applications with Docker and Docker Compose.",
    ],
  },
  {
    id: "tiramisu",
    title: "Software Engineer Intern",
    company: "Tiramisu New Media Solutions",
    period: "Jul to Oct 2023",
    stop: {
      title: "Software Engineer Intern",
      place: "Tiramisu New Media, 2023",
    },
    highlights: [
      "Led the migration of multiple legacy apps from Vue 2 and Nuxt 2 to Vue 3 and Nuxt 3.",
      "Set up GitHub Actions pipelines that cut deployments from hours to minutes.",
    ],
    more: [
      "Ran load tests with Locust and fixed bottlenecks, improving response time by 35%.",
      "Built responsive UI components with the design team.",
      "Documented the migration for future teams.",
    ],
  },
  {
    id: "betsol",
    title: "Software Engineer Trainee",
    company: "BETSOL",
    period: "Jun to Jul 2022",
    stop: { title: "Software Engineer Trainee", place: "BETSOL, 2022" },
    highlights: [
      "Built an employee onboarding portal from scratch with React, Node.js and PostgreSQL, for 100+ new employees.",
      "Connected AWS for email notifications, document storage and serverless jobs.",
    ],
    more: [
      "Implemented JWT authentication and role-based access control.",
      "Built REST APIs with error handling and input validation.",
      "Created responsive, accessible components following Material-UI.",
    ],
  },
];

export interface Project {
  title: string;
  description: string;
  tech: string;
  wide?: boolean;
  link?: { label: string; href: string };
}

export const PROJECTS: Record<Line, Project[]> = {
  ai: [
    {
      title: "Security remediation agent",
      description:
        "A pilot agent that picks up GitHub vulnerability alerts, upgrades the affected package and runs the test suite to move the fix forward.",
      tech: "AI agents, GitHub, automated testing",
    },
  ],
  web: [
    {
      title: "Multi-vertical enrollment platform",
      description:
        "Grew from one business vertical to four within a year, with business-led enrollment and a zero-error migration off a legacy system.",
      tech: "Next.js, React, Cloud Run, Cloud SQL, Playwright",
      wide: true,
    },
    {
      title: "Enterprise monitoring dashboard",
      description:
        "Real-time analytics with live updates over WebSockets and Redis.",
      tech: "React, Node.js, Redis, PostgreSQL, AWS",
    },
    {
      title: "Employee onboarding portal",
      description:
        "Secure sign-in, role-based access, email notifications and document storage.",
      tech: "React, Node.js, PostgreSQL, AWS",
    },
    {
      title: "Vue 3 migration toolkit",
      description:
        "Tooling that moves Vue 2 and Nuxt 2 apps to Vue 3 and Nuxt 3, checked with load tests.",
      tech: "Vue 3, Nuxt 3, TypeScript, Vite, Locust",
    },
    {
      title: "This website",
      description: "A static site with a blog, written in TypeScript.",
      tech: "Next.js, Tailwind CSS, MDX",
      link: {
        label: "See the code",
        href: "https://github.com/BhanuPrakash056/portfolio-website-bhanu",
      },
    },
  ],
  cloud: [
    {
      title: "CI/CD automation framework",
      description:
        "Provisions AWS infrastructure from code, with drift detection and automatic rollback.",
      tech: "Terraform, GitHub Actions, AWS, Docker",
      wide: true,
    },
    {
      title: "Scalable API gateway",
      description:
        "One gateway for GraphQL and REST, with rate limiting, caching and circuit breakers.",
      tech: "Node.js, GraphQL, Redis, Docker, AWS ECS",
    },
  ],
};

export const SKILLS: Record<Line, { name: string; items: string }[]> = {
  ai: [
    {
      name: "Agents",
      items:
        "GitHub Copilot, MCP, Agent Skills, Google ADK, agentic workflows",
    },
  ],
  web: [
    {
      name: "Frontend",
      items: "React, Next.js, Vue 3, Nuxt 3, TypeScript, Tailwind CSS",
    },
    {
      name: "Backend",
      items:
        "Node.js, Express, REST APIs, GraphQL, WebSockets, authentication",
    },
    {
      name: "Data",
      items: "PostgreSQL, MongoDB, Redis, Prisma, query optimization",
    },
  ],
  cloud: [
    {
      name: "Cloud",
      items: "Google Cloud, Cloud Run, Cloud SQL, AWS, S3, SES",
    },
    {
      name: "Delivery",
      items: "Terraform, Docker, CI/CD, Git, GitHub, Linux, RHEL",
    },
    {
      name: "Testing and security",
      items: "Playwright, Jest, Locust, API security",
    },
  ],
};

export const CERTIFICATIONS = [
  { name: "Red Hat Certified System Administrator", detail: "RHCSA, EX200" },
  { name: "Azure Fundamentals", detail: "Microsoft" },
  { name: "Cloud Practitioner", detail: "AWS" },
];
