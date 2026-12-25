import type { Metadata } from "next";
import { HomePage } from "@/components/home/home-sections";
import { StructuredData } from "@/components/seo/structured-data";

export const metadata: Metadata = {
  title: "Full-Stack Developer & SaaS Builder",
  description:
    "Bilal Ahmed is a full-stack developer in Pakistan and founder of KSTTS. He builds booking platforms, SaaS products, AI tools and websites in English and Urdu.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Bilal Ahmed | Full-Stack Developer & SaaS Builder",
    description: "Booking platforms, SaaS products, AI tools and websites in English and Urdu.",
    url: "/",
    type: "website",
  },
};

export default function Page() {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Bilal Ahmed — Full-Stack Developer & SaaS Builder",
          description:
            "Bilal Ahmed is a full-stack developer in Pakistan and founder of KSTTS. He builds booking platforms, SaaS products, AI tools and websites in English and Urdu.",
          url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
          isPartOf: {
            "@id": `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/#website`,
          },
          about: {
            "@id": `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/#person`,
          },
        }}
      />
      <HomePage />
    </>
  );
}
