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
  | "team"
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
    scene: "team",
    tone: "white",
    when: "2023, trainee at Elanco",
    title: "Then a team of four became just me.",
    text: "We were building a dashboard. I finished it on my own.",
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

export interface Role {
  id: string;
  title: string;
  company: string;
  period: string;
  tone: Tone;
  /** The one thing to remember about the job, set very large. */
  lead: string;
  highlights: string[];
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
    highlights: [
      "Build AI agents and shared tooling on the enterprise AI platform team.",
      "Co-created the repository behind an internal AI plugin marketplace, and the agentic workflow that keeps it updated.",
      "Co-built and piloted a security agent that upgrades vulnerable packages and runs the tests.",
    ],
  },
  {
    id: "senior",
    title: "Senior Software Engineer I",
    company: "Elanco",
    period: "Apr to Oct 2026",
    tone: "red",
    lead: "Zero errors on moving day.",
    highlights: [
      "Promoted directly from Software Engineer I, skipping the intermediate level.",
      "Delivered the re-enrollment module that replaced a legacy system, with zero errors in the final migration.",
      "Moved Cloud Run services from Node.js 20 to 22 five months early.",
      "Started Playwright test automation for a core user flow.",
      "Co-owned the IT Innovation Lab and mentored two interns to independent delivery.",
    ],
  },
  {
    id: "engineer",
    title: "Software Engineer I",
    company: "Elanco",
    period: "Oct 2024 to Apr 2026",
    tone: "sun",
    lead: "From one business vertical to four.",
    highlights: [
      "Helped expand an enrollment platform from one business vertical to four within a year.",
      "Built its business-led enrollment flow from scratch.",
      "Automated CI/CD pipelines and infrastructure with Terraform.",
    ],
  },
  {
    id: "trainee",
    title: "Trainee Engineer",
    company: "Elanco",
    period: "Oct 2023 to Oct 2024",
    tone: "ink",
    lead: "A four-person project, delivered alone.",
    highlights: [
      "Delivered an internal metrics dashboard end to end as sole developer, after a four-person project was reduced to one.",
      "Built a new internal developer portal, including its UI and UX, in a three-person team.",
    ],
  },
  {
    id: "tiramisu",
    title: "Software Engineer Intern",
    company: "Tiramisu New Media Solutions, internship",
    period: "Jul to Oct 2023",
    tone: "mint",
    lead: "Releases cut from hours to minutes.",
    highlights: [
      "Moved several apps from Vue 2 and Nuxt 2 to Vue 3 and Nuxt 3.",
      "Replaced manual builds and deployments with a CI/CD pipeline in GitHub Actions, which cut releases from hours to minutes.",
      "Learned load testing with Locust and fixed the bottlenecks it found. Later helped on a PHP back end with Postgres.",
    ],
  },
  {
    id: "betsol",
    title: "Software Engineer Trainee",
    company: "BETSOL, internship",
    period: "Jun to Jul 2022",
    tone: "pink",
    lead: "An onboarding platform, built from scratch.",
    highlights: [
      "Designed and built a full-stack portal that took document checks out of email. New joiners upload, and HR approves.",
      "Most of the work was the back end: the API in Node.js and Express, the Postgres database, and sign-in with salted password hashing.",
      "Built the screens for joiners and HR in React and Chakra UI, and stored the documents in an AWS bucket.",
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
