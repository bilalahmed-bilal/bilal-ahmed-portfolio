import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/components/projects/case-study";
import { caseStudies } from "@/data/case-studies";
import { portfolioProjects } from "@/data/projects";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return portfolioProjects.map(({ slug }) => ({ slug }));
}

async function getProject(params: PageProps["params"]) {
  const { slug } = await params;
  const project = portfolioProjects.find((item) => item.slug === slug);
  const study = caseStudies.find((item) => item.slug === slug);
  return project && study ? { project, study } : null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const found = await getProject(params);
  if (!found) return {};
  const { study } = found;
  const path = `/projects/${study.slug}`;

  return {
    title: study.metaTitle,
    description: study.summary,
    alternates: { canonical: path },
    openGraph: {
      title: study.metaTitle,
      description: study.summary,
      url: path,
      type: "article",
      siteName: "Bilal Ahmed",
    },
    twitter: { card: "summary_large_image", title: study.metaTitle, description: study.summary },
  };
}

export default async function Page({ params }: PageProps) {
  const found = await getProject(params);
  if (!found) notFound();
  return <CaseStudyPage study={found.study} project={found.project} />;
}
