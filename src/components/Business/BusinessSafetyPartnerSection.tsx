"use client";

import { useEffect, useRef, useState } from "react";
import Image from "@/components/ui/ZoomImage";
import Link from "next/link";
import { ANTON, INTER } from "@/components/home/shared";

interface StakeholderNode {
  title: string;
  description: string;
  desktopClass: string;
}

/** Pills around the mobile hub, placed from the centre of the 168px-tall diagram (Figma 986:45264). */
const MOBILE_HUB_PILLS = [
  { title: "Leadership", box: "-ml-[63.5px] -top-[9px] w-[110px] h-[35px] text-[14px]" },
  { title: "Teams on the ground", box: "ml-[45.5px] top-[49px] w-[135px] h-[46px] text-[12px]" },
  { title: "The people you look after", box: "ml-[34.5px] top-[124px] w-[146px] h-[46px] text-[12px]" },
  { title: "Families and Trusted Circles", box: "-ml-[180.5px] top-[124px] w-[146px] h-[46px] text-[12px]" },
  { title: "Ambassadors and Champions", box: "-ml-[183.5px] top-[41px] w-[139px] h-[46px] text-[12px]" },
] as const;

const STAKEHOLDERS: StakeholderNode[] = [
  {
    title: "Leadership",
    description: "Full visibility, reports and records for decisions and submissions.",
    desktopClass: "md:left-[279px] md:top-0",
  },
  {
    title: "Ambassadors and champions",
    description: "Students or employees who keep safety part of everyday conversation.",
    desktopClass: "md:left-0 md:top-[239px]",
  },
  {
    title: "Teams on the ground",
    description: "Clear alerts, defined roles and the training to respond.",
    desktopClass: "md:left-[583px] md:top-[249.5px]",
  },
  {
    title: "Families and Trusted Circles",
    description: "Kept in the loop when it matters, with sessions for parents and families.",
    desktopClass: "md:left-[60px] md:top-[478px]",
  },
  {
    title: "The people you look after",
    description: "Products, the app and workshops that build everyday confidence.",
    desktopClass: "md:left-[498px] md:top-[478px]",
  },
];

// Orbit geometry (Figma "360 Visual" 986:46045, desktop canvas 792 x 596): the hub sits at the ring's
// centre and each card's centre is where its connector ends. `from` is the offset (px) a card slides in
// from, pointing back toward the hub.
const HUB = { x: 423, y: 298 };
const NODE_GEOMETRY: { x: number; y: number; from: [number, number] }[] = [
  { x: 396, y: 59, from: [0, 40] },
  { x: 131.5, y: 298, from: [48, 0] },
  { x: 700, y: 298, from: [-48, 0] },
  { x: 186.5, y: 537, from: [32, -32] },
  { x: 615, y: 537, from: [-32, -32] },
];

const ORBIT_KEYFRAMES = `
@keyframes nazr-orbit-pulse { 0% { transform: scale(1); opacity: .55 } 100% { transform: scale(1.75); opacity: 0 } }
@keyframes nazr-hub-pulse { 0% { transform: scale(1); opacity: .45 } 100% { transform: scale(1.235); opacity: 0 } }
@keyframes nazr-orbit-flow { to { stroke-dashoffset: -20 } }
@keyframes nazr-press { 0% { transform: scale(1); opacity: .6 } 100% { transform: scale(1.6); opacity: 0 } }
@keyframes nazr-shot { 0% { offset-distance: 0%; opacity: 0 } 15% { opacity: 1 } 100% { offset-distance: 100%; opacity: 0 } }
`;

// Pressing the NAZR hub opens the cards one at a time, clockwise from the top: Leadership, Teams on the ground,
// The people you look after, Families and Trusted Circles, Ambassadors and champions (indexes into STAKEHOLDERS).
const PRESS_ORDER = [0, 2, 4, 3, 1];

/** Mobile hub diagram (Figma "Hub Diagram" 986:45264): the hub pops in with a pulse that stays inside its
 *  halo, then the stakeholder pills appear around it one after another. */
function MobileStakeholderHub() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const on = shown || reduced;
  const ease = "cubic-bezier(0.22,1,0.36,1)";
  const t = (ms: number) => (reduced ? 0 : ms);

  return (
    <div ref={ref} className="relative md:hidden w-full h-[168px]">
      <style>{ORBIT_KEYFRAMES}</style>
      <div
        className="absolute left-1/2 top-0 -ml-[84px] w-[168px] h-[168px] rounded-full bg-[#E6007E29] flex items-center justify-center"
        style={{ opacity: on ? 1 : 0, transform: on ? "scale(1)" : "scale(0.7)", transition: `opacity 600ms ${ease}, transform 800ms ${ease}` }}
      >
        {!reduced && (
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 w-[136px] h-[136px] -ml-[68px] -mt-[68px] rounded-full bg-[#E6007E]"
            style={{ animation: "nazr-hub-pulse 2.8s ease-out infinite", opacity: 0 }}
          />
        )}
        <div
          role="img"
          aria-label="NAZR Safety Partner"
          className="relative w-[136px] h-[136px] rounded-full bg-[#E6007E] flex flex-col items-center justify-center gap-[2px]"
        >
          <span aria-hidden="true" className="font-[family-name:var(--font-anton)] text-[40px] leading-none text-white">
            NAZR
          </span>
          <span aria-hidden="true" className={`${INTER} text-[12px] leading-[1.2] font-medium tracking-[0.08em] uppercase text-white`}>
            Safety Partner
          </span>
        </div>
      </div>

      <ul role="list" className="list-none m-0 p-0">
        {MOBILE_HUB_PILLS.map((pill, i) => (
          <li
            key={pill.title}
            className={`${INTER} absolute left-1/2 ${pill.box} px-[15px] rounded-[999px] border border-[#EC008C] bg-[#2E2E2E] flex items-center text-left font-semibold leading-[1.2] text-white`}
            style={{
              opacity: on ? 1 : 0,
              transform: on ? "scale(1)" : "scale(0.85)",
              transition: `opacity 500ms ${ease} ${t(500 + i * 120)}ms, transform 600ms ${ease} ${t(500 + i * 120)}ms`,
            }}
          >
            {pill.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

function StakeholderOrbit() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  // The card opened by the last press of the hub, and a counter that restarts the press animations.
  const [opened, setOpened] = useState<number | null>(null);
  const [presses, setPresses] = useState(0);

  const press = () => {
    setOpened((current) => PRESS_ORDER[(current === null ? -1 : PRESS_ORDER.indexOf(current)) + 1] ?? PRESS_ORDER[0]);
    setPresses((n) => n + 1);
  };

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const on = shown || reduced;
  const ease = "cubic-bezier(0.22,1,0.36,1)";

  return (
    <div ref={ref} className="relative block w-[792px] h-[596px] shrink-0">
      <style>{ORBIT_KEYFRAMES}</style>

      {/* Connectors, drawn under the hub and the cards; a dot travels from the hub to each card. */}
      <svg aria-hidden="true" viewBox="0 0 792 596" className="absolute inset-0 w-full h-full overflow-visible">
        {NODE_GEOMETRY.map((node, i) => {
          const d = `M${HUB.x} ${HUB.y} L${node.x} ${node.y}`;
          const active = hovered === i || opened === i;
          return (
            <g
              key={i}
              style={{
                opacity: on ? 1 : 0,
                transition: `opacity 600ms ${ease} ${reduced ? 0 : 500 + i * 140}ms`,
              }}
            >
              <path
                d={d}
                fill="none"
                stroke="#EC008C"
                strokeWidth={active ? 2 : 1.5}
                strokeDasharray="4 6"
                strokeOpacity={active ? 1 : 0.45}
                style={{
                  transition: "stroke-opacity 200ms, stroke-width 200ms",
                  animation: reduced ? undefined : "nazr-orbit-flow 1.2s linear infinite",
                }}
              />
              {on && !reduced && (
                <circle r="4" fill="#EC008C">
                  <animateMotion dur="2.4s" repeatCount="indefinite" begin={`${1.2 + i * 0.45}s`} path={d} />
                  <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.8;1" dur="2.4s" repeatCount="indefinite" begin={`${1.2 + i * 0.45}s`} />
                </circle>
              )}
            </g>
          );
        })}
      </svg>

      {/* Each press sends a dot from the hub to the card it opens. */}
      {opened !== null && !reduced && (
        <span
          key={presses}
          aria-hidden="true"
          className="absolute left-0 top-0 z-20 w-[12px] h-[12px] -ml-[6px] -mt-[6px] rounded-full bg-[#EC008C] shadow-[0_0_12px_#EC008C] pointer-events-none"
          style={{
            offsetPath: `path("M${HUB.x} ${HUB.y} L${NODE_GEOMETRY[opened].x} ${NODE_GEOMETRY[opened].y}")`,
            offsetRotate: "0deg",
            animation: "nazr-shot 600ms cubic-bezier(0.22,1,0.36,1) forwards",
          }}
        />
      )}

      {/* Hub (Figma "Ring" 986:46054, 320 at 263,138): slowly turning dashed ring, pulsing halo and the NAZR disc,
          which is a push button: each press opens the next card. */}
      <div
        className="absolute left-[263px] top-[138px] w-[320px] h-[320px]"
        style={{
          opacity: on ? 1 : 0,
          transform: on ? "scale(1)" : "scale(0.7)",
          transition: `opacity 700ms ${ease}, transform 900ms ${ease}`,
        }}
      >
        <svg aria-hidden="true" viewBox="0 0 320 320" className="absolute inset-0 w-full h-full motion-safe:animate-[spin_40s_linear_infinite]">
          <circle cx="160" cy="160" r="159.25" fill="none" stroke="#EC008C" strokeWidth="1.5" strokeDasharray="6 8" />
        </svg>
        {!reduced &&
          [0, 1.6].map((delay) => (
            <span
              key={delay}
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 w-[180px] h-[180px] -ml-[90px] -mt-[90px] rounded-full bg-[#EC008C]"
              style={{ animation: `nazr-orbit-pulse 3.2s ease-out ${delay}s infinite`, opacity: 0 }}
            />
          ))}
        {presses > 0 && !reduced && (
          <span
            key={presses}
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 w-[180px] h-[180px] -ml-[90px] -mt-[90px] rounded-full border-2 border-[#EC008C] pointer-events-none"
            style={{ animation: "nazr-press 600ms ease-out forwards" }}
          />
        )}
        <button
          type="button"
          onClick={press}
          aria-label={`NAZR, the safety partner connecting everyone. Press to see who it supports next${opened !== null ? `; showing ${STAKEHOLDERS[opened].title}` : ""}.`}
          className="absolute left-1/2 top-1/2 w-[180px] h-[180px] -ml-[90px] -mt-[90px] rounded-full bg-[#EC008C] flex items-center justify-center shadow-[0_0_60px_rgba(236,0,140,0.35),inset_0_-6px_0_rgba(0,0,0,0.18)] cursor-pointer select-none transition-[transform,box-shadow] duration-150 ease-out hover:scale-[1.03] active:scale-[0.94] active:shadow-[0_0_30px_rgba(236,0,140,0.35),inset_0_4px_10px_rgba(0,0,0,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <span className="font-[family-name:var(--font-anton)] text-[56px] leading-[0.92] text-white">NAZR</span>
        </button>
        <span className="sr-only" aria-live="polite">
          {opened !== null ? `${STAKEHOLDERS[opened].title}: ${STAKEHOLDERS[opened].description}` : ""}
        </span>
      </div>

      {/* Stakeholder cards: the outer box holds the position, the inner one animates. */}
      {STAKEHOLDERS.map((item, i) => {
        const [fx, fy] = NODE_GEOMETRY[i].from;
        const isOpen = opened === i;
        // After the first press the other cards step back so the opened one stands out; the entrance delays only
        // apply to the first reveal, so presses respond at once.
        const dim = opened !== null && !isOpen && hovered !== i;
        const delay = reduced || presses > 0 ? 0 : 450 + i * 140;
        return (
          <div key={item.title} className={`absolute w-max z-10 ${item.desktopClass}`}>
            <div
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`rounded-[14px] border border-[#EC008C] px-[16px] py-[14px] flex flex-col gap-[6px] transition-[box-shadow,background-color] duration-200 ${
                isOpen ? "bg-[#3A1229] shadow-[0_0_0_1px_#EC008C,0_0_28px_rgba(236,0,140,0.45)]" : "bg-[#252525] hover:shadow-[0_0_0_1px_#EC008C]"
              }`}
              style={{
                opacity: on ? (dim ? 0.5 : 1) : 0,
                transform: on ? `translate(0,0) scale(${isOpen ? 1.06 : 1})` : `translate(${fx}px,${fy}px) scale(0.92)`,
                transition: `opacity 600ms ${ease} ${delay}ms, transform ${presses > 0 ? 450 : 800}ms ${ease} ${delay}ms, box-shadow 200ms, background-color 200ms`,
              }}
            >
              <h4 className={`${INTER} m-0 font-semibold text-[16px] leading-[1.2] text-white whitespace-nowrap`}>{item.title}</h4>
              <p className={`${INTER} m-0 w-[200px] font-normal text-[14px] leading-[1.5] text-[#BDBDBD]`}>{item.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

interface GainCard {
  number: string;
  icon: string;
  title: string;
  description: string;
  mobileDescription: string;
}

const GAIN_CARDS: GainCard[] = [
  {
    number: "01",
    icon: "/images/Business/FileText.svg",
    title: "Documentation that strengthens your standing",
    description:
      "Every programme comes with time-stamped records, participation data and a formal review. Use them in accreditation, compliance and audit submissions, as evidence of the work behind your ratings.",
    mobileDescription: "Time-stamped records for accreditation and audits.",
  },
  {
    number: "02",
    icon: "/images/Business/Award.svg",
    title: "An independent specialist on your side",
    description:
      "As a third party, NAZR brings an objective, expert view. People are often more open with a neutral partner, and your safety work carries more weight when it is independently delivered and recorded.",
    mobileDescription: "A neutral, expert partner people open up to.",
  },
  {
    number: "03",
    icon: "/images/Business/Layers.svg",
    title: "We build it, run it and improve it",
    description:
      "We design your plan, set it up, run it with your team and recommend what to do next. You get the expertise without building it in-house.",
    mobileDescription: "The expertise, without building it in-house.",
  },
  {
    number: "04",
    icon: "/images/Business/Plug.svg",
    title: "One partner instead of many vendors",
    description:
      "Products, technology, workshops and reporting from one team, with one point of contact and one consistent standard.",
    mobileDescription: "One team, one contact, one standard.",
  },
  {
    number: "05",
    icon: "/images/Business/Trending.svg",
    title: "A reputation as a place that cares",
    description:
      "Visible, active safety builds trust with the people you look after. That shows in enrolments, retention, guest loyalty and how people talk about you.",
    mobileDescription: "Visible safety builds trust and loyalty.",
  },
  {
    number: "06",
    icon: "/images/Business/Shield.svg",
    title: "Your pace, your brand, your budget",
    description:
      "Start with a pilot or a single order and scale when you're ready. Co-branded products, your own space in the app, a Safety Partner Certificate, and help accessing CSR funding where budgets are tight.",
    mobileDescription: "Pilot first, co-brand, and tap CSR funding.",
  },
];

export function BusinessSafetyPartnerSection() {
  const [activeGainIndex, setActiveGainIndex] = useState(0);

  return (
    // Figma: desktop "06 Why Partner With NAZR" 986:46034; mobile "05 Ecosystem Hub" 986:45257.
    <section
      aria-labelledby="safety-partner-heading"
      className="w-full bg-[#111111] text-white opacity-100 px-[16px] py-12 flex flex-col gap-6 md:w-[1440px] md:px-[120px] md:py-[120px] md:gap-14"
    >
      {/* ---------- Row 1: Header + NAZR Partner Pill + Right Copy (986:46035 / 986:45258) ---------- */}
      <div className="flex flex-col gap-[16px] md:w-[1200px] md:flex-row md:items-end md:justify-between md:gap-[64px]">
        <div className="flex flex-col items-center text-center md:text-left md:items-start gap-[16px] md:gap-0 md:flex-1">
          <p
            className={`translate-y-[0px] md:translate-y-[4px] ${INTER} m-0 md:mb-5 flex items-center gap-[12px] text-[14px] font-medium leading-[1.2] tracking-[0.14em] md:font-semibold uppercase text-[#E6007E] md:text-[#EC008C]`}
          >
            <span aria-hidden="true" className="block w-7 h-[2px] bg-[#E6007E] md:bg-[#EC008C]" />
            ONE PARTNER, EVERY STAKEHOLDER
          </p>

          <h2
            id="safety-partner-heading"
            className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] tracking-[0] uppercase text-white md:text-[64px] md:leading-[72px]`}
          >
            <span className="md:hidden">
              MORE THAN A VENDOR.
              <br />
              YOUR SAFETY PARTNER.
            </span>
            <span className="hidden md:inline">
              MORE THAN A VENDOR. YOUR
              <br />
              SAFETY PARTNER.
            </span>
          </h2>

          <p
            className={`${INTER} md:hidden m-0 font-normal text-[16px] leading-[22px] md:leading-[1.55] tracking-[0] text-[#FFFFFFB8]`}
          >
            One team to plan it, run it and prove it works, instead of scattered vendors.
          </p>

          <div className="hidden md:inline-flex self-start w-fit mt-5 items-center h-[41px] pt-[10px] pr-[20px] pb-[10px] pl-[16px] gap-[10px] rounded-[999px] border-[1.5px] border-[#EC008C] bg-[#111111] opacity-100">
            <span
              aria-hidden="true"
              className="inline-block w-[18px] h-[18px] shrink-0 bg-[#EC008C]"
              style={{
                WebkitMask: 'url("/images/Business/Shield.svg") no-repeat center / contain',
                mask: 'url("/images/Business/Shield.svg") no-repeat center / contain',
              }}
            />
            <span
              className={`${INTER} text-[12px] font-semibold leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C] whitespace-nowrap`}
            >
              YOUR SAFETY PARTNER
            </span>
          </div>
        </div>

        <p
          className={`${INTER} hidden md:block m-0 font-normal text-[16px] leading-[1.6] md:leading-[22px] tracking-[0] text-[#BDBDBD] md:w-[460px] md:shrink-0`}
        >
          Where other providers stop at the end user, NAZR goes further. One team to
          plan it, run it and prove it works, replacing scattered vendors with a single
          partnership, customised to your organisation.
        </p>
      </div>

      {/* ---------- Row 2 Mobile: NAZR Hub Diagram with stakeholder pills (animated) ---------- */}
      <MobileStakeholderHub />

      {/* ---------- Row 2 Desktop: Stakeholder Orbit Diagram (986:46041) ---------- */}
      <div className="hidden md:flex flex-col gap-10 md:w-[1200px] md:flex-row md:items-center md:justify-between md:gap-[40px]">
        {/* Left Copy */}
        <div className="flex flex-col gap-4 md:gap-5 md:w-[368px] md:shrink-0">
          <h3
            className={`${ANTON} m-0 font-normal text-[28px] md:text-[32px] leading-[40px] tracking-[0] uppercase text-white`}
          >
            WE WORK WITH EVERYONE
            <br />
            INVOLVED, NOT JUST THE END
            <br />
            USER.
          </h3>
          <p className={`${INTER} m-0 font-normal text-[14px] md:leading-[22px] md:text-[16px] leading-[1.6] text-[#BDBDBD]`}>
            Safety only holds when everyone who shapes it is part of it. NAZR brings
            in each stakeholder, so your approach works from every side.
          </p>
        </div>

        {/* Right Orbit Visual (animated) */}
        <StakeholderOrbit />
      </div>

      {/* ---------- Row 3: WHAT YOU GAIN (986:46870 / 986:45293) ---------- */}
      <div className="flex flex-col gap-6 md:gap-4 md:w-[1200px]">
        <p
          className={`${INTER} m-0 flex items-center justify-center md:justify-start gap-[12px] text-[12px] font-medium leading-[1.2] tracking-[0.14em] md:font-semibold uppercase text-[#E6007E] md:text-[#EC008C]`}
        >
          <span aria-hidden="true" className="block md:hidden w-7 h-[2px] bg-[#E6007E]" />
          WHAT YOU GAIN
        </p>

        {/* Mobile Interactive Stacked Cards */}
        <div className="flex flex-col gap-[12px] md:hidden">
          {GAIN_CARDS.map((card, idx) => {
            const isSelected = activeGainIndex === idx;
            return (
              <button
                key={card.number}
                type="button"
                onClick={() => setActiveGainIndex(idx)}
                aria-pressed={isSelected}
                className={`w-full min-h-[108px] rounded-[14px] p-[20px] flex flex-col items-start gap-[6px] text-left transition-colors duration-200 cursor-pointer ${
                  isSelected ? "bg-[#E6007E]" : "bg-[#FFFFFF0F]"
                }`}
              >
                <span
                  className={`${INTER} font-semibold text-[15px] leading-[1.2] tracking-[0] ${
                    isSelected ? "text-white" : "text-[#E6007E]"
                  }`}
                >
                  {card.number}
                </span>
                <h3
                  className={`${INTER} m-0 font-semibold text-[15px] leading-[1.35] tracking-[0] text-white`}
                >
                  {card.title}
                </h3>
                <p
                  className={`${INTER} m-0 font-normal text-[12px] leading-[1.5] tracking-[0] ${
                    isSelected ? "text-[#FFFFFFE0]" : "text-[#FFFFFFB8]"
                  }`}
                >
                  {card.mobileDescription}
                </p>
              </button>
            );
          })}
        </div>

        {/* Desktop 6 Cards Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 md:gap-[24px]">
          {GAIN_CARDS.map((card, idx) => {
            // One card is always lit: the first to begin with, then whichever was hovered last.
            const lit = activeGainIndex === idx;
            return (
            <article
              key={card.title}
              onMouseEnter={() => setActiveGainIndex(idx)}
              className={`w-full md:w-[384px] rounded-[16px] pt-[28px] pr-[28px] pb-[32px] pl-[28px] flex flex-col gap-[14px] opacity-100 ${lit ? "bg-[#E6007E]" : "bg-[#252525]"} text-white transition-colors duration-200`}
            >
              <span className={`inline-flex items-center justify-center w-[44px] h-[44px] rounded-[12px] shrink-0 ${lit ? "bg-[#111111]" : "icon-grad bg-[#E6007E]"} transition-colors duration-200`}>
                <Image
                  src={card.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="w-[22px] h-[22px]"
                />
              </span>

              <span aria-hidden="true" className="block h-[6px] shrink-0" />

              <h3 className={`${INTER} m-0 font-semibold text-[18px] leading-[1.4] text-white`}>
                {card.title}
              </h3>

              <p className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] ${lit ? "text-white" : "text-[#BDBDBD]"} transition-colors duration-200`}>
                {card.description}
              </p>
            </article>
            );
          })}
        </div>
      </div>

      {/* ---------- Row 4: Bottom CTA (986:46076 / 986:45321) ---------- */}
      <div className="flex flex-col items-stretch md:items-center justify-center gap-4 md:w-[1200px] md:flex-row md:gap-6">
        <p
          className={`${INTER} hidden md:block m-0 font-semibold text-[18px] leading-[1.4] md:leading-[22px] text-white text-center`}
        >
          See what having NAZR as your Safety Partner could look like.
        </p>

        <Link
          href="#book-a-demo"
          className={`${INTER} w-full md:w-auto inline-flex items-center justify-center gap-[10px] h-[54px] py-[16px] px-[20px] rounded-[4px] bg-[#E6007E] md:h-[50px] md:pt-[16px] md:pr-[24px] md:pb-[16px] md:pl-[28px] hover:bg-[#cc0070] text-white font-semibold text-[18px] md:text-[15px] leading-[1.2] transition-colors whitespace-nowrap shrink-0`}
        >
          <span>Book a Demo</span>
          <Image
            src="/images/Business/ArrowRight.svg"
            alt=""
            width={16}
            height={16}
            className="w-[16px] h-[16px] shrink-0"
          />
        </Link>
      </div>
    </section>
  );
}
