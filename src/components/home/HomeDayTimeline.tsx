"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ANTON, INTER, ArrowRight, SHOP_LINKS } from "./shared";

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

// Desktop: underlined label; the arrow only appears on hover/focus (global .btn-arrow rule), and hovering the link
// lights up its card (onActivate).
function MomentLink({ moment, onActivate }: { moment: Moment; onActivate: () => void }) {
  const className = `${INTER} inline-flex items-center gap-[6px] md:gap-[8px] whitespace-nowrap md:whitespace-normal text-[14px] leading-[17px] font-bold text-white hover:text-[#EC008C] transition-colors`;
  const content = (
    <>
      <span className="md:underline decoration-1 underline-offset-[4px]">{moment.cta}</span>
      <ArrowRight className="btn-arrow hidden md:block w-[12px] h-[12px] text-[#EC008C]" />
      {/* Phones cannot hover, so their design shows the arrow all the time. */}
      <ArrowRight className="md:hidden shrink-0 w-[13px] h-[13px] text-[#E6007E]" />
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

// Mobile (Figma "21D_Day with NAZR – Mobile V4", node 1339:9348): a 16px rail, a 14px gap, then the time with its
// card below. Each rail segment joins adjacent nodes, including when a card grows to fit its copy.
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
      className="relative w-full bg-[#262626] md:bg-[#252525] text-white overflow-hidden px-4 py-12 md:px-[72px] md:pt-[88px] md:pb-0 md:h-[687px]"
    >
      <div className="md:border-b border-white/10 md:pb-6 md:flex md:items-end md:justify-between">
        <div>
          <p className="sec-eyebrow">
            A DAY WITH NAZR
          </p>
          <h2 className="sec-title text-white md:mb-[29px]">
            8 AM TO 1 AM. COVERED.
          </h2>
        </div>
        <p className={`${INTER} m-0 mt-2 md:mt-0 md:mb-[31px] text-[16px] md:text-[18px] leading-[22px] md:leading-[28px] text-[#BDBDBD] md:text-right`}>
          One tool for every moment of your day.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative mt-8 md:mt-6">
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
          className="relative list-none p-0 m-0 flex flex-col gap-5 pl-[30px] md:pl-0 md:flex-row md:gap-3"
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
                  className={`${ANTON} m-0 text-[28px] leading-[28px] md:text-[40px] md:leading-[60px] md:text-center transition-[color,text-shadow] duration-500 ${
                    isActive ? "text-white [text-shadow:0_0_18px_rgba(236,0,140,0.85)]" : passed ? "text-white" : "text-white md:text-white/55"
                  }`}
                >
                  {moment.time}
                </p>

                {i < MOMENTS.length - 1 && (
                  <span aria-hidden="true" className="absolute left-[-23px] top-[14px] bottom-[-34px] w-[2px] bg-[#E6007E] md:hidden" />
                )}
                {/* dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[30px] top-[6px] md:static md:mx-auto md:mt-[-5px] flex items-center justify-center w-[16px] h-[16px] md:w-[22px] md:h-[22px] rounded-full border-4 md:border-2 border-[#E6007E] md:border-[#EC008C] transition-[background-color,box-shadow,transform] duration-500 ${
                    isActive
                      ? "bg-[#EC008C] scale-125 shadow-[0_0_0_6px_rgba(236,0,140,0.25),0_0_22px_rgba(236,0,140,0.9)]"
                      : "bg-[#262626] md:bg-[#252525]"
                  }`}
                >
                  <span className={`w-[8px] h-[8px] shrink-0 md:w-[10px] md:h-[10px] rounded-full transition-colors duration-500 ${isActive ? "bg-white" : "md:bg-[#EC008C]"}`} />
                </span>

                <div
                  className={`mt-[10px] md:mt-[23px] flex flex-col bg-[#111111] rounded-[14px] md:rounded-[8px] border p-[15px] md:px-[18px] md:pt-[23px] md:pb-[36px] md:h-[300px] transition-[border-color,box-shadow,transform] duration-500 ${
                    isActive
                      ? "border-[#EC008C]/60 shadow-[0_0_30px_rgba(236,0,140,0.22)] md:-translate-y-[6px]"
                      : "border-transparent"
                  }`}
                >
                  <h3 className="m-0 font-[family-name:var(--font-anton)] font-normal uppercase text-[20px] leading-[22px] md:font-[family-name:var(--font-inter)] md:font-bold md:normal-case md:text-[17px] md:leading-[21px] text-white">
                    {moment.title}
                  </h3>
                  <p className={`${INTER} m-0 mt-[12px] md:mt-[6px] text-[16px] leading-[22px] text-[#BDBDBD]`}>{moment.body}</p>
                  <div className="mt-3 flex items-center justify-between gap-3 md:block md:mt-auto">
                    <span
                      className={`${INTER} inline-block shrink-0 rounded-full px-[10px] md:px-[12px] py-[5px] md:py-[5.5px] text-[12px] leading-[15px] tracking-[0.72px] md:tracking-normal font-bold transition-[background-color,color,box-shadow] duration-500 ${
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
