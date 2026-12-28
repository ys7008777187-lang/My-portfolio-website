/**
 * Consent-aware analytics integration point.
 *
 * By default, tracking is DISABLED unless an approved analytics provider
 * attaches `window.__portfolioAnalyticsHandler` (or `window.gtag` /
 * `window.plausible` after explicit user consent).
 *
 * Strictly privacy-safe: never pass names, emails, message text, or full form
 * values into `trackEvent`.
 */

const ALLOWED_EVENTS = new Set([
  "case_study_open",
  "resume_view",
  "contact_start",
  "email_click",
  "linkedin_click",
  "contact_submit_success",
]);

const ALLOWED_PARAM_KEYS = new Set([
  "source_page",
  "project",
  "enquiry_type",
  "destination",
]);

function sanitizeParams(params = {}) {
  const safe = {};
  for (const [key, value] of Object.entries(params)) {
    if (!ALLOWED_PARAM_KEYS.has(key)) continue;
    if (value === undefined || value === null || value === "") continue;
    // Strip any accidental email/long text
    const str = String(value).slice(0, 80);
    if (str.includes("@")) continue;
    safe[key] = str;
  }
  return safe;
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === "undefined") return false;
  if (!ALLOWED_EVENTS.has(eventName)) return false;

  const payload = sanitizeParams({
    source_page: params.source_page || window.location.pathname,
    ...params,
  });

  // Always allow local debug inspection without sending external network hits
  if (Array.isArray(window.__analyticsDebugLog)) {
    window.__analyticsDebugLog.push({
      event: eventName,
      params: payload,
      timestamp: Date.now(),
    });
  }

  // Disabled unless explicit consent is granted by an approved consent manager
  const hasConsent = window.__ANALYTICS_CONSENT__ === true;
  if (!hasConsent) return false;

  if (typeof window.__portfolioAnalyticsHandler === "function") {
    window.__portfolioAnalyticsHandler(eventName, payload);
    return true;
  }

  return false;
}
