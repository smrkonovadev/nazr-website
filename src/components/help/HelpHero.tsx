"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Check, MessageCircle, Package, RotateCcw, Search, TriangleAlert } from "lucide-react";
import { ANTON, INTER, Eyebrow, Icon, scrollToId } from "./ui";
import { FAQ_TABS, RAISE_REQUEST_HREF, RESPONSE_TIME, SECTION, WHATSAPP_URL } from "./helpData";

// Figma "01 Help Hero" (desktop node 426:17677, 1440 x 606; mobile node 426:18280): copy on the left
// and the "Quick Actions" card on the right. The search bar searches the FAQs further down the page.

type Result = { tab: number; index: number; q: string; tabLabel: string };

function searchFaqs(query: string): Result[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const results: Result[] = [];
  FAQ_TABS.forEach((tab, t) =>
    tab.items.forEach((item, i) => {
      const text = `${item.q} ${item.a} ${tab.label}`.toLowerCase();
      if (words.every((w) => text.includes(w))) results.push({ tab: t, index: i, q: item.q, tabLabel: tab.label });
    }),
  );
  return results.slice(0, 6);
}

type Action = {
  title: string;
  sub: string;
  subMobile?: string;
  icon: LucideIcon;
  highlight?: boolean;
  desktopOnly?: boolean;
  target?: string;
  href?: string;
  external?: boolean;
};

// Mobile (node 426:18288) drops "Report a damaged or wrong item" and the Raise a Request band.
// Both request actions open the Raise a Request page (/help/request).
const ACTIONS: Action[] = [
  { title: "Track my order", sub: "Check your delivery status", icon: Package, target: SECTION.track },
  {
    title: "Report a damaged or wrong item",
    sub: "Opens the Raise a Request form",
    icon: TriangleAlert,
    highlight: true,
    desktopOnly: true,
    href: RAISE_REQUEST_HREF,
  },
  {
    title: "Return or replace an item",
    sub: "Opens the Raise a Request form",
    subMobile: "Start a request",
    icon: RotateCcw,
    href: RAISE_REQUEST_HREF,
  },
  { title: "Chat on WhatsApp", sub: "Talk to our support team", icon: MessageCircle, href: WHATSAPP_URL, external: true },
];

function QuickAction({ action }: { action: Action }) {
  const { title, sub, subMobile, icon, highlight, desktopOnly, target, href, external } = action;
  const className = `group w-full items-center gap-4 rounded-[16px] p-4 text-left transition-colors md:gap-[14px] md:rounded-[14px] md:pl-[14px] md:pr-4 md:py-[14px] ${
    desktopOnly ? "hidden md:flex" : "flex"
  } ${highlight ? "bg-[#E6007E] hover:bg-[#C4006B]" : "bg-[#252525] hover:bg-[#2E2E2E]"}`;
  const body = (
    <>
      <span className={`flex shrink-0 rounded-[12px] p-[10px] text-white md:p-[9px] ${highlight ? "bg-[#111111]" : "icon-grad bg-[#E6007E]"}`}>
        <Icon icon={icon} size={20} className="md:size-[18px]" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-[2px]">
        <span className="text-[16px] leading-[1.4] font-semibold text-white md:text-[18px] md:whitespace-nowrap">{title}</span>
        <span className={`text-[12px] leading-[1.5] ${highlight ? "text-white" : "text-[#BDBDBD]"}`}>
          {subMobile ? (
            <>
              <span className="md:hidden">{subMobile}</span>
              <span className="hidden md:inline">{sub}</span>
            </>
          ) : (
            sub
          )}
        </span>
      </span>
      <Icon icon={ArrowRight} size={18} className="text-white transition-transform group-hover:translate-x-0.5" />
    </>
  );

  if (href && external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {body}
      </a>
    );
  }
  if (href) {
    return (
      <Link href={href} className={className}>
        {body}
      </Link>
    );
  }
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        scrollToId(target!);
        if (target === SECTION.track) document.getElementById("track-order-id")?.focus({ preventScroll: true });
      }}
    >
      {body}
    </button>
  );
}

export function HelpHero({ onOpenFaq }: { onOpenFaq: (tab: number, index: number) => void }) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const results = useMemo(() => searchFaqs(query), [query]);
  const listId = useId();
  const showList = focused && query.trim().length > 0;

  const pick = (r: Result) => {
    setFocused(false);
    onOpenFaq(r.tab, r.index);
  };

  return (
    <section aria-labelledby="help-heading" className={`${INTER} w-full bg-white text-[#111111] px-4 py-10 md:px-[120px] md:py-14`}>
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-16">
        <div className="flex flex-col items-center gap-6 md:flex-1 md:items-start">
          <div className="flex flex-col items-center gap-3 md:items-start md:gap-6">
            <Eyebrow className="translate-y-[-4px] md:translate-y-[8px] ">NAZR Support</Eyebrow>
            <h1 id="help-heading" className={`${ANTON} m-0 text-center text-[48px] leading-none md:w-[497px] md:text-left md:text-[80px] md:leading-[90px]`}>
              HOW CAN WE <span className="text-[#E6007E]">HELP</span> YOU?
            </h1>
          </div>
          <p className="m-0 text-center text-[16px] leading-[22px] text-[#111111]/64 md:text-left md:leading-[22px] md:text-[#5C5C5C]">
            <span className="md:hidden">Answers about our products, app or your order — or reach our support team.</span>
            <span className="hidden md:inline">
              Looking for answers about our products, app or your order? Find the information you need or connect with our
              support team.
            </span>
          </p>

          <form
            role="search"
            className="relative w-full"
            onSubmit={(e) => {
              e.preventDefault();
              if (results[0]) pick(results[0]);
            }}
          >
            <label className="flex h-[52px] w-full items-center gap-3 rounded-[12px] border border-[#111111]/12 bg-[#F5F5F5] px-4 focus-within:ring-2 focus-within:ring-[#E6007E]/40 md:h-[60px] md:rounded-[14px] md:border-0 md:px-5">
              <Icon icon={Search} size={20} className="text-[#5C5C5C]" />
              <span className="sr-only">Search the FAQs</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setQuery("");
                }}
                placeholder="Search for help..."
                aria-controls={showList ? listId : undefined}
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent text-[16px] leading-[1.6] text-[#111111] outline-none placeholder:text-[14px] placeholder:text-[#111111]/48 md:placeholder:text-[16px] md:placeholder:text-[#8A8A8A] [&::-webkit-search-cancel-button]:hidden"
              />
            </label>

            {showList && (
              <div
                id={listId}
                className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-[14px] border border-[#E2E2E2] bg-white shadow-[0_12px_32px_rgba(17,17,17,0.12)]"
              >
                {results.length ? (
                  <ul className="m-0 list-none p-1.5">
                    {results.map((r) => (
                      <li key={`${r.tab}-${r.index}`}>
                        <button
                          type="button"
                          // Keep the input focused until the click lands.
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => pick(r)}
                          className="flex w-full items-center justify-between gap-4 rounded-[10px] px-3.5 py-3 text-left hover:bg-[#F5F5F5] focus-visible:bg-[#F5F5F5] focus-visible:outline-none"
                        >
                          <span className="text-[15px] leading-[1.4] font-medium text-[#111111]">{r.q}</span>
                          <span className="shrink-0 text-[12px] leading-[1.5] text-[#8A8A8A]">{r.tabLabel}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="m-0 px-5 py-4 text-[14px] leading-[1.55] text-[#5C5C5C]">
                    No answers match that yet.{" "}
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#E6007E] underline-offset-2 hover:underline">
                      Ask us on WhatsApp
                    </a>
                  </p>
                )}
              </div>
            )}
          </form>

          <p className="m-0 hidden items-start gap-2 text-[14px] leading-[1.55] text-[#5C5C5C] md:flex">
            <Icon icon={Check} size={16} className="mt-[3px] text-[#E6007E]" />
            {RESPONSE_TIME}
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 rounded-[16px] bg-[#111111] p-5 md:w-[500px] md:shrink-0 md:gap-[10px] md:rounded-[24px] md:p-6">
          <p className="m-0 text-[12px] font-semibold leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E]">Quick actions</p>
          {ACTIONS.map((action) => (
            <QuickAction key={action.title} action={action} />
          ))}
        </div>
      </div>
    </section>
  );
}
