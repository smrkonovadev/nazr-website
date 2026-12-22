"use client";

import type { LucideIcon } from "lucide-react";
import { ArrowRight, RotateCcw, Shield, Smartphone, Truck } from "lucide-react";
import { ANTON, INTER, Eyebrow, Icon } from "./ui";

// Figma "02 What Do You Need Help With": desktop node 426:17719 (1440 x 525, four 285 x 194 tiles),
// mobile node 426:18311 (a list of numbered cards with longer copy). Each one opens its FAQ tab.

const CATEGORIES: { title: string; text: string; mobileText: string; icon: LucideIcon }[] = [
  {
    title: "PRODUCTS",
    text: "On Me, Sip Check and NAZR 360° Bundle.",
    mobileText: "Questions about On Me, Sip Check and NAZR 360° Bundle.",
    icon: Shield,
  },
  {
    title: "THE APP",
    text: "Downloads, features, account setup and SOS.",
    mobileText: "Questions about app downloads, features, account setup and SOS functionality.",
    icon: Smartphone,
  },
  {
    title: "ORDERS & DELIVERY",
    text: "Confirmation, shipping, tracking and delivery.",
    mobileText: "Questions about order confirmation, shipping, tracking and delivery.",
    icon: Truck,
  },
  {
    title: "RETURNS & LEGAL",
    text: "Returns, refunds, exchanges, privacy and policies.",
    mobileText: "Information about returns, refunds, exchanges, privacy and policies.",
    icon: RotateCcw,
  },
];

export function HelpCategories({ onOpenTab }: { onOpenTab: (tab: number) => void }) {
  return (
    <section aria-labelledby="help-categories-heading" className={`${INTER} w-full bg-[#111111] px-4 py-14 md:px-[120px]`}>
      <div className="flex flex-col items-center gap-3 text-center md:items-start md:gap-4 md:text-left">
        <Eyebrow className="translate-y-[-4px] md:translate-y-[0px] ">Find what you need</Eyebrow>
        <h2 id="help-categories-heading" className={`${ANTON} m-0 text-[40px] leading-none text-white md:text-[64px] md:leading-[0.95] md:whitespace-nowrap`}>
          WHAT DO YOU NEED HELP WITH?
        </h2>
      </div>

      {/* Mobile: numbered cards */}
      <ul className="m-0 mt-6 flex list-none flex-col gap-3 p-0 md:hidden">
        {CATEGORIES.map((c, i) => (
          <li key={c.title}>
            <button
              type="button"
              onClick={() => onOpenTab(i)}
              className="group flex w-full items-start gap-4 rounded-[16px] bg-[#252525] p-5 text-left transition-colors active:bg-[#2E2E2E]"
            >
              <span className="icon-grad flex shrink-0 rounded-[12px] bg-[#E6007E] p-3 text-white">
                <Icon icon={c.icon} size={28} />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-[6px]">
                <span className={`${ANTON} whitespace-pre-wrap text-[24px] leading-none text-white`}>
                  {String(i + 1).padStart(2, "0")}
                  {"  "}
                  {c.title}
                </span>
                <span className="text-[16px] leading-[1.55] text-[#BDBDBD]">{c.mobileText}</span>
              </span>
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full border-[1.5px] border-white text-white transition-colors group-hover:bg-white group-hover:text-[#111111]">
                <Icon icon={ArrowRight} size={18} />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Desktop: four tiles */}
      <ul className="m-0 mt-8 hidden list-none grid-cols-4 gap-5 p-0 md:grid">
        {CATEGORIES.map((c, i) => (
          <li key={c.title}>
            <button
              type="button"
              onClick={() => onOpenTab(i)}
              className="group flex h-full w-full flex-col items-start gap-[14px] rounded-[20px] bg-[#252525] p-6 text-left transition-colors hover:bg-[#2E2E2E]"
            >
              <span className="flex w-full items-center justify-between">
                <span className="icon-grad flex rounded-[12px] bg-[#E6007E] p-[11px] text-white">
                  <Icon icon={c.icon} size={22} />
                </span>
                <Icon icon={ArrowRight} size={18} className="text-white transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className={`${ANTON} text-[30px] leading-none text-white`}>{c.title}</span>
              <span className="text-[16px] leading-[1.55] text-[#BDBDBD]">{c.text}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
