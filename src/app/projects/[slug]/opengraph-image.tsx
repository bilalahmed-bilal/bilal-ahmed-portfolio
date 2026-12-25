import { caseStudies } from "@/data/case-studies";
import { shareImage } from "@/lib/share-image";

export const alt = "Case study by Bilal Ahmed";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  return shareImage(study?.title ?? "Project", "Bilal Ahmed, case study");
}
