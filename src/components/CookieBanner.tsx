"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { INTER } from "@/components/home/shared";
import { useNavigation } from "@/context/NavigationContext";
import { saveCookieChoice, useCookieBanner, useCookieChoice } from "@/lib/cookieConsent";

// Asks before PostHog and the Meta Pixel load. It never blocks the page, and both answers look the same on purpose.
// "Cookie settings" in the footer and the privacy policy bring it back.

// Lets people see the page first.
const ASK_AFTER_MS = 3000;

const BUTTON =
  "h-[44px] flex-1 cursor-pointer rounded-[4px] bg-[#F7F1E8] text-[15px] font-medium text-[#111111] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5FB2]";

export function CookieBanner() {
  const banner = useCookieBanner();
  const choice = useCookieChoice();
  const { isMenuOpen } = useNavigation();
  const ref = useRef<HTMLElement>(null);

  const [canAsk, setCanAsk] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setCanAsk(true), ASK_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, []);

  // Only when they asked for it. On a first visit it must not pull people away from the page.
  useEffect(() => {
    if (banner === "settings") ref.current?.focus();
  }, [banner]);

  if (!banner || isMenuOpen || (banner === "ask" && !canAsk)) return null;

  return (
    <section
      ref={ref}
      tabIndex={-1}
      aria-label="Cookie choice"
      className={`${INTER} fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-[120] rounded-[12px] border border-[rgba(247,241,232,0.25)] bg-[#0B0B0B] p-4 text-[#F7F1E8] shadow-2xl outline-none md:right-6 md:bottom-6 md:left-auto md:w-[400px] md:p-5`}
    >
      <p className="m-0 text-[14px] leading-[21px] text-[rgba(247,241,232,0.9)]">
        Can we use cookies to see how our site is used and to measure our ads? They stay off unless you accept.{" "}
        <Link href="/privacy-policy#website-visitors" className="underline underline-offset-2 hover:text-white">
          Learn more
        </Link>
      </p>
      {banner === "settings" && choice && (
        <p className="m-0 mt-2 text-[13px] leading-[19px] text-[rgba(247,241,232,0.75)]">You {choice} cookies earlier.</p>
      )}
      <div className="mt-3 flex gap-3">
        <button type="button" onClick={() => saveCookieChoice("rejected")} className={BUTTON}>
          Reject
        </button>
        <button type="button" onClick={() => saveCookieChoice("accepted")} className={BUTTON}>
          Accept
        </button>
      </div>
    </section>
  );
}
