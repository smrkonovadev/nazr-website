"use client";

import posthog from "posthog-js";
import { PostHogProvider as PHProvider } from "posthog-js/react";
import { useEffect, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useCookieChoice } from "@/lib/cookieConsent";
import { resumeTracking, stopTracking } from "@/lib/tracking";

// One $pageview per URL. The landing page is captured from init's `loaded` callback: this tracker's
// effect runs before the provider's (children first), so on the first page PostHog isn't loaded yet
// and that view used to be dropped. Later route changes are captured here.
let lastPageview = "";
function capturePageview(url: string) {
  if (!posthog.__loaded || url === lastPageview) return;
  lastPageview = url;
  posthog.capture("$pageview", { $current_url: url });
}

function PostHogPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (pathname) {
      let url = window.origin + pathname;
      if (searchParams && searchParams.toString()) {
        url = url + `?${searchParams.toString()}`;
      }
      capturePageview(url);
    }
  }, [pathname, searchParams]);

  return null;
}

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  const cookies = useCookieChoice();

  useEffect(() => {
    // Nothing is loaded or stored until the visitor accepts cookies.
    if (cookies !== "accepted") {
      // They changed their mind in another tab.
      if (cookies === "rejected") stopTracking();
      return;
    }
    resumeTracking();
    const posthogKey =
      process.env.NEXT_PUBLIC_POSTHOG_KEY ||
      "phc_uHkYCp7Kgw8qQpeUGJomPov8o96jxAaycwvJrxvQ29Bi";
    const posthogHost =
      process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

    if (typeof window === "undefined" || posthog.__loaded) return;
    const start = () => {
      if (posthog.__loaded) return;
      posthog.init(posthogKey, {
        api_host: posthogHost,
        person_profiles: "identified_only",
        capture_pageview: false, // captured manually: landing page in `loaded`, route changes in PostHogPageView
        capture_pageleave: true,
        autocapture: true,
        // Hides everything typed into forms, and any element marked data-private, from session recordings.
        session_recording: { maskAllInputs: true, maskTextSelector: "[data-private]" },
        loaded: () => {
          resumeTracking();
          capturePageview(window.location.origin + window.location.pathname + window.location.search);
        },
      });
    };
    // Start once the browser is idle, so analytics (and the session recorder it pulls in) don't compete
    // with the page's first render on phones.
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(start, { timeout: 3000 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(start, 1500);
    return () => window.clearTimeout(t);
  }, [cookies]);

  return (
    <PHProvider client={posthog}>
      <Suspense fallback={null}>
        <PostHogPageView />
      </Suspense>
      {children}
    </PHProvider>
  );
}

export default posthog;
