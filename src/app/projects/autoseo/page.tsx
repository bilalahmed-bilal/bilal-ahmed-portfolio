import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies } from "@/data/case-studies";
import { CaseStudyPage } from "@/components/projects/case-study";

export function generateMetadata(): Metadata {
  return {
    title: "AIBISORA Case Study | AI SEO & Marketing Automation SaaS",
    description:
      "AIBISORA is an AI-powered SEO and marketing automation SaaS focused on technical SEO, analysis, content workflows, and repeatable operations.",
    alternates: { canonical: "/projects/autoseo" },
    openGraph: {
      images: ["/projects/autoseo/opengraph-image"],
      title: "AIBISORA Case Study | AI SEO & Marketing Automation SaaS",
      description:
        "AIBISORA is an AI-powered SEO and marketing automation SaaS focused on technical SEO, analysis, content workflows, and repeatable operations.",
      url: "/projects/autoseo",
      type: "article",
    },
  };
}

export default function Page() {
  const study = caseStudies.find((item) => item.slug === "autoseo");

  if (!study) notFound();

  return <CaseStudyPage study={study} />;
}
