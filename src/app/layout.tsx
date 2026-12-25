import { AnalyticsConsent } from "@/components/analytics/analytics-consent";
import { StructuredData } from "@/components/seo/structured-data";
import { SiteShell } from "@/components/layout/site-shell";
import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import "./globals.css";

const bodyFont = Geist({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const headingFont = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const googleAnalyticsId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bilal Ahmed — Full-Stack Developer & SaaS Builder",
    template: "%s | Bilal Ahmed",
  },
  description:
    "Bilal Ahmed is a full-stack developer in Pakistan and founder of KSTTS. He builds booking platforms, SaaS products, AI tools and websites in English and Urdu.",
  keywords: [
    "Full-Stack Developer",
    "Next.js Developer",
    "SaaS Developer",
    "React Developer",
    "TypeScript Developer",
    "AI Integration",
    "Business Automation",
    "PostgreSQL",
    "Urdu Website Developer",
    "Web Developer in Pakistan",
  ],
  openGraph: {
    title: "Bilal Ahmed — Full-Stack Developer & SaaS Builder",
    description: "Booking platforms, SaaS products, AI tools and websites in English and Urdu.",
    type: "website",
    url: "/",
    images: [{ url: "/opengraph-image" }],
    siteName: "Bilal Ahmed",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bilal Ahmed — Full-Stack Developer & SaaS Builder",
    description: "Booking platforms, SaaS products, AI tools and websites in English and Urdu.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${headingFont.variable}`}
      suppressHydrationWarning
    >
      <body>
        <SiteShell>
          <StructuredData
            data={{
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": `${siteUrl}/#person`,
                  name: "Bilal Ahmed",
                  jobTitle: "Full-Stack Developer & SaaS Builder",
                  knowsAbout: [
                    "Next.js",
                    "TypeScript",
                    "PostgreSQL",
                    "SaaS development",
                    "AI integration",
                    "Urdu and English websites",
                  ],
                  homeLocation: { "@type": "Country", name: "Pakistan" },
                  url: siteUrl,
                  worksFor: {
                    "@type": "Organization",
                    "@id": "https://webs.kstts.com/#organization",
                    name: "KSTTS Digital Solutions",
                    url: "https://webs.kstts.com/",
                  },
                  ...(process.env.NEXT_PUBLIC_GITHUB_URL ||
                  process.env.NEXT_PUBLIC_LINKEDIN_URL ||
                  process.env.NEXT_PUBLIC_UPWORK_URL
                    ? {
                        sameAs: [
                          process.env.NEXT_PUBLIC_GITHUB_URL,
                          process.env.NEXT_PUBLIC_LINKEDIN_URL,
                          process.env.NEXT_PUBLIC_UPWORK_URL,
                        ].filter(Boolean),
                      }
                    : {}),
                },
                {
                  "@type": "WebSite",
                  "@id": `${siteUrl}/#website`,
                  url: siteUrl,
                  name: "Bilal Ahmed",
                  publisher: {
                    "@id": `${siteUrl}/#person`,
                  },
                },
              ],
            }}
          />

          <ThemeProvider>
            <div className="portfolio-shell">
              <SiteHeader />
              {children}
              <SiteFooter />
            </div>
          </ThemeProvider>
        </SiteShell>

        {googleAnalyticsId ? <AnalyticsConsent measurementId={googleAnalyticsId} /> : null}
      </body>
    </html>
  );
}
