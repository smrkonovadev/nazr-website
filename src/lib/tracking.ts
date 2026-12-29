import posthog from "posthog-js";

// PostHog and the Meta Pixel. Both load only after the visitor accepts cookies (cookieConsent.ts), so until then
// everything here does nothing. Never pass a name, email, phone number or message to these functions.

type Fbq = (...args: unknown[]) => void;
const fbq = () => (window as Window & { fbq?: Fbq }).fbq;

export function trackEvent(name: string, properties?: Record<string, string>) {
  if (posthog.__loaded) posthog.capture(name, properties);
}

/** Call once, after the lead is saved. Purchases are tracked by the shop, so this is never one. */
export function trackLead(form: string, audience: "b2c" | "b2b", details?: { channel?: string; resource?: string }) {
  trackEvent("lead_submitted", { form, audience, ...details });
  fbq()?.("track", "Lead", { content_name: form, content_category: audience });
}

/** Scripts that have loaded can't be removed, so they are told to stop. */
export function stopTracking() {
  if (posthog.__loaded && !posthog.has_opted_out_capturing()) {
    // PostHog keeps the opt-out in storage, which clearTrackingData empties. This holds it until the page reloads.
    posthog.set_config({ opt_out_capturing_by_default: true });
    posthog.opt_out_capturing();
  }
  fbq()?.("consent", "revoke");
}

/** For someone who withdrew and then accepts again. */
export function resumeTracking() {
  if (posthog.__loaded && posthog.has_opted_out_capturing()) {
    posthog.set_config({ opt_out_capturing_by_default: false });
    posthog.opt_in_capturing();
  }
  fbq()?.("consent", "grant");
}

export function clearTrackingData() {
  const isTracking = (key: string) => /^(ph_|__ph_|_fb[pc]$)/.test(key);
  // The tools set their cookies for the whole of nazrco.in, and a cookie is only removed from where it was set.
  const host = window.location.hostname;
  const domains = ["", `; domain=${host}`, `; domain=.${host.split(".").slice(-2).join(".")}`];
  for (const cookie of document.cookie.split("; ")) {
    const key = cookie.split("=")[0];
    if (isTracking(key)) for (const domain of domains) document.cookie = `${key}=; max-age=0; path=/${domain}`;
  }
  try {
    for (const storage of [localStorage, sessionStorage]) {
      for (const key of Object.keys(storage)) if (isTracking(key)) storage.removeItem(key);
    }
  } catch {
    // Storage is blocked, so there is nothing to delete.
  }
}
