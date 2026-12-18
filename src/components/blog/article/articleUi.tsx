// Shared styles for the blog article page: Figma WebReDesign "BlogPage - Desktop" (494:6836, the md: classes)
// and "BlogPage - Mobile" (494:6994, the base classes).

import { ArrowRight } from "lucide-react";
import { ANTON, INTER } from "@/components/home/shared";

export { ANTON, INTER };
export const BEBAS = "font-[family-name:var(--font-bebas)]";

/** Eyebrow: Inter bold 16px caps, line-height 100%, no letter-spacing. */
export const EYEBROW = `${INTER} m-0 text-[16px] font-bold leading-none tracking-normal uppercase`;

const PILL_BASE = `${INTER} inline-flex items-center rounded-full py-[6px] text-[12px] leading-[1.2] font-semibold uppercase whitespace-nowrap`;
export const TOPIC_PILL = `${PILL_BASE} px-[14px] tracking-[1.68px] bg-[#E6007E] text-white`;
export const TAG_PILL = `${PILL_BASE} px-[14px] tracking-[1.68px] bg-[#F5F5F5] text-[#111111]`;
/** Share pills are tighter on mobile so four fit beside the label. */
export const SHARE_PILL = `${PILL_BASE} px-[10px] tracking-[0.72px] border border-[#E2E2E2] bg-white text-[#111111] transition-colors hover:border-[#111111] md:px-[14px] md:tracking-[1.68px]`;

/** Section titles: Anton 40 / 1 on mobile, 64 / 0.95 on desktop. */
export const SECTION_TITLE = `${ANTON} m-0 text-[40px] leading-none uppercase md:text-[64px] md:leading-[0.95]`;

/** Full-width 50px buttons on mobile; auto-width on desktop. 4px radius throughout (CTA/Primary). */
const BUTTON_BASE = `${INTER} inline-flex h-[50px] w-full items-center justify-center gap-[10px] rounded-[4px] px-6 text-[18px] leading-none font-semibold whitespace-nowrap transition-colors md:h-auto md:w-auto md:pl-7 md:pr-6 md:py-4 md:text-[15px] md:leading-[1.2]`;
export const BUTTON_PRIMARY = `${BUTTON_BASE} bg-[#E6007E] text-white hover:bg-[#C4006B]`;
export const BUTTON_OUTLINE = `${BUTTON_BASE} border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white md:border-[1.5px]`;

/** Pink "Text Link": 15px semibold with a 16px arrow. */
export const TEXT_LINK = `${INTER} inline-flex items-center gap-2 text-[15px] leading-[1.2] font-semibold whitespace-nowrap text-[#E6007E]`;

export function Arrow({ className = "" }: { className?: string }) {
  return <ArrowRight aria-hidden="true" size={16} strokeWidth={2} absoluteStrokeWidth className={`shrink-0 ${className}`} />;
}
