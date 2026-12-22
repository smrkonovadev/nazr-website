"use client";

import { useEffect, useRef } from "react";

// Starts the home hero intro (globals.css "Home hero intro") once the site loading screen starts fading,
// so the animation is seen rather than played behind it. Straight away when there is no loading screen
// (repeat client-side visits, ?noloading), and after 4s at the latest, so the copy can never stay hidden.
export function HeroIntroStart() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const section = ref.current?.closest(".hero-intro");
    if (!section) return;
    const go = () => section.classList.add("hero-go");
    const done = (window as Window & { __LOADING_COMPLETE__?: boolean }).__LOADING_COMPLETE__;
    if (done || !document.querySelector("[data-loading-screen]")) {
      go();
      return;
    }
    window.addEventListener("loadingComplete", go, { once: true });
    const fallback = setTimeout(go, 4000);
    return () => {
      window.removeEventListener("loadingComplete", go);
      clearTimeout(fallback);
    };
  }, []);
  return <span ref={ref} hidden />;
}
