// Shared pieces for the Community page sections. Mobile-first classes follow Figma WebReDesign
// "Community Page - Mobile" (node 986:44125); md: is "CommunityPage - Desktop" (node 986:44509).

import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Image as ImageGlyph } from "lucide-react";
import { ANTON, INTER, NazrLabel, OwlIcon, SmallArrow } from "@/components/home/shared";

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

// 28 x 2 rule + caps label. Mobile (Figma "Community Page - Mobile", Nazr 2:4283): Inter Medium 12, 24% tracking,
// 12px gap. Desktop follows Figma "Eyebrow" (Nazr 1:10):
// size "sm" is Inter Semi Bold 12 / 1.2 with 14% tracking; size "lg" (Voices, Join) is Inter Bold 16 / 1.2,
// 14% tracking; both with a 12px gap. Tones: "pink" #EC008C, "voices" #E6007E, "join" black on mobile and
// white on desktop (the pink Join band).
export function Eyebrow({
  children,
  tone = "pink",
  size = "sm",
  className = "",
  as: Tag = "p",
}: {
  children: React.ReactNode;
  tone?: "pink" | "voices" | "join";
  size?: "sm" | "lg";
  className?: string;
  // The element to render, e.g. "h2" when the eyebrow is the section's heading. Defaults to <p>.
  as?: "p" | "span" | "div" | "h2" | "h3";
}) {
  const color = {
    pink: "text-[#E6007E] md:text-[#EC008C]",
    voices: "text-[#E6007E]",
    join: "text-[#111111] md:text-white",
  }[tone];
  const rule = {
    pink: "bg-[#E6007E] md:bg-[#EC008C]",
    voices: "bg-[#E6007E]",
    join: "bg-[#111111] md:bg-white",
  }[tone];
  const desktop = size === "sm" ? "md:leading-[17px] md:font-semibold" : "md:leading-[17px] md:font-bold";
  return (
    <Tag
      className={`${INTER} m-0 flex items-center gap-3 text-[14px] font-medium leading-[15px] tracking-[0.24em] uppercase whitespace-nowrap md:tracking-[0.14em] ${desktop} ${color} ${className}`}
    >
      <span aria-hidden="true" className={`block w-7 h-[2px] shrink-0 ${rule}`} />
      {children}
    </Tag>
  );
}

// Section headings: Anton caps, 40px on mobile and 64px on desktop.
export const H2 = `${ANTON} m-0 uppercase text-[40px] leading-none md:text-[64px]`;

// Mobile buttons are 52px tall with 4px corners and 18px labels. Desktop follows Figma "Button/Primary"
// and "Button/Outline Light": pill, 16px 24px 16px 28px padding, Inter Semi Bold 15 / 1.2, 10px gap and an
// always-visible 16px arrow.
const BUTTON = `${INTER} inline-flex h-[52px] items-center justify-center gap-3 rounded-[4px] px-6 text-[18px] leading-[normal] font-semibold text-white whitespace-nowrap transition-colors md:h-auto md:gap-[10px] md:pl-7 md:pr-6 md:py-4 md:text-[15px] md:leading-[1.2]`;

export const BUTTON_STYLES = {
  pink: `${BUTTON} bg-[#E6007E] hover:bg-[#C4006B]`,
  black: `${BUTTON} bg-[#111111] hover:bg-[#2E2E2E]`,
  // The 1.5px outline is an inset shadow (browsers round a 1.5px border down to 1px); the desktop
  // padding makes up for the border.
  outlineLight: `${BUTTON} shadow-[inset_0_0_0_1.5px_#ffffff] md:py-[17.5px]! md:pr-[25.5px]! md:pl-[29.5px]! hover:bg-white hover:text-[#111111]`,
} as const;

type ButtonLinkProps = {
  href: string;
  variant: keyof typeof BUTTON_STYLES;
  className?: string;
  ariaLabel?: string;
  /** A NAZR button: the owl before the word NAZR and no arrow (site-wide button rule). */
  owl?: boolean;
  children: React.ReactNode;
};

// External links open in a new tab; in-site links go through next/link.
export function ButtonLink({ href, variant, className = "", ariaLabel, owl = false, children }: ButtonLinkProps) {
  const cls = `${BUTTON_STYLES[variant]} ${className}`;
  const content = owl ? (
    typeof children === "string" ? (
      <NazrLabel text={children} />
    ) : (
      <>
        <OwlIcon />
        {children}
      </>
    )
  ) : (
    <>
      {children}
      <SmallArrow className="btn-arrow h-[12px] w-[14px] md:hidden" />
      <Icon icon={ArrowRight} size={16} className="hidden md:block" />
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
