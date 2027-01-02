/** The words on the home page. The pictures are in components/story-scenes.tsx. */

export const EMAIL = "bhanuprakashr129@gmail.com";
export const GITHUB_URL = "https://github.com/BhanuPrakash056";
export const LINKEDIN_URL = "https://linkedin.com/in/bhanuprakash-r";
export const CONTACT_FORM_URL =
  "https://tropical-nitrogen-82b.notion.site/3860cebcf1b1801eb45af28d107ba0b3";

export const JOB_TITLE = "Senior Platform Engineer";
export const EMPLOYER = "Elanco";

export type Tone = "green" | "sun" | "mint" | "pink" | "ink" | "red" | "white";

export type SceneId =
  | "university"
  | "onboarding"
  | "releases"
  | "dashboard"
  | "portal"
  | "migration"
  | "agents";

export interface Chapter {
  scene: SceneId;
  tone: Tone;
  when: string;
  title: string;
  text: string;
  /** What it was built with */
  tech?: string[];
}

/** Oldest first. Each chapter has a picture with the same id. */
export const CHAPTERS: Chapter[] = [
  {
    scene: "university",
    tone: "sun",
    when: "Where it began",
    title: "I started at REVA University.",
    text: "I studied computer science in Bengaluru and got hooked on blockchain. I built projects on an Ethereum testnet and, at the REVA Hack hackathon, made my own Reva Coin.",
  },
  {
    scene: "onboarding",
    tone: "pink",
    when: "2022, software intern at BETSOL",
    title: "Then I built an onboarding platform.",
    text: "New joiners’ documents were checked by hand, email by email. I designed and built the software that replaced that, mostly in the back end: the API, database and login.",
    tech: ["React", "Chakra UI", "Node.js", "Express", "Postgres", "AWS S3"],
  },
  {
    scene: "releases",
    tone: "mint",
    when: "2023, intern at Tiramisu",
    title: "Then I cut releases from hours to minutes.",
    text: "First, I moved their apps to Vue\u00a03 and Nuxt\u00a03. Then I took on releases. Each one was built and deployed by hand, so I made a CI/CD pipeline that does it all. I learned load testing with Locust there too.",
    tech: ["Vue 3", "Nuxt 3", "CI/CD", "GitHub Actions", "Locust"],
  },
  {
    scene: "dashboard",
    tone: "white",
    when: "2023, trainee at Elanco",
    title: "Then I became the go-to person.",
    text: "As a trainee, I was the single point of contact for an internal dashboard that pulled three systems into one view of app and pipeline health. I designed its architecture, and learned how to get the right access in a big company.",
    tech: ["Next.js", "Node.js"],
  },
  {
    scene: "portal",
    tone: "green",
    when: "2024, still a trainee at Elanco",
    title: "Then I learned what good docs are worth.",
    text: "My main project was the developer portal. I looked after the old one and its analytics, then helped create a new one. I tried tool after tool, and saw how much time good documentation saves.",
    tech: ["Fumadocs", "Storybook", "Docusaurus", "Algolia"],
  },
  {
    scene: "migration",
    tone: "sun",
    when: "2024 to 2026, engineer at Elanco",
    title: "Next came moving day. Zero errors.",
    text: "The platform grew from one business to four in a year. Then we replaced the old system, on a fixed date.",
  },
  {
    scene: "agents",
    tone: "ink",
    when: `Now, ${JOB_TITLE} at ${EMPLOYER}`,
    title: "Now I build the agents.",
    text: "One picks up a security alert, upgrades the package and runs the tests.",
  },
];

export const HACKATHON = {
  label: "Hackathon winner",
  title: "What if a ticket could finish itself?",
  text: "That was my idea: AI skills that take a ticket all the way to a pull request. I led the architecture, we won, and I presented it at a company town hall.",
  steps: ["Ticket", "AI skills", "Pull request"],
  tech: ["GitHub Copilot CLI", "Agent skills", "MCP", "Linear"],
};

export type GlyphId = "steps" | "four" | "bars" | "loop" | "gate" | "flip";

export interface Project {
  title: string;
  description: string;
  tech: string[];
  tone: Tone;
  glyph: GlyphId;
}

export const PROJECTS: Project[] = [
  {
    title: "Security remediation agent",
    description:
      "Picks up a vulnerability alert, upgrades the package and runs the tests.",
    tech: ["AI agents", "GitHub"],
    tone: "green",
    glyph: "steps",
  },
  {
    title: "Enrollment platform",
    description:
      "One platform for four business verticals, with a zero-error move off a legacy system.",
    tech: ["Next.js", "Cloud Run", "Cloud SQL"],
    tone: "sun",
    glyph: "four",
  },
  {
    title: "Monitoring dashboard",
    description: "Live analytics over WebSockets and Redis.",
    tech: ["React", "Node.js", "Redis"],
    tone: "mint",
    glyph: "bars",
  },
  {
    title: "CI/CD framework",
    description:
      "AWS infrastructure from code, with drift detection and automatic rollback.",
    tech: ["Terraform", "GitHub Actions"],
    tone: "pink",
    glyph: "loop",
  },
  {
    title: "API gateway",
    description:
      "GraphQL and REST behind one door, with caching and rate limits.",
    tech: ["GraphQL", "Redis", "AWS ECS"],
    tone: "ink",
    glyph: "gate",
  },
  {
    title: "Vue 3 migration toolkit",
    description:
      "Moves Vue 2 and Nuxt 2 apps to the current versions, then load tests them.",
    tech: ["Vue 3", "Nuxt 3", "Locust"],
    tone: "red",
    glyph: "flip",
  },
];

/** One piece of work in a job */
export interface Work {
  title: string;
  text: string;
  tech?: string[];
}

export interface Role {
  id: string;
  title: string;
  company: string;
  period: string;
  tone: Tone;
  /** The one thing to remember about the job, set very large. */
  lead: string;
  work: Work[];
}

/** Newest first. */
export const ROLES: Role[] = [
  {
    id: "platform",
    title: JOB_TITLE,
    company: EMPLOYER,
    period: "Nov 2026 to now",
    tone: "green",
    lead: "AI agents and shared tooling.",
    work: [
      {
        title: "AI plugin marketplace",
        text: "Co-created the repository behind an internal marketplace that shares AI skills and agents across engineering. Teams opt in and take what they need.",
        tech: ["Agent skills", "MCP", "GitHub Copilot"],
      },
      {
        title: "Updates that run themselves",
        text: "Built the agentic workflow that keeps the marketplace up to date.",
      },
      {
        title: "Security agent",
        text: "Co-built and piloted an agent that picks up a vulnerability alert, upgrades the package and runs the tests.",
        tech: ["AI agents", "GitHub"],
      },
      {
        title: "Agents on one standard",
        text: "Moved existing agents from an older editor format to the Plugins 1.0 standard.",
      },
    ],
  },
  {
    id: "senior",
    title: "Senior Software Engineer I",
    company: "Elanco",
    period: "Apr to Oct 2026",
    tone: "red",
    lead: "Zero errors on moving day.",
    work: [
      {
        title: "Replacing the old system",
        text: "Delivered the re-enrollment module that replaced a legacy system. The final production migration ran on a fixed date, with zero errors.",
        tech: ["Next.js", "Node.js", "Cloud Run", "Cloud SQL"],
      },
      {
        title: "Flexible enrollment",
        text: "Led a configurable flow that lets the sales team choose the right forms for each account.",
      },
      {
        title: "Node.js upgrade",
        text: "Moved Cloud Run services from Node.js 20 to 22 five months early, then prompted other teams to do the same.",
        tech: ["Node.js", "Cloud Run"],
      },
      {
        title: "Test automation",
        text: "Started automated testing for a core user flow, and helped set the platform’s first test benchmark.",
        tech: ["Playwright"],
      },
      {
        title: "Innovation Lab and mentoring",
        text: "Co-owned the IT Innovation Lab, and mentored two interns until they delivered features on their own.",
      },
      {
        title: "A level skipped",
        text: "Promoted directly from Software Engineer I, past the intermediate level.",
      },
    ],
  },
  {
    id: "engineer",
    title: "Software Engineer I",
    company: "Elanco",
    period: "Oct 2024 to Mar 2026",
    tone: "sun",
    lead: "From one business vertical to four.",
    work: [
      {
        title: "One platform, four businesses",
        text: "Joined a five-person engineering group, and helped take an enrollment platform from one business vertical to four within a year.",
        tech: ["Next.js", "Node.js"],
      },
      {
        title: "Business-led enrollment",
        text: "Built a new enrollment flow from scratch, so that the business can enroll customers too. Before, customers could only enroll themselves.",
      },
      {
        title: "Code reviews and mentoring",
        text: "Reviewed code and mentored junior developers.",
      },
    ],
  },
  {
    id: "trainee",
    title: "Trainee Engineer",
    company: "Elanco",
    period: "Oct 2023 to Sep 2024",
    tone: "ink",
    lead: "Internal tools, from dashboards to docs.",
    work: [
      {
        title: "Internal dashboard",
        text: "Single point of contact for a dashboard that pulled monitoring and logs from three systems into one place. It showed app health, pipeline health and who the customers were. Designed the architecture, and worked out how to get the right permissions and access in a large organization.",
        tech: ["Next.js", "Node.js"],
      },
      {
        title: "Customer satisfaction (CSAT) bot",
        text: "Built a Microsoft Teams bot that collects customer feedback in the chat, in a group of three developers with a product manager.",
        tech: ["Microsoft Teams", "Power Automate", "Azure Functions"],
      },
      {
        title: "Developer portal",
        text: "Maintained the internal developer portal and added new features to it.",
      },
      {
        title: "Portal analytics",
        text: "The main person for the portal’s analytics, in both Google’s and Microsoft’s tools.",
        tech: ["Google Analytics", "Microsoft analytics"],
      },
      {
        title: "New developer portal",
        text: "Helped create the portal’s replacement, with a new UI and UX, in a team of three. Learned how a large organization looks after its documentation, and how much time good documentation saves.",
        tech: ["Fumadocs"],
      },
      {
        title: "Documentation and search trials",
        text: "Built many proofs of concept to compare documentation tools and kinds of search.",
        tech: ["Storybook", "Fumadocs", "Docusaurus", "Algolia"],
      },
      {
        title: "Translation tool",
        text: "Worked on the company’s internal translation tool, which is built on Google’s translation service.",
      },
    ],
  },
  {
    id: "tiramisu",
    title: "Software Engineer Intern",
    company: "Tiramisu New Media Solutions, internship",
    period: "Jul to Oct 2023",
    tone: "mint",
    lead: "Releases cut from hours to minutes.",
    work: [
      {
        title: "Vue 3 and Nuxt 3",
        text: "Moved several apps from Vue 2 and Nuxt 2 to Vue 3 and Nuxt 3.",
        tech: ["Vue 3", "Nuxt 3"],
      },
      {
        title: "CI/CD pipeline",
        text: "Builds and deployments were completely manual. Built a pipeline that takes a release to production with no manual steps, which cut releases from hours to minutes.",
        tech: ["GitHub Actions"],
      },
      {
        title: "Load testing",
        text: "Learned load testing, ran it on the apps and fixed the bottlenecks it found.",
        tech: ["Locust"],
      },
      {
        title: "PHP back end",
        text: "Later helped on a PHP back end.",
        tech: ["PHP", "Postgres"],
      },
    ],
  },
  {
    id: "betsol",
    title: "Software Engineer Trainee",
    company: "BETSOL, internship",
    period: "Jun to Jul 2022",
    tone: "pink",
    lead: "An onboarding platform, built from scratch.",
    work: [
      {
        title: "Onboarding platform",
        text: "New joiners’ documents used to be checked by hand, over many emails. Designed and built the full-stack platform that replaced that: joiners upload them, and HR checks and approves them in the same place.",
      },
      {
        title: "Back end",
        text: "Most of the work. Designed the API and the database, and stored the documents in an AWS bucket.",
        tech: ["Node.js", "Express", "Postgres", "AWS S3"],
      },
      {
        title: "Sign-in and security",
        text: "Built sign-in into the system, with salted password hashing.",
      },
      {
        title: "Front end",
        text: "Built the screens for joiners and HR.",
        tech: ["React", "Chakra UI"],
      },
    ],
  },
];

export const EDUCATION = {
  degree: "BTech, Computer Science and Engineering",
  school: "REVA University, Bengaluru",
};

/** Each row drifts sideways on scroll. */
export const SKILL_ROWS = [
  ["React", "Next.js", "TypeScript", "Vue 3", "Node.js", "PostgreSQL"],
  ["Google Cloud", "AWS", "Terraform", "Docker", "CI/CD", "Playwright"],
  ["GitHub Copilot", "MCP", "Agent Skills", "Google ADK"],
];

export const CERTIFICATIONS = [
  { short: "RHCSA", name: "Red Hat Certified System Administrator" },
  { short: "Azure", name: "Microsoft Azure Fundamentals" },
  { short: "AWS", name: "AWS Cloud Practitioner" },
];
