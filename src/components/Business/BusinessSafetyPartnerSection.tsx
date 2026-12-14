"use client";

import { useState } from "react";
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
      className="w-full bg-[#111111] text-white opacity-100 px-[16px] py-[48px] flex flex-col gap-[24px] md:w-[1440px] md:min-h-[1984px] md:p-[120px] md:gap-[56px]"
    >
      {/* ---------- Row 1: Header + NAZR Partner Pill + Right Copy ---------- */}
      <div className="flex flex-col gap-[16px] md:w-[1200px] md:flex-row md:items-start md:justify-between md:gap-[64px]">
        <div className="flex flex-col items-start gap-[16px] md:gap-0 md:flex-1">
          <p
            className={`${INTER} m-0 md:mb-3 flex items-center gap-3 font-medium md:font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] md:text-[#EC008C]`}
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

          <div className="hidden md:inline-flex mt-5 items-center md:w-[286px] h-[45px] pt-[10px] pr-[20px] pb-[10px] pl-[16px] gap-[10px] rounded-[999px] border-[1.5px] border-[#EC008C] opacity-100">
            <span
              aria-hidden="true"
              className="inline-block w-[18px] h-[18px] shrink-0 bg-[#EC008C]"
              style={{
                WebkitMask: 'url("/images/Business/Shield.svg") no-repeat center / contain',
                mask: 'url("/images/Business/Shield.svg") no-repeat center / contain',
              }}
            />
            <span className="font-[family-name:var(--font-bebas)] font-normal text-[22px] leading-[1] tracking-[0] text-white">
              NAZR
            </span>
            <span
              className={`${INTER} font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C] whitespace-nowrap`}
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

      {/* ---------- Row 2 Mobile: NAZR Hub Diagram & 6 Stakeholder Nodes ---------- */}
      <div className="flex flex-col items-center md:hidden w-full">
        {/* Hub Halo (168x168) + NAZR Hub Image (136x136) */}
        <div className="w-[168px] h-[168px] rounded-[84px] bg-[#E6007E29] flex items-center justify-center">
          <div className="relative w-[136px] h-[136px] rounded-[68px] overflow-hidden">
            <Image
              src="/images/Business/NAZR Hub.png"
              alt="NAZR Safety Partner"
              fill
              sizes="136px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Vertical Connector (2x24) */}
        <div aria-hidden="true" className="w-[2px] h-[24px] bg-[#E6007E]" />

        {/* Horizontal Bridge Line */}
        <div aria-hidden="true" className="w-full h-[2px] bg-[#E6007E]" />

        {/* 2x3 Stakeholder Nodes Grid */}
        <div className="w-full grid grid-cols-2 gap-[8px]">
          {MOBILE_STAKEHOLDERS.map((node) => (
            <div
              key={node.title}
              className="w-full min-h-[84px] rounded-[12px] p-[12px] bg-[#FFFFFF0F] border-t-2 border-[#E6007E] flex flex-col gap-[4px]"
            >
              <h3
                className={`${INTER} m-0 font-semibold text-[14px] leading-[1.3] tracking-[0] text-white`}
              >
                {node.title}
              </h3>
              <p
                className={`${INTER} m-0 font-normal text-[12px] leading-[1.5] tracking-[0] text-[#FFFFFFB8]`}
              >
                {node.description}
              </p>
            </div>
          ))}
        </div>
      </div>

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

        {/* Right Orbit Visual */}
        <div className="relative flex flex-col items-center gap-4 md:block md:w-[760px] md:h-[460px] md:shrink-0">
          <div className="relative w-[220px] h-[220px] md:w-[300px] md:h-[300px] md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
            <Image
              src="/images/Business/Ring.png"
              alt="NAZR central safety partner ecosystem connecting all stakeholders"
              fill
              sizes="(max-width: 767px) 220px, 300px"
              className="object-contain"
            />
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 md:contents">
            {STAKEHOLDERS.map((item) => (
              <div
                key={item.title}
                className={`rounded-[12px] border border-[#EC008C]/50 bg-[#1B1B1B]/95 px-[18px] py-[14px] flex flex-col gap-1 md:absolute md:w-[232px] md:z-10 ${item.desktopClass}`}
              >
                <h4 className={`${INTER} m-0 font-semibold text-[13px] leading-[1.3] text-white`}>
                  {item.title}
                </h4>
                <p className={`${INTER} m-0 font-normal text-[12px] leading-[1.45] text-[#BDBDBD]`}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- Row 3: WHAT YOU GAIN ---------- */}
      <div className="flex flex-col gap-[16px] md:gap-6 md:w-[1200px]">
        <p
          className={`${INTER} m-0 flex items-center gap-3 font-medium md:font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] md:text-[#EC008C]`}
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
          href="#book-demo"
          className={`${INTER} w-full md:w-auto inline-flex items-center justify-center gap-[10px] h-[54px] py-[16px] px-[20px] rounded-[4px] bg-[#E6007E] md:h-[50px] md:pt-[16px] md:pr-[24px] md:pb-[16px] md:pl-[28px] md:rounded-[999px] md:bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold text-[18px] md:text-[15px] leading-[1.2] transition-colors whitespace-nowrap shrink-0`}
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
