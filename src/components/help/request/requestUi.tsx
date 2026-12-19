// Shared styles for the Raise a Request page (desktop Figma 494:7406 and its states, mobile 494:8196).
// md: is the desktop layout.

import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { ANTON, INTER, Icon } from "../ui";

export { ANTON, INTER, Icon };

/** 12px medium caps in pink, as the Figma step and card eyebrows. */
export const CAPS = `${INTER} m-0 text-[16px] font-bold leading-none tracking-normal uppercase text-[#E6007E]`;

export const LABEL = `${INTER} text-[14px] leading-[1.5] font-medium text-[#111111]`;

export const INPUT = `${INTER} w-full rounded-[12px] border border-[#111111]/12 bg-white px-4 text-[14px] leading-[1.5] text-[#111111] placeholder:text-[#111111]/48 outline-none transition-colors focus:border-[#111111]/40 aria-invalid:border-[1.5px] aria-invalid:border-[#E6007E]`;

/** Square-cornered buttons (4px), as in the request designs. */
export const BUTTON_PRIMARY = `${INTER} inline-flex items-center justify-center gap-[10px] rounded-[4px] bg-[#E6007E] px-7 font-semibold leading-[1.2] text-white whitespace-nowrap transition-colors hover:bg-[#C4006B] disabled:cursor-not-allowed disabled:opacity-60`;
export const BUTTON_OUTLINE = `${INTER} inline-flex items-center justify-center gap-[10px] rounded-[4px] border-[1.5px] border-[#111111] px-7 font-semibold leading-[1.2] text-[#111111] whitespace-nowrap transition-colors hover:bg-[#111111] hover:text-white disabled:cursor-not-allowed disabled:opacity-60`;

export function Arrow() {
  return <Icon icon={ArrowRight} size={18} className="btn-arrow" />;
}

/** "STEP 1" + Anton heading (24 mobile, 30 desktop), with an optional line under it. */
export function StepHeader({ step, title, sub, id }: { step: number; title: string; sub?: ReactNode; id?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <span className={CAPS}>Step {step}</span>
        <h2 id={id} className={`${ANTON} m-0 text-[24px] leading-none text-[#111111] md:text-[30px]`}>
          {title}
        </h2>
      </div>
      {sub && <p className={`${INTER} m-0 text-[12px] leading-[1.5] text-[#111111]/64 md:text-[14px]`}>{sub}</p>}
    </div>
  );
}

/** Pink inline message under a field or group. */
export function FieldError({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className={`${INTER} m-0 text-[12px] leading-[1.5] font-medium text-[#E6007E]`}>
      {children}
    </p>
  );
}

/**
 * Big selectable tile (issues and outcomes). Selected: 2px pink border; the issue tiles are tinted.
 * Desktop keeps 16px padding either way (55 tall, 57 selected, as in Figma). On mobile the padding
 * drops by 1px when selected so the label doesn't wrap at 390 wide.
 */
export function tileClass(selected: boolean, tinted: boolean) {
  return `${INTER} relative flex min-h-[54px] cursor-pointer items-center gap-2 rounded-[14px] md:gap-3 text-[14px] leading-[1.5] font-medium text-[#111111] transition-colors md:w-[228px] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#111111] ${
    selected
      ? `border-2 border-[#E6007E] p-[11px] md:p-4 ${tinted ? "bg-[linear-gradient(rgba(230,0,126,0.08),rgba(230,0,126,0.08)),linear-gradient(#fff,#fff)]" : "bg-white"}`
      : "border border-[#111111]/12 bg-white p-3 hover:border-[#111111]/32 md:p-4"
  }`;
}
