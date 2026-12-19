"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ANTON, INTER } from "@/components/home/shared";

interface StakeholderNode {
  title: string;
  description: string;
  desktopClass: string;
}

const MOBILE_STAKEHOLDERS = [
  {
    title: "Leadership",
    description: "Visibility, reports and records.",
  },
  {
    title: "Ambassadors",
    description: "Keep safety in everyday talk.",
  },
  {
    title: "Teams on the ground",
    description: "Clear alerts, defined roles.",
  },
  {
    title: "Families & Trusted Circles",
    description: "In the loop when it matters.",
  },
  {
    title: "The people you look after",
    description: "Products, app and workshops.",
  },
  {
    title: "Your organisation",
    description: "Plan, run and review with NAZR.",
  },
] as const;

const STAKEHOLDERS: StakeholderNode[] = [
  {
    title: "Leadership",
    description: "Full visibility, reports and records for decisions and submissions.",
    desktopClass: "md:left-1/2 md:-translate-x-1/2 md:top-0",
  },
  {
    title: "Ambassadors and champions",
    description: "Students or employees who keep safety part of everyday conversation.",
    desktopClass: "md:left-0 md:top-[168px]",
  },
  {
    title: "Teams on the ground",
    description: "Clear alerts, defined roles and the training to respond.",
    desktopClass: "md:right-0 md:top-[178px]",
  },
  {
    title: "Families and Trusted Circles",
    description: "Kept in the loop when it matters, with sessions for parents and families.",
    desktopClass: "md:left-[68px] md:bottom-0",
  },
  {
    title: "The people you look after",
    description: "Products, the app and workshops that build everyday confidence.",
    desktopClass: "md:right-[48px] md:bottom-0",
  },
];

// Orbit geometry (desktop canvas 760 x 460): the hub sits in the centre and each card's centre is where
// its connector ends. `from` is the offset (px) a card slides in from, pointing back toward the hub.
const HUB = { x: 380, y: 230 };
const NODE_GEOMETRY: { x: number; y: number; from: [number, number] }[] = [
  { x: 380, y: 42, from: [0, 40] },
  { x: 116, y: 218, from: [48, 0] },
  { x: 644, y: 220, from: [-48, 0] },
  { x: 184, y: 418, from: [32, -32] },
  { x: 596, y: 418, from: [-32, -32] },
];

const ORBIT_KEYFRAMES = `
@keyframes nazr-orbit-pulse { 0% { transform: scale(1); opacity: .55 } 100% { transform: scale(1.75); opacity: 0 } }
@keyframes nazr-orbit-flow { to { stroke-dashoffset: -20 } }
`;

/** Mobile hub diagram: the hub pops in with a pulsing halo, the connectors draw out from it and the
 *  stakeholder cards fade up one after another, once the diagram scrolls into view. */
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
    <div ref={ref} className="flex flex-col items-center md:hidden w-full">
      <style>{ORBIT_KEYFRAMES}</style>
      {/* Hub: halo (168) with pulsing rings and the NAZR disc (136) */}
      <div
        className="relative w-[168px] h-[168px] rounded-[84px] bg-[#E6007E29] flex items-center justify-center"
        style={{ opacity: on ? 1 : 0, transform: on ? "scale(1)" : "scale(0.7)", transition: `opacity 600ms ${ease}, transform 800ms ${ease}` }}
      >
        {!reduced &&
          [0, 1.6].map((delay) => (
            <span
              key={delay}
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 w-[136px] h-[136px] -ml-[68px] -mt-[68px] rounded-full bg-[#E6007E]"
              style={{ animation: `nazr-orbit-pulse 3.2s ease-out ${delay}s infinite`, opacity: 0 }}
            />
          ))}
        <div
          role="img"
          aria-label="NAZR Safety Partner"
          className="relative w-[136px] h-[136px] rounded-full bg-[#E6007E] flex flex-col items-center justify-center gap-[2px] shadow-[0_0_40px_rgba(230,0,126,0.35)]"
        >
          <span aria-hidden="true" className="font-[family-name:var(--font-anton)] text-[52px] leading-none text-white pt-[4px]">
            NAZR
          </span>
          <span aria-hidden="true" className={`${INTER} text-[10px] leading-none font-bold tracking-[0.08em] uppercase text-white`}>
            Safety Partner
          </span>
        </div>
      </div>

      {/* Connectors draw out from the hub */}
      <div
        aria-hidden="true"
        className="w-[2px] h-[24px] bg-[#E6007E] origin-top"
        style={{ transform: on ? "scaleY(1)" : "scaleY(0)", transition: `transform 400ms ${ease} ${t(350)}ms` }}
      />
      <div
        aria-hidden="true"
        className="w-full h-[2px] bg-[#E6007E]"
        style={{ transform: on ? "scaleX(1)" : "scaleX(0)", transition: `transform 600ms ${ease} ${t(650)}ms` }}
      />

      {/* 2x3 Stakeholder Nodes Grid, fading up one by one */}
      <div className="w-full grid grid-cols-2 gap-[8px]">
        {MOBILE_STAKEHOLDERS.map((node, i) => (
          <div
            key={node.title}
            className="w-full min-h-[84px] rounded-[12px] p-[12px] bg-[#FFFFFF0F] border-t-2 border-[#E6007E] flex flex-col gap-[4px]"
            style={{
              opacity: on ? 1 : 0,
              transform: on ? "translateY(0)" : "translateY(14px)",
              transition: `opacity 500ms ${ease} ${t(900 + i * 120)}ms, transform 600ms ${ease} ${t(900 + i * 120)}ms`,
            }}
          >
            <h3 className={`${INTER} m-0 font-semibold text-[14px] leading-[1.3] tracking-[0] text-white`}>{node.title}</h3>
            <p className={`${INTER} m-0 font-normal text-[12px] leading-[1.5] tracking-[0] text-[#FFFFFFB8]`}>{node.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function StakeholderOrbit() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);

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
    <div ref={ref} className="relative block w-[760px] h-[460px] shrink-0">
      <style>{ORBIT_KEYFRAMES}</style>

      {/* Connectors, drawn under the hub and the cards; a dot travels from the hub to each card. */}
      <svg aria-hidden="true" viewBox="0 0 760 460" className="absolute inset-0 w-full h-full overflow-visible">
        {NODE_GEOMETRY.map((node, i) => {
          const d = `M${HUB.x} ${HUB.y} L${node.x} ${node.y}`;
          const active = hovered === i;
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

      {/* Hub: slowly turning dashed ring, pulsing halo and the NAZR disc. */}
      <div
        className="absolute left-1/2 top-1/2 w-[300px] h-[300px] -ml-[150px] -mt-[150px]"
        style={{
          opacity: on ? 1 : 0,
          transform: on ? "scale(1)" : "scale(0.7)",
          transition: `opacity 700ms ${ease}, transform 900ms ${ease}`,
        }}
      >
        <svg aria-hidden="true" viewBox="0 0 300 300" className="absolute inset-0 w-full h-full motion-safe:animate-[spin_40s_linear_infinite]">
          <circle cx="150" cy="150" r="148" fill="none" stroke="#EC008C" strokeWidth="1.5" strokeDasharray="6 8" />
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
        <div
          role="img"
          aria-label="NAZR central safety partner ecosystem connecting all stakeholders"
          className="absolute left-1/2 top-1/2 w-[180px] h-[180px] -ml-[90px] -mt-[90px] rounded-full bg-[#EC008C] flex items-center justify-center shadow-[0_0_60px_rgba(236,0,140,0.35)]"
        >
          <span className="font-[family-name:var(--font-anton)] text-[72px] leading-none text-white pt-[6px]">NAZR</span>
        </div>
      </div>

      {/* Stakeholder cards: the outer box holds the position, the inner one animates. */}
      {STAKEHOLDERS.map((item, i) => {
        const [fx, fy] = NODE_GEOMETRY[i].from;
        return (
          <div key={item.title} className={`absolute w-[232px] z-10 ${item.desktopClass}`}>
            <div
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className="rounded-[12px] border border-[#EC008C]/50 hover:border-[#EC008C] bg-[#1B1B1B]/95 px-[18px] py-[14px] flex flex-col gap-1 transition-colors duration-200"
              style={{
                opacity: on ? 1 : 0,
                transform: on ? "translate(0,0) scale(1)" : `translate(${fx}px,${fy}px) scale(0.92)`,
                transition: `opacity 600ms ${ease} ${reduced ? 0 : 450 + i * 140}ms, transform 800ms ${ease} ${reduced ? 0 : 450 + i * 140}ms, border-color 200ms`,
              }}
            >
              <h4 className={`${INTER} m-0 font-semibold text-[13px] leading-[1.3] text-white`}>{item.title}</h4>
              <p className={`${INTER} m-0 font-normal text-[12px] leading-[1.45] text-[#BDBDBD]`}>{item.description}</p>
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
    <section
      aria-labelledby="safety-partner-heading"
      className="w-full bg-[#111111] text-white opacity-100 px-[16px] py-12 flex flex-col gap-6 md:w-[1440px] md:px-[120px] md:py-20 md:gap-10"
    >
      {/* ---------- Row 1: Header + NAZR Partner Pill + Right Copy ---------- */}
      <div className="flex flex-col gap-[16px] md:w-[1200px] md:flex-row md:items-start md:justify-between md:gap-[64px]">
        <div className="flex flex-col items-start gap-[16px] md:gap-0 md:flex-1">
          <p
            className={`translate-y-[16.6px] md:translate-y-[5.3px] ${INTER} m-0 mb-4 flex items-center gap-[16px] text-[16px] font-bold leading-none tracking-normal uppercase text-[#E6007E] md:text-[#EC008C]`}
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
            className={`${INTER} md:hidden m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#FFFFFFB8]`}
          >
            One team to plan it, run it and prove it works, instead of scattered vendors.
          </p>

          <div className="hidden md:inline-flex self-start w-fit mt-5 items-center h-[45px] pt-[10px] pr-[20px] pb-[10px] pl-[16px] gap-[10px] rounded-[999px] border-[1.5px] border-[#EC008C] opacity-100">
            <span
              aria-hidden="true"
              className="inline-block w-[18px] h-[18px] shrink-0 bg-[#EC008C]"
              style={{
                WebkitMask: 'url("/images/Business/Shield.svg") no-repeat center / contain',
                mask: 'url("/images/Business/Shield.svg") no-repeat center / contain',
              }}
            />
            <span className="font-[family-name:var(--font-anton)] font-normal text-[22px] leading-[1] tracking-[0] text-white">
              NAZR
            </span>
            <span
              className={`${INTER} text-[16px] font-bold leading-none tracking-normal uppercase text-[#EC008C] whitespace-nowrap`}
            >
              YOUR SAFETY PARTNER
            </span>
          </div>
        </div>

        <p
          className={`${INTER} hidden md:block m-0 font-normal text-[16px] leading-[1.6] tracking-[0] text-[#BDBDBD] md:w-[440px] md:shrink-0 md:pt-[28px]`}
        >
          Where other providers stop at the end user, NAZR goes further. One team to
          plan it, run it and prove it works, replacing scattered vendors with a single
          partnership, customised to your organisation.
        </p>
      </div>

      {/* ---------- Row 2 Mobile: NAZR Hub Diagram & 6 Stakeholder Nodes (animated) ---------- */}
      <MobileStakeholderHub />

      {/* ---------- Row 2 Desktop: Stakeholder Orbit Diagram ---------- */}
      <div className="hidden md:flex flex-col gap-10 md:w-[1200px] md:flex-row md:items-center md:justify-between md:gap-[48px] py-2">
        {/* Left Copy */}
        <div className="flex flex-col gap-4 md:w-[360px] md:shrink-0">
          <h3
            className={`${ANTON} m-0 font-normal text-[28px] md:text-[34px] leading-[40px] tracking-[0] uppercase text-white`}
          >
            WE WORK WITH EVERYONE
            <br />
            INVOLVED, NOT JUST THE END
            <br />
            USER.
          </h3>
          <p className={`${INTER} m-0 font-normal text-[14px] md:text-[15px] leading-[1.6] text-[#BDBDBD]`}>
            Safety only holds when everyone who shapes it is part of it. NAZR brings
            in each stakeholder, so your approach works from every side.
          </p>
        </div>

        {/* Right Orbit Visual (animated) */}
        <StakeholderOrbit />
      </div>

      {/* ---------- Row 3: WHAT YOU GAIN ---------- */}
      <div className="flex flex-col gap-[16px] md:gap-6 md:w-[1200px]">
        <p
          className={`${INTER} m-0 mb-4 flex items-center gap-[16px] text-[16px] font-bold leading-none tracking-normal uppercase text-[#E6007E] md:text-[#EC008C]`}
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
                className={`w-full min-h-[112px] rounded-[14px] p-[20px] flex flex-col items-start gap-[6px] text-left transition-colors duration-200 cursor-pointer ${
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
          {GAIN_CARDS.map((card) => (
            <article
              key={card.title}
              className="group w-full md:w-[384px] md:min-h-[312px] rounded-[16px] pt-[28px] pr-[28px] pb-[32px] pl-[28px] flex flex-col gap-[14px] opacity-100 bg-[#252525] hover:bg-[#EC008C] text-white transition-colors duration-200"
            >
              <span className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-[12px] shrink-0 bg-[#EC008C] group-hover:bg-[#111111] transition-colors duration-200">
                <Image
                  src={card.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="w-[22px] h-[22px]"
                />
              </span>

              <h3 className={`${INTER} m-0 font-bold text-[18px] leading-[1.3] text-white`}>
                {card.title}
              </h3>

              <p className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] text-[#BDBDBD] group-hover:text-white/95 transition-colors duration-200`}>
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* ---------- Row 4: Bottom CTA ---------- */}
      <div className="flex flex-col items-stretch md:items-center justify-center gap-4 md:pt-2 md:w-[1200px] md:flex-row md:gap-6">
        <p
          className={`${INTER} hidden md:block m-0 font-semibold text-[18px] leading-[1.4] text-white text-center`}
        >
          See what having NAZR as your Safety Partner could look like.
        </p>

        <Link
          href="#book-a-demo"
          className={`${INTER} w-full md:w-auto inline-flex items-center justify-center gap-[10px] h-[54px] py-[16px] px-[20px] rounded-[4px] bg-[#E6007E] md:h-[50px] md:pt-[16px] md:pr-[24px] md:pb-[16px] md:pl-[28px] md:bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold text-[18px] md:text-[15px] leading-[1.2] transition-colors whitespace-nowrap shrink-0`}
        >
          <span>Book a Demo</span>
          <Image
            src="/images/Business/ArrowRight.svg"
            alt=""
            width={16}
            height={16}
            className="btn-arrow w-[16px] h-[16px] shrink-0"
          />
        </Link>
      </div>
    </section>
  );
}
