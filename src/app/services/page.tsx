import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/ui/page-hero";
import { services, site } from "@/data/site";
import { StructuredData } from "@/components/seo/structured-data";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Web, SaaS & AI Development Services",
    description:
      "Business websites, Urdu and English sites, booking platforms, SaaS products, online stores, AI features, mobile apps and SEO by Bilal Ahmed.",
    path: "/services",
    image: "/services/opengraph-image",
  }),
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main id="main-content">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Services by Bilal Ahmed",
          itemListElement: services.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Service",
              name: service.title,
              description: service.text,
              provider: { "@id": `${site.url.replace(/\/$/, "")}/#person` },
            },
          })),
        }}
      />
      <PageHero
        title="Services"
        text="Websites, platforms, stores and AI features for businesses that want one person to understand the whole product."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-x-12 md:grid-cols-2">
          {services.map(({ title, text, icon: Icon }) => (
            <article key={title} className="border-t py-7">
              <h2 className="flex items-center gap-3 text-xl font-bold">
                <Icon className="size-5 shrink-0 text-primary" aria-hidden="true" />
                {title}
              </h2>
              <p className="mt-3 leading-7 text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y bg-muted/30">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black sm:text-4xl">Not sure which service you need?</h2>
          <p className="mt-4 text-muted-foreground">
            Send the business context. We can define the technical scope together.
          </p>
          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground"
          >
            Discuss Your Project <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
