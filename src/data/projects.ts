export type ProjectCategory = "Websites" | "SaaS" | "AI" | "Booking" | "Online Stores";

export type ProjectStatus = "Live" | "Paused" | "In Progress" | "Prototype" | "Foundation";

export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
};

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory[];
  type: string;
  description: string;
  status: ProjectStatus;
  tags: string[];
  highlights: string[];
  image?: ProjectImage;
  liveUrl?: string;
};

export const projectCategories = [
  "All",
  "Websites",
  "SaaS",
  "AI",
  "Booking",
  "Online Stores",
] as const;

/** Order matters: the home page shows the first three large and the next three small. */
export const portfolioProjects: Project[] = [
  {
    slug: "kstts",
    name: "KSTTS Digital Solutions",
    category: ["Websites"],
    type: "Bilingual agency website",
    description:
      "The website of the studio I founded. Its pages exist in Urdu and English, and the content, packages and portfolio are managed from its own admin panel.",
    status: "Live",
    tags: ["Next.js", "TypeScript", "Urdu RTL", "GA4", "Playwright"],
    highlights: [
      "Urdu by default, English at its own address",
      "Content managed from an admin panel",
      "Analytics only after the visitor agrees",
    ],
    image: {
      src: "/projects/kstts-home.webp",
      alt: "KSTTS Digital Solutions home page in English",
      caption: "The English home page.",
    },
    liveUrl: "https://webs.kstts.com/en/",
  },
  {
    slug: "autoseo",
    name: "AIBISORA",
    category: ["AI", "SaaS"],
    type: "AI growth workspace",
    description:
      "An AI workspace for YouTube channels and business websites. It reviews what you already publish, prepares improvements and waits for your approval before anything changes.",
    status: "Live",
    tags: ["Next.js", "TypeScript", "Supabase", "Claude", "Gemini"],
    highlights: [
      "The owner approves each change",
      "Several AI providers behind one gateway",
      "More than 1,600 automated tests",
    ],
    image: {
      src: "/projects/aibisora-home.webp",
      alt: "AIBISORA home page with a preview of its approval workspace",
      caption: "The public home page.",
    },
    liveUrl: "https://www.aibisora.com/",
  },
  {
    slug: "ksts",
    name: "KSTTS Booking Platform",
    category: ["Booking", "SaaS"],
    type: "Multi-company booking platform",
    description:
      "A platform where many transport companies sell seats from one shared inventory. It grew from bus tickets into seven engines, including hotels, car rental and online shops.",
    status: "Paused",
    tags: ["Next.js", "PostgreSQL", "Prisma", "Supabase", "Vitest"],
    highlights: [
      "Seats locked while a booking is made",
      "Separate panels for each role",
      "Seven business engines in one codebase",
    ],
    image: {
      src: "/projects/booking-home.webp",
      alt: "KSTTS booking platform home page with a bus search form",
      caption: "The bus marketplace, before the public site was paused.",
    },
  },
  {
    slug: "rent-a-car",
    name: "Rent a Car SaaS",
    category: ["SaaS", "Booking"],
    type: "Car rental platform",
    description:
      "Gives each car rental company its own website and admin panel. The database itself refuses to book the same car twice for the same dates.",
    status: "In Progress",
    tags: ["Next.js", "Supabase", "PostgreSQL", "Zod"],
    highlights: [
      "Double bookings blocked by the database",
      "English, Urdu and Arabic websites",
      "Bookings, calendar, drivers and reports",
    ],
    image: {
      src: "/projects/rent-a-car-website.webp",
      alt: "Demo car rental website with a showroom photo and an enquiry form",
      caption: "A demo company website made with the platform.",
    },
  },
  {
    slug: "islamic-maktaba",
    name: "Islamic Maktaba",
    category: ["Online Stores", "SaaS"],
    type: "Bookstore platform",
    description:
      "A platform for Islamic bookstores and publishers, with a catalogue built around authors, publishers, editions and languages instead of generic products.",
    status: "In Progress",
    tags: ["Next.js", "Supabase", "PostgreSQL", "Urdu RTL"],
    highlights: [
      "Catalogue made for books",
      "CSV import and export",
      "Stock history for each store",
    ],
    image: {
      src: "/projects/maktaba-home.webp",
      alt: "Islamic Maktaba storefront with illustrated book covers",
      caption: "The storefront, with illustrative covers.",
    },
  },
  {
    slug: "tech-store",
    name: "KSTTS Tech Store",
    category: ["Online Stores"],
    type: "Reusable store catalogue",
    description:
      "A white-label catalogue for computer and hardware shops. The same base was then adapted for a clothing store.",
    status: "Prototype",
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    highlights: [
      "One base, rebranded for each shop",
      "Search, categories and filters",
      "Customers enquire directly with the shop",
    ],
    image: {
      src: "/projects/tech-store-home.webp",
      alt: "KSTTS Tech Store home page showing a laptop and a desktop computer",
      caption: "The storefront design.",
    },
  },
  {
    slug: "uaios",
    name: "UAIBOS",
    category: ["AI", "SaaS"],
    type: "Business operating system",
    description:
      "A modular foundation for a business system with roles, permissions and structured data, designed so AI features can be added module by module.",
    status: "Foundation",
    tags: ["Next.js", "PostgreSQL", "Prisma", "Architecture"],
    highlights: [
      "Modular structure",
      "Authorization foundation",
      "Planned AI features kept separate",
    ],
  },
];
