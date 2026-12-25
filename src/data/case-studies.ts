import type { ProjectImage } from "./projects";

export type CaseStudy = {
  slug: string;
  title: string;
  metaTitle: string;
  summary: string;
  overview: string;
  problem: string[];
  solution: string[];
  architecture: string[];
  technologies: string[];
  features: string[];
  challenges: string[];
  statusNote: string;
  gallery?: ProjectImage[];
  roadmap?: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "kstts",
    title: "KSTTS Digital Solutions: one website, two languages",
    metaTitle: "KSTTS Case Study: Urdu & English Website",
    summary:
      "The website of my studio, written for business owners in Pakistan. It opens in Urdu, and every page has an English version at its own address.",
    overview:
      "KSTTS Digital Solutions builds websites, business software, mobile apps and AI automation. Its own website had to explain that clearly to people who prefer Urdu, without giving up the English version that was already in use.",
    problem: [
      "Many business owners in Pakistan prefer to read about a service in Urdu, but the site was only in English.",
      "Urdu runs from right to left, so the layout has to change along with the words.",
      "Packages, projects and texts need regular updates without a developer editing code.",
    ],
    solution: [
      "Urdu is the default at the main address, and English lives under /en/. A switch opens the same page in the other language.",
      "The layout, menus and hero image are arranged separately for each reading direction.",
      "An admin panel edits the content and publishes it to the live site.",
    ],
    architecture: [
      "Each language has its own server-rendered pages, so search engines can read both.",
      "English text is the key for each translation, which makes a missing Urdu entry easy to find.",
      "Analytics loads only after the visitor accepts, and the consent is recorded before the first hit is sent.",
      "Structured data, a sitemap and IndexNow tell search engines about new pages.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Google Analytics 4",
      "Playwright",
      "Vercel",
    ],
    features: [
      "Urdu and English pages with a language switch",
      "Five detailed service pages",
      "Admin panel for packages, projects and texts",
      "WhatsApp enquiry form",
      "Light and dark themes",
      "Installable on a phone",
    ],
    challenges: [
      "Urdu fonts are large. The font loads only on Urdu pages, so English visitors do not pay for it.",
      "The consent notice moved the page when its font arrived. Giving it a system font removed most of that movement.",
      "The hero image is prepared in several sizes, so a phone downloads a small file.",
    ],
    statusNote: "Live at webs.kstts.com.",
    gallery: [
      {
        src: "/projects/kstts-urdu.webp",
        alt: "KSTTS home page in Urdu, laid out from right to left",
        caption: "The same page in Urdu, which is what visitors see first.",
      },
    ],
  },
  {
    slug: "autoseo",
    title: "AIBISORA: AI that asks before it acts",
    metaTitle: "AIBISORA Case Study: AI Growth Workspace",
    summary:
      "An AI workspace that reviews YouTube channels and websites, suggests improvements and leaves the decision with the owner.",
    overview:
      "AIBISORA connects to what a creator or business already publishes. It looks for problems, writes suggestions such as better titles and descriptions, and keeps them in a queue until someone approves them.",
    problem: [
      "AI tools often produce text without knowing what is already on the channel or website.",
      "Automatic publishing is risky when one wrong change can reach every viewer.",
      "Depending on a single AI company makes a product fragile and its cost hard to control.",
    ],
    solution: [
      "Every suggestion starts from the real channel or website, not from an empty prompt.",
      "Suggestions wait in an approval queue, and the owner decides what goes live.",
      "One gateway talks to several AI providers, checks their answers and records what each request costs.",
    ],
    architecture: [
      "A workspace is the boundary for each customer. The server checks the session, the membership and the role before any action.",
      "Separate connectors for Claude, Gemini, Groq and Mistral sit behind the same interface.",
      "Publishing connectors cover YouTube, WordPress, Shopify and custom websites.",
      "Scheduled jobs run in the background and keep their own history.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Claude API",
      "Gemini API",
      "Groq",
      "Mistral",
      "Tailwind CSS",
    ],
    features: [
      "YouTube channel audit",
      "Title, description and tag suggestions",
      "Website SEO crawl and scoring",
      "Approval queue",
      "English and Roman Urdu",
      "Admin panel with usage and AI cost",
    ],
    challenges: [
      "AI answers vary, so each one is checked against rules before the user sees it.",
      "The product does not promise rankings or views. The wording on every public page was kept to what it can show.",
      "A large product changes often, so more than 1,600 automated tests guard its rules.",
    ],
    statusNote: "Live at aibisora.com with monthly plans. Accounts are activated by the team.",
    gallery: [
      {
        src: "/projects/aibisora-pricing.webp",
        alt: "AIBISORA pricing page with a month selector",
        caption: "The pricing page, where a customer picks between 1 and 12 months.",
      },
    ],
  },
  {
    slug: "ksts",
    title: "KSTTS Booking Platform: many companies, one seat inventory",
    metaTitle: "KSTTS Booking Platform Case Study",
    summary:
      "A booking platform for transport companies that sell through offices, agents and their own websites, all from the same seats.",
    overview:
      "The project began as bus ticketing for several companies. The same foundation later grew into seven engines: bus tickets, bus rental, car rental, seat booking, hotels, online shops and business websites.",
    problem: [
      "When each office keeps its own list, two people can sell the same seat.",
      "Companies share one platform but must never see each other's bookings.",
      "Agents, office staff, company owners and passengers each need a different view.",
    ],
    solution: [
      "All channels sell from one inventory, and a trip is locked in the database while a booking is made.",
      "Each company's data is kept apart, and tests check that one company cannot reach another's.",
      "Every role has its own panel with only the actions it needs.",
    ],
    architecture: [
      "Next.js application with PostgreSQL, reached through Prisma.",
      "Row locks inside database transactions protect seats when several people book at once.",
      "Each business opens on its own subdomain from the same codebase.",
      "Tests run against a real PostgreSQL database for isolation, roles and simultaneous bookings.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Supabase",
      "Upstash Redis",
      "Vitest",
      "Tailwind CSS",
    ],
    features: [
      "Seat maps and seat holds",
      "Agent accounts and commissions",
      "Payment proof and verification",
      "Tickets with QR codes",
      "Cancellation and refund rules",
      "Website builder for each company",
      "Blog with AI writing help",
      "Audit log",
    ],
    challenges: [
      "Selling the same seat from many places without a conflict.",
      "Adding hotels, shops and rentals without disturbing the bus system.",
      "Keeping each company separate while the platform team can still support everyone.",
    ],
    statusNote:
      "The public site is paused for now. When it was open, only bus tickets were on offer to the public.",
  },
  {
    slug: "rent-a-car",
    title: "Rent a Car SaaS: a website and office for each rental company",
    metaTitle: "Rent a Car SaaS Case Study",
    summary:
      "A platform that gives a car rental company its own website, booking requests, calendar and reports.",
    overview:
      "Many rental companies take bookings by phone and keep dates in a notebook. This platform gives each one a public website and an admin panel, while a super admin manages companies and packages.",
    problem: [
      "A car promised to two customers on the same dates costs a company its reputation.",
      "Small companies need a website they can manage without a developer.",
      "Customers read different languages and often prefer to finish on WhatsApp.",
    ],
    solution: [
      "The database rejects overlapping bookings for the same car or driver, whoever enters them.",
      "Each company edits its cars, rates, photos, places and menu from its own panel.",
      "The website works in English, Urdu and Arabic, and a request can continue on WhatsApp.",
    ],
    architecture: [
      "One Next.js application serves the platform, company websites and both admin panels by address.",
      "PostgreSQL exclusion constraints stop overlapping dates.",
      "Row level security keeps each company's records apart.",
      "Photos stay in private storage and open through signed links.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Zod",
      "Tailwind CSS",
    ],
    features: [
      "Fleet pages with filters and rates",
      "Booking requests and status",
      "Month calendar for every car",
      "Drivers and pickup places",
      "Monthly reports with CSV",
      "Subscription packages",
      "Super admin panel",
    ],
    challenges: [
      "A booking rule in the interface can be missed, so it lives in the database.",
      "Urdu and Arabic pages mirror the whole layout, not only the text.",
      "Pages were measured from small phones to large desktops to remove sideways scrolling.",
    ],
    statusNote: "Built and tested locally. Launch on its own domain is the next step.",
    gallery: [
      {
        src: "/projects/rent-a-car-admin.webp",
        alt: "Company admin overview with new requests and upcoming pickups",
        caption: "The company admin overview, shown with sample data.",
      },
    ],
  },
  {
    slug: "islamic-maktaba",
    title: "Islamic Maktaba: a catalogue that understands books",
    metaTitle: "Islamic Maktaba Case Study: Bookstore Platform",
    summary:
      "A platform for Islamic bookstores and publishers, where every book carries its author, publisher, edition and language.",
    overview:
      "General shop software treats a book like any other item. This platform starts from how readers look for religious books: by subject, author, publisher, script and curriculum.",
    problem: [
      "Readers need the exact edition, and a title alone is not enough.",
      "Shops hold long lists of books in spreadsheets.",
      "Urdu and Arabic titles need proper type and direction.",
    ],
    solution: [
      "Book records include authors, publishers, language, ISBN, Quran script and curriculum.",
      "Stores import and export their catalogue as CSV files.",
      "The store website supports Urdu and Arabic typefaces and right to left layout.",
    ],
    architecture: [
      "Each store has its own address, website and admin panel.",
      "Database migrations add book data on top of a tested store base.",
      "Stock changes are recorded with a reason.",
      "Unit tests cover account rules, imports and CSV files.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Zod",
      "Tailwind CSS",
    ],
    features: [
      "Catalogue with search and filters",
      "Author and publisher pages",
      "Curated collections",
      "Stock history",
      "CSV import and export",
      "Basic, Advance and Premium packages",
    ],
    challenges: [
      "Edition details must be checked against the printed book, so sample entries are marked as illustrative.",
      "Import has to explain which rows are wrong instead of failing as a whole.",
      "Nastaliq type needs more line height than Latin text.",
    ],
    statusNote: "In development. The books shown are illustrative samples.",
    gallery: [
      {
        src: "/projects/maktaba-books.webp",
        alt: "Islamic Maktaba catalogue page with subjects and a search box",
        caption: "The catalogue, where readers browse by subject.",
      },
    ],
  },
  {
    slug: "tech-store",
    title: "KSTTS Tech Store: one catalogue, many shops",
    metaTitle: "KSTTS Tech Store Case Study: Catalogue",
    summary: "A white-label catalogue for hardware shops, later adapted for a clothing store.",
    overview:
      "Many shops need the same things online: products, categories, search and an easy way to ask about an item. This project is a base that can be rebranded for each shop instead of starting again.",
    problem: [
      "Building each shop website from zero wastes time and budget.",
      "Local shops often confirm price and stock by message, not through online checkout.",
      "Each shop must own its data.",
    ],
    solution: [
      "Brand, categories and products are kept apart from the reusable components.",
      "Product pages lead to an enquiry with the shop.",
      "Each shop is planned with its own deployment and database.",
    ],
    architecture: [
      "Next.js storefront with search, category and condition filters.",
      "Supabase schema and admin screens prepared for the next stage.",
      "The hardware and clothing versions share the same starting point.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS"],
    features: [
      "Storefront and product pages",
      "Search and filters",
      "Category navigation",
      "Shop information pages",
    ],
    challenges: [
      "Making a design that feels specific to a shop while staying reusable.",
      "Showing sample products without presenting them as real stock.",
    ],
    statusNote: "A design prototype. Product management is not finished.",
    gallery: [
      {
        src: "/projects/tech-store-products.webp",
        alt: "KSTTS Tech Store product catalogue with category shortcuts",
        caption: "The product catalogue, with sample products.",
      },
    ],
  },
  {
    slug: "uaios",
    title: "UAIBOS: a modular base for a business operating system",
    metaTitle: "UAIBOS Case Study: Business Operating System",
    summary:
      "A modular foundation for an AI-enabled business operating system, focused on business modules, permissions, structured data, and extensible workflows.",
    overview:
      "UAIBOS is an architecture-led product concept. The current work focuses on establishing a reliable business-system foundation that can support multiple modules and AI-assisted workflows without prematurely locking the product into one narrow use case.",
    problem: [
      "Businesses often operate across disconnected tools, workflows, and datasets.",
      "Adding AI to fragmented systems can create more complexity instead of reducing it.",
      "A reusable business platform needs clear boundaries for tenants, users, roles, permissions, and modules.",
    ],
    solution: [
      "A modular application foundation with clear domain boundaries.",
      "A database and authorization model designed to support extensible business modules.",
      "Repository and service patterns intended to keep business logic maintainable as the system grows.",
    ],
    architecture: [
      "Modular application structure with domain-oriented boundaries.",
      "PostgreSQL foundation for structured business data.",
      "Role and permission model designed around controlled access.",
      "Repository/data-access abstraction to separate business logic from persistence details.",
      "AI integration points treated as extensible capabilities rather than hard-coded into every module.",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Prisma", "AI APIs"],
    features: [
      "Modular business architecture",
      "Structured authorization foundation",
      "Repository-oriented data access",
      "Extensible domain/module model",
      "AI integration points",
      "Engineering standards for future modules",
    ],
    challenges: [
      "Designing a broad platform without over-engineering the first version.",
      "Maintaining clean module boundaries as the product scope expands.",
      "Separating current foundation capabilities from future product ambitions.",
    ],
    statusNote: "Early foundation. The roadmap below is planned, not built.",
    roadmap: [
      "Additional business modules",
      "More advanced AI-assisted workflows",
      "Expanded automation and integrations",
      "Broader business intelligence capabilities",
    ],
  },
];
