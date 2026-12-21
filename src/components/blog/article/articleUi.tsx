// Shared styles for the blog article page: Figma WebReDesign "BlogPage - Desktop" (1022:49229, the md: classes)
// and "BlogPage - Mobile" (1022:49466, the base classes).

import { ArrowRight } from "lucide-react";
import { ANTON, INTER } from "@/components/home/shared";

export { ANTON, INTER };

/** Eyebrow: Inter semibold 12px caps, 1.68px letter-spacing. */
export const EYEBROW = `${INTER} m-0 text-[12px] font-semibold leading-[1.2] tracking-[1.68px] uppercase`;

const PILL_BASE = `${INTER} inline-flex items-center rounded-full py-[6px] text-[12px] leading-[1.2] font-semibold uppercase whitespace-nowrap`;
export const TOPIC_PILL = `${PILL_BASE} px-[14px] tracking-[1.68px] bg-[#E6007E] text-white`;
export const TAG_PILL = `${PILL_BASE} px-[14px] tracking-[1.68px] bg-[#F5F5F5] text-[#111111]`;
/** Share controls: 46px icon circles on mobile, label and icon pills on desktop. */
export const SHARE_PILL = `${PILL_BASE} size-[46px] justify-center gap-2 border border-[#E2E2E2] bg-white tracking-[1.68px] text-[#111111] transition-colors hover:border-[#111111] md:size-auto md:px-[14px]`;

/** Section titles: Anton 40 / 1 on mobile, 64 / 0.95 on desktop. */
export const SECTION_TITLE = `${ANTON} m-0 text-[40px] leading-none uppercase md:text-[64px] md:leading-[0.95]`;

/** Full-width 50px buttons on mobile; auto-width on desktop. 4px radius throughout (CTA/Primary). */
const BUTTON_BASE = `${INTER} inline-flex h-[50px] w-full items-center justify-center gap-[10px] rounded-[4px] px-6 text-[18px] leading-none font-semibold whitespace-nowrap transition-colors md:h-auto md:w-auto md:pl-7 md:pr-6 md:py-4 md:text-[15px] md:leading-[1.2]`;
export const BUTTON_PRIMARY = `${BUTTON_BASE} bg-[#E6007E] text-white hover:bg-[#C4006B]`;
export const BUTTON_OUTLINE = `${BUTTON_BASE} border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white md:border-[1.5px]`;

/** The article page's buttons are pills on desktop (the 4px corners stay on mobile). */
export const PILL = "md:!rounded-full";

/** The article page's arrows are always visible, on phones too, where they sit one space after the label. */
export const ARROW_ON =
  "btn-arrow btn-arrow-desktop-on transition-transform group-hover:translate-x-0.5 max-md:!mx-0 max-md:!max-w-none max-md:!opacity-100 max-md:![transform:none]";

/** Pink "Text Link": 15px semibold with a 16px arrow. */
export const TEXT_LINK = `${INTER} inline-flex items-center gap-2 text-[15px] leading-[1.2] font-semibold whitespace-nowrap text-[#E6007E]`;

export function Arrow({ className = "" }: { className?: string }) {
  return <ArrowRight aria-hidden="true" size={16} strokeWidth={2} absoluteStrokeWidth className={`shrink-0 ${className}`} />;
}
