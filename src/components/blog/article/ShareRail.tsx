"use client";

import Image from "@/components/ui/ZoomImage";
import { useEffect, useState } from "react";
import { EYEBROW, SHARE_PILL } from "./articleUi";

// "Share rail (sticky)" in Figma: a 160px column of label and icon pills beside the article on desktop
// (1022:49273); on mobile a row of 46px icon circles after the tags (1022:49832).

function useCopyLink(url: string) {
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

  return { copied, copy };
}

function ShareIcon({ name }: { name: string }) {
  return <Image src={`/images/blog/share-${name}.svg`} alt="" width={16} height={16} className="size-4 shrink-0" />;
}

/** Bubble that confirms a copied link where the control has no room for the words. */
const COPIED_NOTE =
  "absolute z-10 rounded-full bg-[#111111] px-3 py-[6px] text-[12px] leading-[1.2] font-medium tracking-normal whitespace-nowrap text-white normal-case";

export function ShareRail({ url, title }: { url: string; title: string }) {
  const { copied, copy } = useCopyLink(url);

  const links = [
    { name: "WhatsApp", icon: "whatsapp", href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
    {
      name: "LinkedIn",
      icon: "linkedin",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    },
    {
      name: "X/Twitter",
      icon: "x",
      href: `https://x.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
    },
  ];

  return (
    <div className="order-last flex items-center gap-3 md:sticky md:top-6 md:order-none md:w-[160px] md:shrink-0 md:flex-col md:items-stretch md:self-start">
      <p id="share-label" className={`${EYEBROW} text-[#8A8A8A]`}>
        Share
      </p>
      <ul aria-labelledby="share-label" className="m-0 flex list-none items-center gap-3 p-0 md:flex-col md:items-start">
        <li>
          <button type="button" onClick={copy} aria-label="Copy link" className={`${SHARE_PILL} relative`}>
            <span aria-hidden="true" className="hidden md:inline">
              {copied ? "Link copied" : "Copy link"}
            </span>
            <ShareIcon name="link" />
            {copied && (
              <span aria-hidden="true" className={`${COPIED_NOTE} bottom-full left-1/2 mb-2 -translate-x-1/2 md:hidden`}>
                Link copied
              </span>
            )}
          </button>
          <span aria-live="polite" className="sr-only">
            {copied ? "Link copied" : ""}
          </span>
        </li>
        {links.map(({ name, icon, href }) => (
          <li key={name}>
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${name}`} className={SHARE_PILL}>
              <span className="hidden md:inline">{name}</span>
              <ShareIcon name={icon} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Mobile only: the round button on the cover opens the phone's share sheet, or copies the link where there is none. */
export function CoverShareButton({ url, title }: { url: string; title: string }) {
  const { copied, copy } = useCopyLink(url);

  const share = async () => {
    if (!navigator.share) return copy();
    try {
      await navigator.share({ title, url });
    } catch {
      // The reader closed the share sheet.
    }
  };

  return (
    <div className="absolute top-[9px] right-[9px] md:hidden">
      {/* before: a 46px touch area around the 30px circle */}
      <button
        type="button"
        onClick={share}
        aria-label="Share this article"
        className="relative flex size-[30px] items-center justify-center rounded-full bg-black/[0.63] before:absolute before:-inset-2"
      >
        <Image src="/images/blog/share-upload.svg" alt="" width={14} height={14} className="size-[14px]" />
      </button>
      <span aria-live="polite">{copied && <span className={`${COPIED_NOTE} top-1/2 right-full mr-2 -translate-y-1/2`}>Link copied</span>}</span>
    </div>
  );
}
