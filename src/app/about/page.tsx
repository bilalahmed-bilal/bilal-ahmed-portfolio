import Link from "next/link";
import { ArrowRight, BrainCircuit, Code2, Database, ShieldCheck } from "lucide-react";
import { StructuredData } from "@/components/seo/structured-data";

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "About",
    description:
      "About Bilal Ahmed, a full-stack developer from Pakistan and founder of KSTTS Digital Solutions, who builds SaaS, AI, booking and bilingual websites.",
    path: "/about",
    image: "/about/opengraph-image",
  }),
  alternates: { canonical: "/about" },
};

const capabilities: ReadonlyArray<readonly [string, string, typeof Code2]> = [
  [
    "Product Engineering",
    "Turn business requirements into structured, maintainable web applications.",
    Code2,
  ],
  [
    "SaaS Architecture",
    "Design foundations for roles, organizations, modules, workflows, and future scale.",
    Database,
  ],
  [
    "AI Integration",
    "Use AI where it creates practical value inside real product workflows.",
    BrainCircuit,
  ],
  [
    "Engineering Quality",
    "Prioritize security, accessibility, maintainability, and predictable behavior.",
    ShieldCheck,
  ],
];

export default function AboutPage() {
  return (
    <main id="main-content">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          mainEntity: {
            "@id": `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/#person`,
            "@type": "Person",
            name: "Bilal Ahmed",
            jobTitle: "Full-Stack Developer & SaaS Builder",
            url: `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/`,
          },
        }}
      />
      <PageHero
        title="I build software around the way businesses actually work."
        text="I am Bilal Ahmed, a full-stack developer from Pakistan and the founder of KSTTS Digital Solutions."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
          <article className="rounded-2xl border bg-card p-7 sm:p-9">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">Profile</p>
            <h2 className="mt-3 text-3xl font-bold">
              From idea to architecture to working product.
            </h2>
            <div className="mt-6 space-y-5 text-sm leading-7 text-muted-foreground">
              <p>
                I approach development as product engineering: understand the workflow first, then
                choose the technology that makes the solution reliable and maintainable.
              </p>
              <p>
                My recent work includes an AI workspace for creators, a booking platform for
                transport companies, a car rental product, a bookstore platform and a website in
                Urdu and English.
              </p>
              <p>
                I prefer clear architecture, reusable components, structured data, and incremental
                delivery over unnecessary complexity.
              </p>
              <p>
                I am also the founder of{" "}
                <a
                  href="https://webs.kstts.com/"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  KSTTS Digital Solutions
                </a>
                , a studio in Pakistan that builds websites, business software, mobile apps, and AI
                automation for businesses.
              </p>
            </div>
          </article>

          <aside className="rounded-2xl border bg-muted/40 p-7 sm:p-9">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">
              Specialization
            </p>
            <div className="mt-6 space-y-3">
              {[
                "Next.js & React applications",
                "TypeScript full-stack systems",
                "SaaS & business platforms",
                "AI-powered workflows",
                "PostgreSQL data architecture",
                "Urdu and Arabic websites",
                "SEO and analytics",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border bg-background p-4 text-sm font-semibold"
                >
                  {item}
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="border-y bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Core Capabilities
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              A practical engineering mindset.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {capabilities.map(([title, text, Icon]) => (
              <article key={title} className="rounded-2xl border bg-background p-6">
                <Icon className="size-5 text-primary" />
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-black sm:text-4xl">
          Have a product that needs a technical partner?
        </h2>
        <p className="mt-4 text-muted-foreground">
          Let’s discuss the problem, the desired outcome, and the simplest reliable path to build
          it.
        </p>
        <Link
          href="/contact"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground"
        >
          Start a Conversation <ArrowRight className="size-4" />
        </Link>
      </section>
    </main>
  );
}
