export type AnalyticsChoice = "granted" | "denied";

const STORAGE_KEY = "analytics-consent";
const CHANGE_EVENT = "analytics-consent-change";
/** The question is asked again after about six months. */
const MAX_AGE_MS = 182 * 24 * 60 * 60 * 1000;

/** Used when the browser blocks storage, so the choice still holds until the page is closed. */
let memoryValue: string | null = null;

function readRaw() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? memoryValue;
  } catch {
    return memoryValue;
  }
}

/** Returns null while the visitor has not chosen, or when an old choice has expired. */
export function readAnalyticsChoice(): AnalyticsChoice | null {
  const [choice, savedAt] = (readRaw() ?? "").split(":");
  if (choice !== "granted" && choice !== "denied") return null;
  const age = Date.now() - Number(savedAt);
  return age >= 0 && age < MAX_AGE_MS ? choice : null;
}

export function saveAnalyticsChoice(choice: AnalyticsChoice) {
  memoryValue = `${choice}:${Date.now()}`;
  try {
    window.localStorage.setItem(STORAGE_KEY, memoryValue);
  } catch {
    // The choice stays in memory for this visit.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function subscribeToAnalyticsChoice(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Removes the cookies Google Analytics leaves on this website and its parent domain. */
export function deleteAnalyticsCookies() {
  const host = window.location.hostname;
  const domains = ["", `; domain=${host}`, `; domain=.${host}`];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    for (const domain of domains) document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
  }
}
