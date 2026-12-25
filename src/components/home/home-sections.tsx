import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ProjectFrame } from "@/components/projects/project-frame";
import { StatusBadge } from "@/components/projects/status-badge";
import { Button } from "@/components/ui/button";
import { portfolioProjects, type Project } from "@/data/projects";
import { services, site, skillGroups } from "@/data/site";

const featured = portfolioProjects.slice(0, 3);
const more = portfolioProjects.slice(3, 6);

function imageOf(slug: string) {
  return portfolioProjects.find((project) => project.slug === slug)?.image;
}

export function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <FeaturedWork />
      <MoreWork />
      <WhatIBuild />
      <Studio />
      <Stack />
      <FinalCta />
    </main>
  );
}

function Hero() {
  const back = imageOf("autoseo");
  const front = imageOf("kstts");

  return (
    <section className="page-hero overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:px-8 lg:py-24">
        <div>
          <h1 className="font-bold">
            <span className="block text-5xl leading-[1.04] sm:text-6xl xl:text-7xl">
              {site.name}
            </span>{" "}
            <span className="mt-3 block text-balance text-[1.9rem] leading-[1.12] text-primary sm:text-4xl xl:text-5xl">
              {site.role}
            </span>
          </h1>
          <p className="mt-6 text-balance text-xl font-semibold leading-8 sm:text-2xl">
            I build software for the way businesses work.
          </p>
          <p className="mt-3 max-w-xl text-lg leading-8 text-muted-foreground">{site.intro}</p>
          <p className="mt-3 text-base text-[var(--muted-strong)]">
            Founder of{" "}
            <a
              href="https://webs.kstts.com/"
              className="font-medium text-primary underline underline-offset-4"
            >
              KSTTS Digital Solutions
            </a>
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/projects" size="lg">
              See my work <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button href="/contact" size="lg" variant="outline">
              Discuss a project
            </Button>
          </div>
        </div>

        <div className="hero-shots">
          {back && (
            <ProjectFrame
              image={back}
              sizes="(max-width: 1023px) 80vw, 520px"
              className="hero-shot-back"
              eager
            />
          )}
          {front && (
            <ProjectFrame
              image={front}
              sizes="(max-width: 1023px) 80vw, 560px"
              className="hero-shot-front"
              eager
            />
          )}
        </div>
      </div>
    </section>
  );
}

function FeaturedWork() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <h2 className="max-w-3xl text-balance text-3xl font-bold sm:text-5xl">
        Three products I designed and built
      </h2>
      <div className="mt-14 space-y-20 sm:space-y-28">
        {featured.map((project, index) => (
          <FeaturedProject key={project.slug} project={project} flip={index % 2 === 1} />
        ))}
      </div>
    </section>
  );
}

function FeaturedProject({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        {project.image && (
          <ProjectFrame image={project.image} sizes="(max-width: 1023px) 94vw, 720px" />
        )}
      </div>
      <div className="lg:col-span-5">
        <StatusBadge status={project.status} />
        <h3 className="mt-3 text-2xl font-bold sm:text-3xl">{project.name}</h3>
        <p className="mt-4 leading-7 text-muted-foreground">{project.description}</p>
        <ul className="mt-5 space-y-2 border-l-2 border-[var(--accent)] pl-4 text-sm font-medium leading-6">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
      <Link href={`/projects/${project.slug}`} className="text-link">
        Read the case study
        <span className="sr-only">: {project.name}</span>
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-link">
          Visit the site
          <span className="sr-only">: {project.name}</span>
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

function MoreWork() {
  return (
    <section className="border-y bg-[var(--surface-subtle)]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-3xl font-bold sm:text-4xl">On the workbench</h2>
          <Link href="/projects" className="text-link">
            All projects <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {more.map((project) => (
            <article key={project.slug}>
              {project.image && (
                <ProjectFrame image={project.image} sizes="(max-width: 767px) 94vw, 400px" />
              )}
              <div className="mt-5">
                <StatusBadge status={project.status} />
              </div>
              <h3 className="mt-2 text-xl font-bold">
                <Link href={`/projects/${project.slug}`} className="hover:text-primary">
                  {project.name}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatIBuild() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-balance text-3xl font-bold sm:text-5xl">What I can build for you</h2>
          <p className="mt-5 max-w-md leading-7 text-muted-foreground">
            From a first website to a platform with many companies on it. I plan the data, write the
            code and stay until it is live.
          </p>
          <Link href="/services" className="text-link mt-6">
            Services in detail <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <dl className="divide-y border-y">
          {services.slice(0, 6).map(({ title, text, icon: Icon }) => (
            <div key={title} className="grid gap-2 py-6 sm:grid-cols-[17rem_1fr] sm:gap-6">
              <dt className="flex items-center gap-3 text-lg font-semibold sm:self-start">
                <Icon className="size-5 shrink-0 text-primary" aria-hidden="true" />
                {title}
              </dt>
              <dd className="leading-7 text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Studio() {
  const urdu = {
    src: "/projects/kstts-urdu.webp",
    alt: "KSTTS Digital Solutions home page in Urdu",
    caption: "",
  };

  return (
    <section className="studio-band">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="text-balance text-3xl font-bold sm:text-5xl">
            I also run a studio in Pakistan
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-8 opacity-85">
            KSTTS Digital Solutions builds websites, business software, mobile apps and AI
            automation. We work with businesses in Urdu and English.
          </p>
          <a href="https://webs.kstts.com/" className="studio-link mt-8">
            Visit KSTTS Digital Solutions <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
        <ProjectFrame image={urdu} sizes="(max-width: 1023px) 94vw, 600px" />
      </div>
    </section>
  );
}

function Stack() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-3xl font-bold sm:text-4xl">Tools I use in these projects</h2>
        <Link href="/skills" className="text-link">
          All skills <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.slice(0, 4).map((group) => (
          <div key={group.title} className="border-t-2 border-[var(--foreground)] pt-4">
            <h3 className="font-semibold">{group.title}</h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              {group.skills.slice(0, 5).join(", ")}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="border-t bg-[var(--surface-subtle)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <h2 className="max-w-2xl text-balance text-3xl font-bold sm:text-4xl">
            Tell me what your business needs to do better.
          </h2>
          <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
            Describe the problem in your own words, in English or Urdu. I will reply with questions
            and a sensible first step.
          </p>
        </div>
        <Button href="/contact" size="lg">
          Discuss a project <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </section>
  );
}
