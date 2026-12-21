// Shared pieces for the Resources page: Figma WebReDesign "ResourcesPage - Desktop" (426:18743, the md: classes)
// and "ResourcesPage - Mobile" (426:19710, the base classes).

import { BUTTON_PRIMARY as ARTICLE_BUTTON_PRIMARY } from "@/components/blog/article/articleUi";
import { INTER } from "@/components/home/shared";

export {
  ANTON,
  Arrow,
  BUTTON_OUTLINE,
  INTER,
  TEXT_LINK,
} from "@/components/blog/article/articleUi";

/** 28 x 2 pink rule and 12px semibold caps with 14% letter-spacing. */
export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={`${INTER} m-0 flex items-center gap-[12px] text-[12px] font-semibold leading-[1.2] tracking-[0.14em] text-[#E6007E] uppercase ${className}`}
    >
      <span aria-hidden="true" className="block h-[2px] w-7 shrink-0 bg-[#E6007E]" />
      {children}
    </p>
  );
}

/** Primary CTA button: 4px corners on mobile, pill corners on desktop (matching Figma ResourcesPage). */
export const BUTTON_PRIMARY = ARTICLE_BUTTON_PRIMARY.replace("rounded-[4px]", "rounded-[4px] md:rounded-full");

/** BUTTON_PRIMARY sized to its label on mobile as well (mobile "Explore Resources", "Request Access"). */
export const BUTTON_PRIMARY_FIT = BUTTON_PRIMARY.replace(" w-full ", " ");

/** "Button/Outline Light": white outline on dark sections; full width on mobile, auto width on desktop; pill on desktop. */
export const BUTTON_OUTLINE_LIGHT = `${INTER} inline-flex h-[50px] w-full items-center justify-center gap-[10px] rounded-[4px] md:rounded-full border-[1.5px] border-white px-6 text-[18px] leading-none font-semibold whitespace-nowrap text-white transition-colors hover:bg-white hover:text-[#111111] md:h-auto md:w-auto md:pl-7 md:pr-6 md:py-4 md:text-[15px] md:leading-[1.2]`;

/** Filled pink pill with white caps (cards' category tag). */
export const TOPIC_TAG = `${INTER} inline-flex items-center rounded-full bg-[#E6007E] px-[10px] py-[6px] text-[11px] leading-normal font-semibold tracking-[1.76px] text-white uppercase whitespace-nowrap md:px-3 md:py-[5px] md:text-[12px] md:leading-[1.2] md:tracking-[0.14em]`;

/** Outlined pink pill ("Tag" component). */
export const OUTLINE_TAG = `${INTER} inline-flex items-center rounded-full border-[1.5px] border-[#E6007E] px-3 py-[7px] text-[12px] leading-normal font-semibold tracking-[1.92px] text-[#E6007E] uppercase whitespace-nowrap md:border md:py-[6px] md:leading-[1.2] md:tracking-[0.14em]`;
