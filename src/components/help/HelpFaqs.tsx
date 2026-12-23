"use client";

import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { ANTON, INTER, Eyebrow, Icon } from "./ui";
import { FAQ_TABS, SECTION } from "./helpData";

// Figma "06 FAQs" (desktop node 426:17856, 1440 x 1236; mobile node 426:18348): tabs over an accordion.
// The tab and the open row live in HelpCentre so the hero search and the category tiles can set them.

export const faqRowId = (tab: number, index: number) => `faq-${tab}-${index}`;

export function HelpFaqs({
  tab,
  open,
  onTab,
  onToggle,
}: {
  tab: number;
  open: number | null;
  onTab: (tab: number) => void;
  onToggle: (index: number | null) => void;
}) {
  const items = FAQ_TABS[tab].items;

  return (
    <section id={SECTION.faqs} aria-labelledby="faqs-heading" className={`${INTER} w-full scroll-mt-4 bg-white text-[#111111] px-4 py-14 md:px-[120px]`}>
      <div className="flex flex-col items-center gap-3 text-center md:items-start md:gap-4 md:text-left">
        <Eyebrow className="translate-y-[-4px] md:translate-y-[0px] ">Got Questions?</Eyebrow>
        <h2 id="faqs-heading" className={`md:-mb-[19.1px] ${ANTON} m-0 text-[40px] leading-none md:w-[760px] md:text-[64px] md:leading-[72px]`}>
          <span className="max-md:whitespace-nowrap">ANSWERS TO YOUR MOST</span>{" "}
          <br className="md:hidden" />
          <span className="max-md:whitespace-nowrap">COMMON QUESTIONS.</span>
        </h2>
      </div>

      {/* Mobile (node 426:18352): a 2 x 2 grid with a question count. Desktop: one pill bar. */}
      <div role="tablist" aria-label="FAQ topics" className="mt-6 md:mt-10">
        <div className="grid grid-cols-2 gap-2 md:inline-flex md:gap-[6px] md:rounded-[8px] md:bg-[#F5F5F5] md:p-[6px]">
          {FAQ_TABS.map((t, i) => {
            const active = i === tab;
            return (
              <button
                key={t.label}
                type="button"
                role="tab"
                id={`faq-tab-${i}`}
                aria-selected={active}
                aria-controls="faq-panel"
                onClick={() => onTab(i)}
                className={`flex items-center justify-between gap-2 whitespace-nowrap rounded-[4px] px-4 py-3 text-[14px] leading-[1.2] font-semibold transition-colors md:px-[22px] md:text-[15px] ${
                  active ? "bg-[#111111] text-white" : "bg-[#F5F5F5] text-[#111111] md:bg-transparent md:text-[#5C5C5C] md:hover:text-[#111111]"
                }`}
              >
                {t.label}
                <span className={`text-[12px] font-normal md:hidden ${active ? "text-[#E6007E]" : "text-[#111111]/64"}`}>
                  {t.items.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div id="faq-panel" role="tabpanel" aria-labelledby={`faq-tab-${tab}`} className="mt-6 md:mt-10">
      <ul className="m-0 list-none p-0">
        {items.map((item, i) => {
          const isOpen = open === i;
          const id = faqRowId(tab, i);
          return (
            <li key={item.q} id={id} className="scroll-mt-24 border-t border-[#E2E2E2] py-6">
              <h3 className="m-0">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${id}-answer`}
                  onClick={() => onToggle(isOpen ? null : i)}
                  className="group flex w-full items-center gap-6 text-left"
                >
                  <span className="flex-1 text-[16px] leading-[1.4] font-semibold md:text-[18px]">{item.q}</span>
                  <span
                    aria-hidden="true"
                    className={`flex size-8 shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors ${
                      isOpen
                        ? "border-transparent bg-[#E6007E] text-white"
                        : "border-[#111111] text-[#111111] group-hover:bg-[#111111] group-hover:text-white"
                    }`}
                  >
                    <Icon icon={isOpen ? Minus : Plus} size={16} />
                  </span>
                </button>
              </h3>
              <div id={`${id}-answer`} hidden={!isOpen} className="pt-[14px]">
                <p className="m-0 text-[16px] leading-[22px] text-[#5C5C5C]">
                  {item.a}
                  {item.links?.map((l) =>
                    l.external ? (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-3 font-semibold text-[#E6007E] underline-offset-2 hover:underline"
                      >
                        {l.label} <span aria-hidden="true">→</span>
                      </a>
                    ) : (
                      <Link key={l.href} href={l.href} className="ml-3 font-semibold text-[#E6007E] underline-offset-2 hover:underline">
                        {l.label} <span aria-hidden="true">→</span>
                      </Link>
                    ),
                  )}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
      </div>
    </section>
  );
}
