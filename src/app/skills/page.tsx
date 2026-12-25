import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/ui/page-hero";
import { skillGroups } from "@/data/site";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Next.js, TypeScript & AI Skills",
    description:
      "Skills behind Bilal Ahmed's projects: Next.js, TypeScript, PostgreSQL, Supabase, AI APIs, Urdu and Arabic layouts, SEO, React Native and testing.",
    path: "/skills",
    image: "/skills/opengraph-image",
  }),
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return (
    <main id="main-content">
      <PageHero
        title="Skills"
        text="The tools and engineering areas behind the projects on this site. No percentages, only things I have used."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="divide-y border-y">
          {skillGroups.map(({ title, skills }) => (
            <article key={title} className="grid gap-3 py-7 sm:grid-cols-[16rem_1fr] sm:gap-8">
              <h2 className="text-xl font-bold">{title}</h2>
              <ul className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li key={skill} className="rounded-md bg-muted px-3 py-1.5 text-sm font-medium">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-20 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-black">Need a specific stack or integration?</h2>
        <p className="mt-4 text-muted-foreground">
          Share your requirements and we can evaluate the right technical approach.
        </p>
        <Link
          href="/contact"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground"
        >
          Talk About the Project <ArrowRight className="size-4" />
        </Link>
      </section>
    </main>
  );
}
