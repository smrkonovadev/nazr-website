"use client";

import { useEffect, useState } from "react";
import { INTER, SHARE_PILL } from "./articleUi";

// "Share rail (sticky)" in Figma 494:6862: a 160px column beside the article on desktop.
// Mobile "Share bar" (494:7010): above the article, the label and pills wrapping in one row, ruled off below.

export function ShareRail({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      window.prompt("Copy this link", url);
    }
  };

  const links = [
    { name: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { name: "X", href: `https://x.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}` },
  ];

  return (
    <div className="flex flex-wrap items-center gap-x-[6px] gap-y-2 border-b border-[#E2E2E2] pb-5 md:sticky md:top-6 md:w-[160px] md:shrink-0 md:flex-col md:flex-nowrap md:items-stretch md:gap-3 md:self-start md:border-0 md:pb-0">
      <p id="share-label" className={`${INTER} m-0 text-[12px] leading-[1.2] font-semibold tracking-[1.2px] text-[#8A8A8A] uppercase md:tracking-[1.68px]`}>
        Share
      </p>
      {/* contents on mobile so the pills wrap in the same row as the label */}
      <ul aria-labelledby="share-label" className="m-0 contents list-none p-0 md:flex md:flex-col md:items-start md:gap-3">
        <li>
          <button type="button" onClick={copy} className={SHARE_PILL}>
            <span aria-live="polite">{copied ? "Link copied" : "Copy link"}</span>
          </button>
        </li>
        {links.map(({ name, href }) => (
          <li key={name}>
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${name}`} className={SHARE_PILL}>
              {name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
