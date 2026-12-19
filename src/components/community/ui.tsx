// Shared pieces for the Community page sections. Mobile-first classes follow Figma WebReDesign
// "Community Page - Mobile" (node 426:14983); md: is "CommunityPage - Desktop" (node 528:8179).

import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Image as ImageGlyph } from "lucide-react";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";

export { ANTON, INTER };

// Figma's icons are Lucide icons with a 2px stroke at every size.
export function Icon({ icon: Glyph, size, className = "" }: { icon: LucideIcon; size: number; className?: string }) {
  return <Glyph aria-hidden="true" size={size} strokeWidth={2} absoluteStrokeWidth className={`shrink-0 ${className}`} />;
}

// The placeholder "image" glyph: 21px with a scaled 1.75 stroke at 48% white on mobile,
// 28px with a 2px stroke in #BDBDBD on desktop.
export function PlaceholderGlyph() {
  return (
    <>
      <ImageGlyph aria-hidden="true" size={21} strokeWidth={2} className="shrink-0 text-white/48 md:hidden" />
      <Icon icon={ImageGlyph} size={28} className="hidden text-[#BDBDBD] md:block" />
    </>
  );
}

// 28 x 2 rule + 12px caps. Mobile is medium weight with wider tracking; desktop is semibold.
// "pink" on most sections; "join" is black on mobile and white on desktop (the pink Join band).
export function Eyebrow({
  children,
  tone = "pink",
  className = "",
  as: Tag = "p",
}: {
  children: React.ReactNode;
  tone?: "pink" | "join";
  className?: string;
  // The element to render, e.g. "h2" when the eyebrow is the section's heading. Defaults to <p>.
  as?: "p" | "span" | "div" | "h2" | "h3";
}) {
  const color = tone === "pink" ? "text-[#E6007E] md:text-[#EC008C]" : "text-[#111111] md:text-white";
  const rule = tone === "pink" ? "bg-[#E6007E] md:bg-[#EC008C]" : "bg-[#111111] md:bg-white";
  return (
    <Tag
      className={`${INTER} m-0 flex items-center gap-[16px] text-[16px] font-bold leading-none tracking-normal uppercase ${color} ${className}`}
    >
      <span aria-hidden="true" className={`block w-7 h-[2px] shrink-0 ${rule}`} />
      {children}
    </Tag>
  );
}

// Section headings: Anton caps, 40px on mobile and 64px on desktop.
export const H2 = `${ANTON} m-0 uppercase text-[40px] leading-none md:text-[64px]`;

// Mobile buttons are 52px tall with 4px corners and 18px labels; desktop buttons are 15px. 4px corners throughout (CTA/Primary).
const BUTTON = `${INTER} inline-flex h-[52px] items-center justify-center gap-3 rounded-[4px] px-6 text-[18px] leading-[normal] font-semibold text-white whitespace-nowrap transition-colors md:h-auto md:gap-[10px] md:pl-7 md:pr-6 md:py-4 md:text-[15px] md:leading-[1.2]`;

export const BUTTON_STYLES = {
  pink: `${BUTTON} bg-[#E6007E] hover:bg-[#C4006B]`,
  black: `${BUTTON} bg-[#111111] hover:bg-[#2E2E2E]`,
  outlineLight: `${BUTTON} border-[1.5px] border-white hover:bg-white hover:text-[#111111]`,
} as const;

type ButtonLinkProps = {
  href: string;
  variant: keyof typeof BUTTON_STYLES;
  className?: string;
  ariaLabel?: string;
  children: React.ReactNode;
};

// External links open in a new tab; in-site links go through next/link.
export function ButtonLink({ href, variant, className = "", ariaLabel, children }: ButtonLinkProps) {
  const cls = `${BUTTON_STYLES[variant]} ${className}`;
  const content = (
    <>
      {children}
      <SmallArrow className="btn-arrow h-[12px] w-[14px] md:hidden" />
      <Icon icon={ArrowRight} size={16} className="btn-arrow hidden md:block" />
    </>
  );
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel} className={cls}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} aria-label={ariaLabel} className={cls}>
      {content}
    </Link>
  );
}
