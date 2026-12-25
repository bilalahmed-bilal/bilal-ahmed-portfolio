"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  deleteAnalyticsCookies,
  readAnalyticsChoice,
  saveAnalyticsChoice,
  subscribeToAnalyticsChoice,
  type AnalyticsChoice,
} from "@/lib/analytics-consent";

const OPEN_EVENT = "open-cookie-settings";

/** Loads Google Analytics only after the visitor accepts, and asks when there is no choice yet. */
export function AnalyticsConsent({ measurementId }: { measurementId: string }) {
  const choice = useSyncExternalStore<AnalyticsChoice | null | "unknown">(
    subscribeToAnalyticsChoice,
    readAnalyticsChoice,
    () => "unknown",
  );
  const [reopened, setReopened] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const open = () => {
      openerRef.current = document.activeElement as HTMLElement | null;
      setReopened(true);
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  useEffect(() => {
    if (reopened) panelRef.current?.focus();
  }, [reopened]);

  useEffect(() => {
    if (choice === "unknown") return;
    // Google's own switch: a tag that is already loaded stops sending at once.
    (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] =
      choice !== "granted";
    if (choice !== "granted") deleteAnalyticsCookies();
  }, [choice, measurementId]);

  function choose(next: AnalyticsChoice) {
    saveAnalyticsChoice(next);
    setReopened(false);
    openerRef.current?.focus();
    openerRef.current = null;
  }

  return (
    <>
      {choice === "granted" && (
        <>
          <Script id="ga-init">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('consent', 'default', {analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'});
gtag('js', new Date());
gtag('config', '${measurementId}');`}
          </Script>
          <Script id="ga" src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} />
        </>
      )}

      {(choice === null || reopened) && (
        <section
          ref={panelRef}
          tabIndex={-1}
          aria-labelledby="cookie-notice-title"
          className="cookie-notice"
        >
          <h2 id="cookie-notice-title" className="text-lg font-bold">
            Can I use analytics cookies?
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Google Analytics shows me which pages are useful. It starts only if you accept, and the
            website works the same if you reject. Read the{" "}
            <Link href="/privacy" className="font-medium text-primary underline underline-offset-4">
              privacy policy
            </Link>
            .
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button type="button" className="cookie-button" onClick={() => choose("denied")}>
              Reject
            </button>
            <button type="button" className="cookie-button" onClick={() => choose("granted")}>
              Accept
            </button>
          </div>
          {reopened && choice !== null && (
            <p className="mt-3 text-sm text-muted-foreground">
              Your current choice: {choice === "granted" ? "accepted" : "rejected"}.
            </p>
          )}
        </section>
      )}
    </>
  );
}

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      className="footer-link cursor-pointer"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
    >
      Cookie settings
    </button>
  );
}
