import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

import { developmentProcess } from "@/data/site";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "How a Project Runs, Step by Step",
    description:
      "The seven steps Bilal Ahmed follows to build a website or platform: discover, plan, architect, build, test, deploy and improve.",
    path: "/process",
    image: "/process/opengraph-image",
  }),
  alternates: { canonical: "/process" },
};

const principles = [
  "Clear communication",
  "Business-first decisions",
  "Maintainable code",
  "Security by design",
  "Responsive UX",
  "Incremental delivery",
];

export default function ProcessPage() {
  return (
    <main id="main-content">
      <PageHero
        title="How a project runs"
        text="Seven steps, so you know what happens next and what I need from you."
      />

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-4">
          {developmentProcess.map(([number, title, text]) => (
            <article
              key={number}
              className="grid gap-4 rounded-2xl border bg-card p-6 sm:grid-cols-[72px_190px_1fr] sm:items-center"
            >
              <span className="text-2xl font-black text-primary">{number}</span>

              <h2 className="text-xl font-bold">{title}</h2>

              <p className="text-sm leading-6 text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y bg-muted/30">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-black">Working principles</h2>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl border bg-background p-4 text-sm font-semibold"
              >
                <CheckCircle2 className="size-4 text-primary" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-black">Ready to define the first milestone?</h2>

        <Link
          href="/contact"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground"
        >
          Start a Conversation <ArrowRight className="size-4" />
        </Link>
      </section>
    </main>
  );
}
