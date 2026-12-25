"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ProjectFrame } from "@/components/projects/project-frame";
import { StatusBadge } from "@/components/projects/status-badge";
import { portfolioProjects, projectCategories, type ProjectCategory } from "@/data/projects";

export function ProjectFilter() {
  const [active, setActive] = useState<(typeof projectCategories)[number]>("All");

  const filtered = useMemo(() => {
    if (active === "All") return portfolioProjects;
    return portfolioProjects.filter((project) =>
      project.category.includes(active as ProjectCategory),
    );
  }, [active]);

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {projectCategories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={active === category}
            onClick={() => setActive(category)}
            className="filter-button"
          >
            {category}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {filtered.length} projects shown
      </p>

      <div className="grid gap-x-8 gap-y-14 lg:grid-cols-2">
        {filtered.map((project, index) => (
          <article key={project.slug} className="flex flex-col">
            {project.image ? (
              <ProjectFrame
                image={project.image}
                sizes="(max-width: 1023px) 94vw, 600px"
                eager={index < 2}
              />
            ) : (
              <div className="shot-frame shot-empty">
                <span className="text-4xl font-bold sm:text-5xl">{project.name}</span>
                <span className="text-sm">Architecture work, no interface to show yet</span>
              </div>
            )}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1">
              <StatusBadge status={project.status} />
              <span className="text-sm text-muted-foreground">{project.type}</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold">{project.name}</h2>
            <p className="mt-3 leading-7 text-muted-foreground">{project.description}</p>
            <p className="mt-3 text-sm font-medium text-[var(--muted-strong)]">
              {project.tags.join(", ")}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
              <Link href={`/projects/${project.slug}`} className="text-link">
                Read the case study
                <span className="sr-only">: {project.name}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Visit the site
                  <span className="sr-only">: {project.name}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
