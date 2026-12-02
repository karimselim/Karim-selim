import { session } from "~/stores/session";

// Hosts that refuse framing (X-Frame-Options / CSP frame-ancestors).
// Verified 2026-12-02: github.com -> XFO deny + frame-ancestors 'none';
// linkedin.com blocks framing and bot-checks; google/youtube etc. likewise.
// Frameable: cofee-nation.vercel.app (no XFO/CSP), en.wikipedia.org (CSP report-only).
export const FRAME_BLOCKED =
  /^https?:\/\/([a-z0-9-]+\.)*(google\.[a-z.]+|youtube\.com|youtu\.be|github\.com|linkedin\.com|facebook\.com|instagram\.com|twitter\.com|x\.com|reddit\.com|amazon\.com|bing\.com)(\/|$|\?|#)/i;

// Route a URL into the site's own Safari app (desktop) instead of leaving the site.
export const openInSafari = (url: string): void => {
  session.pendingSafari = url;
  window.dispatchEvent(new CustomEvent("safari-go", { detail: url }));
  window.dispatchEvent(new CustomEvent("open-app", { detail: "safari" }));
};

// Phone: open a URL in the in-app web sheet.
export const openPhoneWeb = (url: string): void => {
  window.dispatchEvent(new CustomEvent("phone-web", { detail: url }));
};

export const OPEN_NEW_TAB_LABEL = "Open in new tab";
