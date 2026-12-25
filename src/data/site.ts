import {
  Bot,
  CalendarCheck,
  Database,
  Languages,
  Layers3,
  LayoutDashboard,
  Search,
  ShoppingBag,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  name: "Bilal Ahmed",
  role: "Full-Stack Developer & SaaS Builder",
  intro:
    "Booking platforms, online stores, AI tools and websites in English and Urdu. I take them from the first idea to a working product.",
  upworkUrl: process.env.NEXT_PUBLIC_UPWORK_URL ?? "",
  githubUrl: process.env.NEXT_PUBLIC_GITHUB_URL ?? "",
  linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
};

export type Service = {
  title: string;
  text: string;
  icon: LucideIcon;
};

/** The home page shows the first six; the services page shows all of them. */
export const services: Service[] = [
  {
    title: "Business websites",
    text: "Fast websites that explain what you do, work well on phones and lead visitors to contact you.",
    icon: LayoutDashboard,
  },
  {
    title: "Urdu and English sites",
    text: "One website in both languages, with a proper right to left layout and pages search engines can read.",
    icon: Languages,
  },
  {
    title: "Booking platforms",
    text: "Seats, cars, rooms or appointments, with rules that stop the same slot from being sold twice.",
    icon: CalendarCheck,
  },
  {
    title: "SaaS products",
    text: "One system for many customers, each with separate data, roles, packages and its own address.",
    icon: Layers3,
  },
  {
    title: "Online stores",
    text: "Catalogues with search, categories and stock, connected to the way your shop already sells.",
    icon: ShoppingBag,
  },
  {
    title: "AI features",
    text: "AI that drafts, reviews or suggests inside your product, while a person keeps the final decision.",
    icon: Bot,
  },
  {
    title: "Mobile apps",
    text: "Android and iPhone apps built with Expo and React Native, sharing a backend with your website.",
    icon: Smartphone,
  },
  {
    title: "Databases and APIs",
    text: "PostgreSQL design, access rules and APIs that keep information correct as the business grows.",
    icon: Database,
  },
  {
    title: "SEO and analytics",
    text: "Page titles, structured data, sitemaps, Search Console and Google Analytics with visitor consent.",
    icon: Search,
  },
];

export type SkillGroup = { title: string; skills: string[] };

/** Every item here is used in the code of at least one project on this site. */
export const skillGroups: SkillGroup[] = [
  {
    title: "Interface",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Responsive layouts", "Dark mode"],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "REST APIs",
      "Server Actions",
      "Zod validation",
      "Database transactions",
      "Rate limiting with Redis",
    ],
  },
  {
    title: "Database",
    skills: [
      "PostgreSQL",
      "Supabase",
      "Prisma",
      "Row level security",
      "SQL migrations",
      "Exclusion constraints",
    ],
  },
  {
    title: "AI",
    skills: [
      "Claude",
      "Gemini",
      "Groq",
      "Mistral",
      "Approval workflows",
      "Output checks",
      "Usage and cost tracking",
    ],
  },
  {
    title: "SaaS",
    skills: [
      "Multi-tenant data",
      "Roles and permissions",
      "Subscription packages",
      "Subdomains per customer",
      "Audit logs",
    ],
  },
  {
    title: "Languages and layout",
    skills: [
      "Urdu and Arabic right to left",
      "Nastaliq and Naskh type",
      "Language routing",
      "hreflang",
    ],
  },
  {
    title: "SEO and analytics",
    skills: [
      "Structured data",
      "Sitemaps",
      "IndexNow",
      "Search Console",
      "Google Analytics 4",
      "Consent handling",
    ],
  },
  {
    title: "Mobile",
    skills: ["React Native", "Expo", "Installable web apps"],
  },
  {
    title: "Testing and release",
    skills: ["Playwright", "Vitest", "Node test runner", "Git and GitHub", "Vercel"],
  },
];

export const developmentProcess = [
  ["01", "Discover", "Understand the business, users, goals, constraints, and success criteria."],
  [
    "02",
    "Plan",
    "Turn requirements into a clear scope, information architecture, and implementation plan.",
  ],
  [
    "03",
    "Architect",
    "Choose the right application, database, API, security, and scalability patterns.",
  ],
  ["04", "Build", "Develop the product in focused, testable increments with reusable components."],
  [
    "05",
    "Test",
    "Verify functionality, responsive behavior, accessibility, edge cases, and performance.",
  ],
  [
    "06",
    "Deploy",
    "Prepare production configuration, deployment, environment variables, and monitoring.",
  ],
  [
    "07",
    "Improve",
    "Iterate based on real usage, feedback, analytics, and evolving business needs.",
  ],
] as const;
