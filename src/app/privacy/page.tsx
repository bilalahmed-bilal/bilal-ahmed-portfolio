import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Privacy Policy",
    description:
      "What Bilal Ahmed's portfolio collects through the enquiry form and Google Analytics, why it is used, and how to ask for your details to be deleted.",
    path: "/privacy",
  }),
  alternates: { canonical: "/privacy" },
};

const externalLink = "font-medium text-primary underline underline-offset-4";

export default function PrivacyPage() {
  return (
    <main id="main-content" className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="text-4xl font-bold sm:text-5xl">Privacy Policy</h1>
      <p className="mt-4 text-sm text-muted-foreground">Last updated: 25 December 2026</p>

      <div className="mt-10 space-y-10 leading-8 text-muted-foreground [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-foreground [&_p]:mt-3">
        <section>
          <h2>The enquiry form</h2>
          <p>
            When you send the form, I receive your name, email address, project type, budget and
            message by email. I use them to reply to you and discuss your project. The website does
            not keep a copy in a database.
          </p>
          <p>
            Resend delivers the email. Your IP address is also checked for a short time to stop
            repeated or automated messages. Please do not send passwords, card details or other
            sensitive information through the form.
          </p>
        </section>

        <section>
          <h2>Google Analytics</h2>
          <p>
            This website uses Google Analytics to understand how it is used, such as which pages are
            opened, the type of device and the approximate location. Google Analytics starts when a
            page opens and stores cookies in your browser.
          </p>
          <p>
            After an enquiry is sent, Analytics also records the project type and budget you
            selected. Your name, email address and message are not sent to it.
          </p>
          <p>
            You can block or delete cookies in your browser settings, or install{" "}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
              className={externalLink}
            >
              Google&apos;s opt-out add-on
            </a>
            . The website works without them. Google explains its own use of data in its{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className={externalLink}
            >
              privacy policy
            </a>
            .
          </p>
        </section>

        <section>
          <h2>Your theme choice</h2>
          <p>
            If you switch between the light and dark theme, your browser remembers the choice. It
            stays on your device.
          </p>
        </section>

        <section>
          <h2>Your details</h2>
          <p>
            To ask what details I hold from your enquiry, or to have them corrected or deleted, use
            the{" "}
            <Link href="/contact" className={externalLink}>
              contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
