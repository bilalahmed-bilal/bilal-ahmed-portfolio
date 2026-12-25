import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/data/case-studies";
import { portfolioProjects, type Project } from "@/data/projects";
import { ProjectFrame } from "@/components/projects/project-frame";
import { StatusBadge } from "@/components/projects/status-badge";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { StructuredData } from "@/components/seo/structured-data";
import { Button } from "@/components/ui/button";

export function CaseStudyPage({ study, project }: { study: CaseStudy; project: Project }) {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
  const position = portfolioProjects.findIndex((item) => item.slug === project.slug);
  const next = portfolioProjects[(position + 1) % portfolioProjects.length];

  return (
    <main id="main-content">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.name,
          headline: study.title,
          description: study.summary,
          url: `${siteUrl}/projects/${study.slug}`,
          ...(project.image ? { image: `${siteUrl}${project.image.src}` } : {}),
          creator: { "@type": "Person", "@id": `${siteUrl}/#person`, name: "Bilal Ahmed" },
          keywords: study.technologies.join(", "),
        }}
      />

      <section className="page-hero">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Projects", href: "/projects" },
              { name: project.name, href: `/projects/${study.slug}` },
            ]}
          />
          <h1 className="max-w-4xl text-balance text-4xl font-bold sm:text-6xl">{study.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
            {study.summary}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <StatusBadge status={project.status} />
            <span className="text-sm text-muted-foreground">{study.statusNote}</span>
            {project.liveUrl && (
              <Button href={project.liveUrl} external>
                Visit the site <ArrowUpRight className="size-4" aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {project.image && (
          <figure>
            <ProjectFrame image={project.image} sizes="(max-width: 1279px) 94vw, 1216px" eager />
            <figcaption className="mt-3 text-sm text-muted-foreground">
              {project.image.caption}
            </figcaption>
          </figure>
        )}

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
          <div className="space-y-14">
            <section>
              <h2 className="text-2xl font-bold sm:text-3xl">The project</h2>
              <p className="mt-4 max-w-[68ch] text-lg leading-8 text-muted-foreground">
                {study.overview}
              </p>
            </section>
            <TextList title="What was difficult" items={study.problem} />
            <TextList title="How it works now" items={study.solution} />
          </div>

          <aside className="space-y-10 lg:border-l lg:pl-8">
            <div>
              <h2 className="text-lg font-bold">Built with</h2>
              <p className="mt-3 leading-8 text-muted-foreground">
                {study.technologies.join(", ")}
              </p>
            </div>
            <div>
              <h2 className="text-lg font-bold">Main features</h2>
              <ul className="mt-3 space-y-2 leading-7 text-muted-foreground">
                {study.features.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {study.gallery?.map((image) => (
          <figure key={image.src} className="mt-16">
            <ProjectFrame image={image} sizes="(max-width: 1279px) 94vw, 1216px" />
            <figcaption className="mt-3 text-sm text-muted-foreground">{image.caption}</figcaption>
          </figure>
        ))}

        <div className="mt-16 grid gap-14 lg:grid-cols-2 lg:gap-16">
          <TextList title="Under the hood" items={study.architecture} />
          <TextList title="Decisions along the way" items={study.challenges} />
        </div>

        {study.roadmap && (
          <section className="mt-16 rounded-2xl border border-dashed border-[var(--border-strong)] p-6 sm:p-8">
            <h2 className="text-2xl font-bold">Planned, not built yet</h2>
            <ul className="mt-4 grid gap-3 leading-7 text-muted-foreground sm:grid-cols-2">
              {study.roadmap.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        <nav
          className="mt-16 flex flex-col gap-2 border-t pt-8 sm:flex-row sm:items-center sm:justify-between"
          aria-label="More projects"
        >
          <Link href="/projects" className="text-link">
            <ArrowLeft className="size-4" aria-hidden="true" /> All projects
          </Link>
          <Link href={`/projects/${next.slug}`} className="text-link">
            Next: {next.name} <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </main>
  );
}

function TextList({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
      <ul className="mt-5 max-w-[68ch] divide-y border-y">
        {items.map((item) => (
          <li key={item} className="py-4 leading-7 text-muted-foreground">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
