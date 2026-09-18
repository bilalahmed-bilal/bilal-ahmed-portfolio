import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies } from "@/data/case-studies";
import { CaseStudyPage } from "@/components/projects/case-study";

export function generateMetadata(): Metadata {
  return {
    title: "UAIBOS Case Study | Universal AI Business Operating System",
    description:
      "UAIBOS is an architecture-led Universal AI Business Operating System foundation focused on modular business systems, permissions, structured data, and AI-assisted workflows.",
    alternates: { canonical: "/projects/uaios" },
    openGraph: {
      images: ["/projects/uaios/opengraph-image"],
      title: "UAIBOS Case Study | Universal AI Business Operating System",
      description:
        "UAIBOS is an architecture-led Universal AI Business Operating System foundation focused on modular business systems, permissions, structured data, and AI-assisted workflows.",
      url: "/projects/uaios",
      type: "article",
    },
  };
}

export default function Page() {
  const study = caseStudies.find((item) => item.slug === "uaios");

  if (!study) notFound();

  return <CaseStudyPage study={study} />;
}
