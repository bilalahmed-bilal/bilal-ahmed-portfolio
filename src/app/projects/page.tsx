import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { ProjectFilter } from "@/components/projects/project-filter";
import { StructuredData } from "@/components/seo/structured-data";
import { PageHero } from "@/components/ui/page-hero";
import { portfolioProjects } from "@/data/projects";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Web, SaaS, AI & Booking Projects",
    description:
      "Projects by Bilal Ahmed: a bilingual agency website, an AI growth workspace, booking and car rental platforms, a bookstore and store catalogues.",
    path: "/projects",
    image: "/projects/opengraph-image",
  }),
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

  return (
    <main id="main-content">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Projects by Bilal Ahmed",
          itemListElement: portfolioProjects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: project.name,
            url: `${siteUrl}/projects/${project.slug}`,
          })),
        }}
      />
      <PageHero
        title="Projects"
        text="Finished products, platforms still in progress and early foundations. Each one says plainly which it is."
      />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <ProjectFilter />
      </section>
    </main>
  );
}
