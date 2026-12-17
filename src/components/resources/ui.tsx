// Shared pieces for the Resources page: Figma WebReDesign "ResourcesPage - Desktop" (426:18743, the md: classes)
// and "ResourcesPage - Mobile" (426:19710, the base classes).

import { BUTTON_PRIMARY } from "@/components/blog/article/articleUi";
import { INTER } from "@/components/home/shared";

export {
  ANTON,
  Arrow,
  BEBAS,
  BUTTON_OUTLINE,
  BUTTON_PRIMARY,
  INTER,
  TEXT_LINK,
} from "@/components/blog/article/articleUi";

/** 28 x 2 pink rule and 12px caps: medium with 2.88 tracking on mobile, semibold with 1.68 on desktop. */
export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={`${INTER} m-0 flex items-center gap-3 text-[12px] leading-normal font-medium tracking-[2.88px] text-[#E6007E] uppercase md:leading-[1.2] md:font-semibold md:tracking-[1.68px] ${className}`}
    >
      <span aria-hidden="true" className="block h-[2px] w-7 shrink-0 bg-[#E6007E]" />
      {children}
    </p>
  );
}

/** BUTTON_PRIMARY sized to its label on mobile as well (mobile "Explore Resources", "Request Access"). */
export const BUTTON_PRIMARY_FIT = BUTTON_PRIMARY.replace(" w-full ", " ");

/** "Button/Outline Light": white outline on dark sections; full width on mobile, auto width on desktop; 4px corners. */
export const BUTTON_OUTLINE_LIGHT = `${INTER} inline-flex h-[50px] w-full items-center justify-center gap-[10px] rounded-[4px] border-[1.5px] border-white px-6 text-[18px] leading-none font-semibold whitespace-nowrap text-white transition-colors hover:bg-white hover:text-[#111111] md:h-auto md:w-auto md:pl-7 md:pr-6 md:py-4 md:text-[15px] md:leading-[1.2]`;

/** Filled pink pill with white caps (cards' category tag). */
export const TOPIC_TAG = `${INTER} inline-flex items-center rounded-full bg-[#E6007E] px-[10px] py-[6px] text-[11px] leading-normal font-semibold tracking-[1.76px] text-white uppercase whitespace-nowrap md:px-3 md:py-[5px] md:text-[12px] md:leading-[1.2] md:tracking-[1.68px]`;

/** Outlined pink pill ("Tag" component). */
export const OUTLINE_TAG = `${INTER} inline-flex items-center rounded-full border-[1.5px] border-[#E6007E] px-3 py-[7px] text-[12px] leading-normal font-semibold tracking-[1.92px] text-[#E6007E] uppercase whitespace-nowrap md:border md:py-[6px] md:leading-[1.2] md:tracking-[1.68px]`;
