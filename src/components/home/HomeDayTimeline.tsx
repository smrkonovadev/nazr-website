"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ANTON, INTER, ArrowRight, SHOP_LINKS, SmallArrow } from "./shared";

type Moment = {
  time: string;
  title: string;
  body: string;
  tag: string;
  cta: string;
  /** Fuller link name for search engines and screen readers; the visible text stays `cta`. */
  ctaLabel: string;
  href: string;
};

const MOMENTS: Moment[] = [
  {
    time: "8 AM",
    title: "The commute",
    body: "On Me clips onto your bag, so it's always within reach.",
    tag: "ON ME",
    cta: "Shop On Me",
    ctaLabel: "Shop On Me safety spray bag charm",
    href: SHOP_LINKS.onMe,
  },
  {
    time: "1 PM",
    title: "Packing for tonight",
    body: "NAZR 360° puts On Me and Sip Check in your bag together.",
    tag: "NAZR 360°",
    cta: "Shop the bundle",
    ctaLabel: "Shop the NAZR 360° safety gift set",
    href: SHOP_LINKS.bundle,
  },
  {
    time: "6 PM",
    title: "Heading out",
    body: "Press the volume button three times to send an SOS, no unlocking needed.",
    tag: "NAZR APP",
    cta: "Get the app",
    ctaLabel: "Get the NAZR safety app",
    href: "/nazrapp",
  },
  {
    time: "9 PM",
    title: "The night out",
    body: "Peel, stick, sip. Sip Check seals your drink in seconds.",
    tag: "SIP CHECK",
    cta: "Shop Sip Check",
    ctaLabel: "Shop Sip Check drink cover stickers",
    href: SHOP_LINKS.sipCheck,
  },
  {
    time: "11 PM",
    title: "The ride back",
    body: "Shield Mode checks in on your trip. Miss one and your Trusted Circle is alerted.",
    tag: "NAZR APP",
    cta: "Get the app",
    ctaLabel: "Get the NAZR safety app",
    href: "/nazrapp",
  },
  {
    time: "1 AM",
    title: "The last stretch",
    body: "On Me glows in the dark, so it is easy to find on a dark street.",
    tag: "ON ME",
    cta: "Shop On Me",
    ctaLabel: "Shop On Me safety spray bag charm",
    href: SHOP_LINKS.onMe,
  },
];

// Underlined label; the arrow only appears on hover/focus (global .btn-arrow rule), and hovering the link
// lights up its card (onActivate).
function MomentLink({ moment, onActivate }: { moment: Moment; onActivate: () => void }) {
  const className = `${INTER} inline-flex items-center gap-[8px] text-[14px] leading-[17px] font-bold text-white hover:text-[#EC008C] transition-colors`;
  const content = (
    <>
      <span className="underline decoration-1 underline-offset-[4px]">{moment.cta}</span>
      <SmallArrow strokeWidth={1.8} className="btn-arrow md:hidden w-[12px] h-[10px] text-[#E6007E]" />
      <ArrowRight className="btn-arrow hidden md:block w-[12px] h-[12px] text-[#EC008C]" />
    </>
  );
  return moment.href.startsWith("http") ? (
    <a href={moment.href} aria-label={moment.ctaLabel} className={className} onMouseEnter={onActivate} onFocus={onActivate}>
      {content}
    </a>
  ) : (
    <Link href={moment.href} aria-label={moment.ctaLabel} className={className} onMouseEnter={onActivate} onFocus={onActivate}>
      {content}
    </Link>
  );
}

// Desktop geometry: cards are 206px wide with a 12px gap; the rail spans from the center
// of the first node (8 AM) to the center of the last node (1 AM).
const CARD_W = 206;
const GAP = 12;
const dotX = (i: number) => i * (CARD_W + GAP) + CARD_W / 2;
const RAIL_START = dotX(0);
const RAIL_END = dotX(MOMENTS.length - 1);
const RAIL_WIDTH = RAIL_END - RAIL_START;

const STEP_MS = 1700;
const TRAVEL_MS = 900;

// Mobile uses a dedicated 48px track gutter beside cards with a 140px minimum height.
// Each rail segment joins adjacent nodes, including when a card grows to fit its copy.
//
// The pink fill travels along the rail from dot to dot while the section is on screen; when it reaches a
// dot, that moment's tag glows. Hovering or focusing a card jumps the fill there and pauses the tour.
export function HomeDayTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(-1);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused) return;
    const timer = setTimeout(
      () => setActive((a) => (a + 1) % MOMENTS.length),
      active === -1 ? 300 : STEP_MS,
    );
    return () => clearTimeout(timer);
  }, [inView, paused, active]);

  const clampedActive = Math.min(active, MOMENTS.length - 1);
  const reached = clampedActive >= 0 ? dotX(clampedActive) - RAIL_START : 0;

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#252525] text-white overflow-hidden px-4 pt-12 pb-9 md:px-[72px] md:pt-[91px] md:pb-0 md:h-[703px]"
    >
      <div className="md:border-b border-white/10 pb-6 md:flex md:items-end md:justify-between">
        <div className="flex flex-col gap-[16px]">
          <p className={`translate-y-[0px] md:translate-y-[0px] ${INTER} m-0 text-[14px] font-bold tracking-normal leading-none text-[#EC008C]`}>
            A DAY WITH NAZR
          </p>
          <h2 className={`${ANTON} m-0 md:ml-0 text-[36px] leading-[39.6px] md:mb-[26px] md:text-[64px] md:leading-[70px] text-white`}>
            8 AM TO 1 AM. COVERED.
          </h2>
        </div>
        <p className={`${INTER} m-0 mt-[15px] -mb-[24.8px] md:mt-0 md:mb-[34px] text-[16px] md:text-[17px] leading-[22px] md:leading-[21px] text-[#BDBDBD] md:text-right`}>
          One tool for every moment of your day.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative mt-6">
        {/* Desktop rail: bounded from 8 AM node center to 1 AM node center. */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-[63px] h-[4px]"
          style={{ left: RAIL_START, width: RAIL_WIDTH }}
        >
          <span className="absolute inset-0 rounded-full bg-[linear-gradient(90deg,#FFFFFF_0%,#F7A8D4_35%,#EC008C_100%)] opacity-25" />
          <span
            className="absolute inset-0 rounded-full bg-[linear-gradient(90deg,#FFFFFF_0%,#F7A8D4_35%,#EC008C_100%)] shadow-[0_0_14px_rgba(236,0,140,0.55)] transition-[clip-path] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
            style={{ clipPath: `inset(0 calc(100% - ${reached}px) 0 0)`, transitionDuration: `${TRAVEL_MS}ms` }}
          />
          {/* the travelling spark at the head of the fill */}
          <span
            className={`absolute top-1/2 w-[18px] h-[18px] -ml-[9px] -translate-y-1/2 rounded-full bg-white/90 blur-[6px] transition-[left,opacity] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none ${active >= 0 ? "opacity-100" : "opacity-0"}`}
            style={{ left: reached, transitionDuration: `${TRAVEL_MS}ms` }}
          />
        </div>
        <ol
          className="relative list-none p-0 m-0 flex flex-col gap-4 pl-12 md:pl-0 md:flex-row md:gap-3"
          onMouseLeave={() => setPaused(false)}
        >
          {MOMENTS.map((moment, i) => {
            const isActive = i === clampedActive;
            const passed = clampedActive >= 0 && i <= clampedActive;
            const pick = () => {
              setPaused(true);
              setActive(Math.max(0, Math.min(i, MOMENTS.length - 1)));
            };
            return (
              <li
                key={moment.time}
                className="relative cursor-pointer md:w-[206px] md:shrink-0"
                onClick={pick}
                onFocus={pick}
                onBlur={() => setPaused(false)}
              >
                <p
                  className={`${ANTON} hidden md:block m-0 text-[40px] leading-[60px] text-center transition-[color,text-shadow] duration-500 ${
                    isActive ? "text-white [text-shadow:0_0_18px_rgba(236,0,140,0.85)]" : passed ? "text-white" : "text-white/55"
                  }`}
                >
                  {moment.time}
                </p>

                {i < MOMENTS.length - 1 && (
                  <span aria-hidden="true" className="absolute left-[-29.5px] top-[26px] bottom-[-42px] w-[3px] bg-[#EC008C]/40 md:hidden" />
                )}
                {/* dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[39px] top-[15px] md:static md:mx-auto md:mt-[-5px] flex items-center justify-center w-[22px] h-[22px] rounded-full border-2 border-[#EC008C] transition-[background-color,box-shadow,transform] duration-500 ${
                    isActive
                      ? "bg-[#EC008C] scale-125 shadow-[0_0_0_6px_rgba(236,0,140,0.25),0_0_22px_rgba(236,0,140,0.9)]"
                      : "bg-[#252525]"
                  }`}
                >
                  <span className={`w-[10px] h-[10px] rounded-full transition-colors duration-500 ${isActive ? "bg-white" : "bg-[#EC008C]"}`} />
                </span>

                <div
                  className={`md:mt-[23px] flex flex-col min-h-[140px] bg-[#111111] rounded-[8px] border px-4 pt-3 pb-4 md:min-h-0 md:px-[18px] md:pt-[23px] md:pb-[36px] md:h-[300px] transition-[border-color,box-shadow,transform] duration-500 ${
                    isActive
                      ? "border-[#EC008C]/60 shadow-[0_0_30px_rgba(236,0,140,0.22)] md:-translate-y-[6px]"
                      : "border-transparent"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-[10px] md:block">
                    <span className={`${ANTON} md:hidden text-[28px] leading-[28px] text-white`}>
                      {moment.time}
                    </span>
                    <h3 className={`${INTER} m-0 text-right md:text-left text-[16px] leading-[20px] md:text-[17px] md:leading-[21px] font-bold text-white`}>
                      {moment.title}
                    </h3>
                  </div>
                  <p className={`${INTER} m-0 mt-[6px] text-[16px] leading-[20.3px] md:leading-[21px] text-[#BDBDBD]`}>{moment.body}</p>
                  <div className="mt-3 flex items-center justify-between md:block md:mt-auto">
                    <span
                      className={`${INTER} inline-block rounded-full px-[12px] py-[5px] md:py-[5.5px] text-[12px] leading-[15px] font-bold transition-[background-color,color,box-shadow] duration-500 ${
                        isActive
                          ? "bg-[#EC008C] text-white shadow-[0_0_12px_rgba(236,0,140,0.9),0_0_28px_rgba(236,0,140,0.55)]"
                          : "bg-[rgba(236,0,140,0.15)] text-[#EC008C]"
                      }`}
                    >
                      {moment.tag}
                    </span>
                    <div className="md:mt-[21px]">
                      <MomentLink moment={moment} onActivate={pick} />
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
