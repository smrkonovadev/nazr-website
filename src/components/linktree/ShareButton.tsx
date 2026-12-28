"use client";

import { useState } from "react";

const SHARE_URL = "https://www.nazrco.in/links";
const SHARE_TITLE = "NAZR — Prepared, not paranoid.";
const SHARE_TEXT =
  "India's first safety ecosystem for the modern woman. A safety spray, a drink sticker and an app, made to go with you.";

/**
 * Header "Share" button on the link-in-bio page. Uses the native share sheet on phones
 * (where this page is almost always opened, from an Instagram or WhatsApp bio) and falls
 * back to copying the link on desktop, where navigator.share mostly does not exist.
 */
export function ShareButton() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: SHARE_TITLE, text: SHARE_TEXT, url: SHARE_URL });
        return;
      } catch {
        // The user dismissed the sheet, or sharing is blocked: fall through to copying.
      }
    }

    try {
      await navigator.clipboard.writeText(SHARE_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard denied (insecure context or permission): leave the label untouched.
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label="Share this page"
      className="flex h-[44px] shrink-0 items-center rounded-[4px] border border-solid border-white px-[16px] font-inter-linktree text-[14px] font-semibold leading-[20px] whitespace-nowrap text-white transition-colors duration-200 hover:bg-white hover:text-[#111] active:bg-white active:text-[#111]"
    >
      {copied ? "Copied" : "Share"}
    </button>
  );
}
