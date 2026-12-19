"use client";

import { useState } from "react";
import type { KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ANTON, INTER } from "@/components/home/shared";

const PRIVACY_ITEMS = [
  "Data hosted in India",
  "Built in line with India's DPDP Act",
  "Location shared only during Shield Mode or an SOS",
  "Audio recorded only during an active SOS",
  "People choose who's in their Trusted Circle",
  "Data deleted on request",
] as const;

const MOBILE_PRIVACY_ITEMS = [
  "Data hosted in India",
  "Built in line with India's DPDP Act",
  "Location shared only in Shield Mode or SOS",
  "Audio recorded only during an active SOS",
  "People choose their Trusted Circle",
  "Data deleted on request",
] as const;

function ShieldCheckIcon() {
  return (
    <svg
      viewBox="0 0 20 22"
      fill="none"
      className="w-[19.4px] h-[22px]"
      aria-hidden="true"
    >
      <path
        d="M10 1.5L2.5 4.8V10.5C2.5 15.3 5.7 19.6 10 20.8C14.3 19.6 17.5 15.3 17.5 10.5V4.8L10 1.5Z"
        stroke="white"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M6.8 11.2L9 13.4L13.5 8.8"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PinkCheckIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      className="w-[18px] h-[18px] shrink-0"
      aria-hidden="true"
    >
      <path
        d="M3.75 9.5L7.25 13L14.25 5.5"
        stroke="#E6007E"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FlagIcon() {
  return (
    <svg viewBox="0 0 22 22" fill="none" className="w-[22px] h-[22px]" aria-hidden="true">
      <path
        d="M4.5 13.5C4.5 13.5 5.4 12.6 8.1 12.6C10.8 12.6 12.6 14.4 15.3 14.4C18 14.4 18.9 13.5 18.9 13.5V3.6C18.9 3.6 18 4.5 15.3 4.5C12.6 4.5 10.8 2.7 8.1 2.7C5.4 2.7 4.5 3.6 4.5 3.6V13.5Z"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 19.3V13.5"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AccessibilityIcon() {
  return (
    <svg viewBox="0 0 22 22" fill="none" className="w-[22px] h-[22px]" aria-hidden="true">
      <circle cx="11" cy="5" r="1.75" stroke="white" strokeWidth="1.8" />
      <path
        d="M7.5 9.2H14.5M11 9.2V13.2M9.2 13.2C7.4 13.5 6.2 15.1 6.4 16.9C6.6 18.6 8.1 19.8 9.8 19.8C11.3 19.8 12.5 18.8 12.9 17.5M11 13.2L14.8 14.2L16.2 18.2"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PinkLockIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="w-[14px] h-[14px] shrink-0" aria-hidden="true">
      <rect
        x="3"
        y="7"
        width="10"
        height="7"
        rx="1.5"
        stroke="#EC008C"
        strokeWidth="1.5"
      />
      <path
        d="M5.2 7V5.2C5.2 3.65 6.45 2.4 8 2.4C9.55 2.4 10.8 3.65 10.8 5.2V7"
        stroke="#EC008C"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

const WHITE_CARD =
  "min-h-[136px] md:min-h-0 bg-white rounded-[14px] md:rounded-[20px] p-[16px] md:p-[28px] flex flex-col gap-[6px] md:gap-3.5 cursor-pointer transition-[box-shadow,transform] duration-300 ease-out outline-none focus-visible:ring-2 focus-visible:ring-[#EC008C] focus-visible:ring-offset-2";
const WHITE_CARD_IDLE = "hover:shadow-[0_8px_20px_rgba(17,17,17,0.08)]";
const WHITE_CARD_SELECTED = "shadow-[0_18px_40px_rgba(17,17,17,0.16),0_4px_12px_rgba(236,0,140,0.12)] -translate-y-1";

export function BusinessWhyDifferentSection() {
  // The white cards lift with a shadow once clicked (or picked with Enter/Space); clicking again clears it.
  const [selected, setSelected] = useState<number | null>(null);
  const cardProps = (i: number) => ({
    role: "button" as const,
    tabIndex: 0,
    "aria-pressed": selected === i,
    onClick: () => setSelected((s) => (s === i ? null : i)),
    onKeyDown: (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setSelected((s) => (s === i ? null : i));
      }
    },
    className: `${WHITE_CARD} ${selected === i ? WHITE_CARD_SELECTED : WHITE_CARD_IDLE}`,
  });

  return (
    <section
      aria-labelledby="why-different-heading"
      className="w-full bg-[#F5F5F5] text-[#111111] opacity-100 px-[16px] py-12 flex flex-col gap-6 md:w-[1440px] md:px-[120px] md:py-20 md:gap-10"
    >
      {/* ---------- Row 1: Header + Right Intro ---------- */}
      <div className="flex flex-col gap-[16px] md:gap-[64px] md:w-[1200px] md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col items-start gap-[16px] md:gap-0 md:flex-1">
          <p
            className={`translate-y-[16.6px] md:translate-y-[5.3px] ${INTER} m-0 mb-4 flex items-center gap-[16px] text-[16px] font-bold leading-none tracking-normal uppercase text-[#E6007E] md:text-[#EC008C]`}
          >
            <span aria-hidden="true" className="block w-7 h-[2px] bg-[#E6007E] md:bg-[#EC008C]" />
            WHAT MAKES NAZR DIFFERENT
          </p>

          <h2
            id="why-different-heading"
            className={`md:-mb-[19.1px] ${ANTON} m-0 font-normal text-[40px] leading-[1.05] tracking-[0] uppercase text-[#111111] md:text-[64px] md:leading-[72px]`}
          >
            <span className="md:hidden">
              DESIGNED BY EXPERTS.
              <br />
              BUILT FOR INDIA.
            </span>
            <span className="hidden md:inline">
              DESIGNED BY EXPERTS. BUILT
              <br />
              FOR INDIA.
            </span>
          </h2>

          <p
            className={`${INTER} md:hidden m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#111111A3]`}
          >
            India&apos;s first integrated women&apos;s safety ecosystem.
          </p>
        </div>

        <p
          className={`${INTER} hidden md:block m-0 font-normal text-[16px] leading-[1.6] tracking-[0] text-[#4A4A4A] md:w-[440px] md:shrink-0 md:pt-[28px]`}
        >
          NAZR is India&apos;s first integrated women&apos;s safety ecosystem, built
          around the people who use it and the organisations that look after them.
        </p>
      </div>

      {/* ---------- Row 2: Bento Grid (Large Dark Card + 2x2 White Cards) ---------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px] md:gap-[24px] md:w-[1200px]">
        {/* Large Left Card */}
        <article className="w-full min-h-[178px] md:w-[588px] md:min-h-[596px] rounded-[16px] md:rounded-[20px] bg-[#0B0B0B] text-white p-[20px] md:p-[40px] flex flex-col justify-start md:justify-end gap-[12px] md:gap-4">
          <span className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-[12px] bg-[#E6007E] md:bg-[#EC008C] shrink-0">
            <span className="md:hidden">
              <ShieldCheckIcon />
            </span>
            <Image
              src="/images/Business/Award.svg"
              alt=""
              width={22}
              height={22}
              className="hidden md:block w-[22px] h-[22px]"
            />
          </span>

          <h3 className="m-0 font-[family-name:var(--font-anton)] font-normal text-[24px] leading-[1.1] uppercase md:font-[family-name:var(--font-inter)] md:font-bold md:text-[20px] md:leading-[1.3] md:normal-case text-white">
            <span className="md:hidden">EXPERT-LED, NOT OFF-THE-SHELF</span>
            <span className="hidden md:inline">Expert-led, not off-the-shelf</span>
          </h3>

          <p className={`${INTER} md:hidden m-0 font-normal text-[14px] leading-[1.55] text-[#FFFFFFB8]`}>
            Psychologists, legal experts and self-defence coaches shape every programme.
          </p>

          <p className={`${INTER} hidden md:block m-0 font-normal text-[14px] leading-[1.55] text-[#BDBDBD] max-w-[460px]`}>
            Psychologists, legal experts and self-defence coaches shape every
            programme, from what a workshop teaches to how an alert is worded.
          </p>
        </article>

        {/* Right 2x2 White Cards */}
        <div className="grid grid-cols-2 gap-[8px] md:gap-[24px]">
          <article {...cardProps(0)}>
            <span className={`${INTER} md:hidden font-bold text-[16px] leading-[1.2] text-[#E6007E]`}>
              01
            </span>
            <span className="hidden md:inline-flex items-center justify-center w-[44px] h-[44px] rounded-[12px] bg-[#EC008C] shrink-0">
              <Image
                src="/images/Business/Plug.svg"
                alt=""
                width={22}
                height={22}
                className="w-[22px] h-[22px]"
              />
            </span>
            <h3 className={`${INTER} m-0 font-semibold md:font-bold text-[14px] md:text-[16px] leading-[1.35] text-[#111111]`}>
              Works with what you have
            </h3>
            <p className={`${INTER} md:hidden m-0 font-normal text-[12px] leading-[1.5] text-[#111111A3]`}>
              As-is, via API, or under your brand.
            </p>
            <p className={`${INTER} hidden md:block m-0 font-normal text-[14px] leading-[1.55] text-[#4A4A4A]`}>
              No need to replace your systems. Use NAZR as it is, plug it into your
              existing app or tools through our API, or launch it under your own brand.
            </p>
          </article>

          <article {...cardProps(1)}>
            <span className={`${INTER} md:hidden font-bold text-[16px] leading-[1.2] text-[#E6007E]`}>
              02
            </span>
            <Image
              src="/images/Business/Icon Box2.svg"
              alt=""
              width={44}
              height={44}
              className="hidden md:block w-[44px] h-[44px] rounded-[12px] shrink-0"
            />
            <h3 className={`${INTER} m-0 font-semibold md:font-bold text-[14px] md:text-[16px] leading-[1.35] text-[#111111]`}>
              Care beyond your premises
            </h3>
            <p className={`${INTER} md:hidden m-0 font-normal text-[12px] leading-[1.5] text-[#111111A3]`}>
              On site and on the move.
            </p>
            <p className={`${INTER} hidden md:block m-0 font-normal text-[14px] leading-[1.55] text-[#4A4A4A]`}>
              People are supported on site and on the move. Alerts go to the right
              people based on where someone is, with clear roles for your team and
              their personal contacts.
            </p>
          </article>

          <article {...cardProps(2)}>
            <span className={`${INTER} md:hidden font-bold text-[16px] leading-[1.2] text-[#E6007E]`}>
              03
            </span>
            <span className="hidden md:inline-flex items-center justify-center w-[44px] h-[44px] rounded-[12px] bg-[#EC008C] shrink-0">
              <FlagIcon />
            </span>
            <h3 className={`${INTER} m-0 font-semibold md:font-bold text-[14px] md:text-[16px] leading-[1.35] text-[#111111]`}>
              Built for India
            </h3>
            <p className={`${INTER} md:hidden m-0 font-normal text-[12px] leading-[1.5] text-[#111111A3]`}>
              India&apos;s campuses, nights out and helplines.
            </p>
            <p className={`${INTER} hidden md:block m-0 font-normal text-[14px] leading-[1.55] text-[#4A4A4A]`}>
              Made in India, designed around Indian campuses, workplaces and nights out,
              with India&apos;s helplines built into the app.
            </p>
          </article>

          <article {...cardProps(3)}>
            <span className={`${INTER} md:hidden font-bold text-[16px] leading-[1.2] text-[#E6007E]`}>
              04
            </span>
            <span className="hidden md:inline-flex items-center justify-center w-[44px] h-[44px] rounded-[12px] bg-[#EC008C] shrink-0">
              <AccessibilityIcon />
            </span>
            <h3 className={`${INTER} m-0 font-semibold md:font-bold text-[14px] md:text-[16px] leading-[1.35] text-[#111111]`}>
              Inclusive by design
            </h3>
            <p className={`${INTER} md:hidden m-0 font-normal text-[12px] leading-[1.5] text-[#111111A3]`}>
              Simpler layouts, accessibility built in.
            </p>
            <p className={`${INTER} hidden md:block m-0 font-normal text-[14px] leading-[1.55] text-[#4A4A4A]`}>
              Built so everyone can use it, with simpler layouts and accessibility
              features for people with disabilities.
            </p>
          </article>
        </div>
      </div>

      {/* ---------- Row 3: Dark Privacy / Compliance Card ---------- */}
      <div className="w-full min-h-[276px] md:min-h-0 md:w-[1200px] rounded-[16px] md:rounded-[20px] bg-[#111111] text-white p-[20px] md:px-[40px] md:py-[32px] flex flex-col gap-[12px] md:gap-5">
        <div className="flex flex-col md:flex-row md:flex-wrap md:items-baseline gap-y-1 md:gap-x-4">
          <h3
            className={`${ANTON} m-0 font-normal text-[24px] md:text-[32px] leading-[1.1] md:leading-[1] tracking-[0] uppercase text-white`}
          >
            <span className="md:hidden">CERTIFIED · TESTED · COMPLIANT</span>
            <span className="hidden md:inline">PRIVACY, BUILT IN.</span>
          </h3>
          <p className={`${INTER} md:hidden m-0 mt-1 font-normal text-[12px] leading-[1.5] text-[#FFFFFFB8]`}>
            Privacy, built in. Safety should never cost privacy.
          </p>
          <p className={`${INTER} hidden md:block m-0 font-normal text-[14px] leading-[1.5] text-[#8A8A8A]`}>
            Safety should never cost privacy.
          </p>
        </div>

        {/* Mobile Privacy Checklist */}
        <ul
          role="list"
          className={`${INTER} md:hidden list-none m-0 p-0 flex flex-col gap-[8px]`}
        >
          {MOBILE_PRIVACY_ITEMS.map((item) => (
            <li
              key={item}
              className="min-h-[18px] flex items-center gap-[8px] font-normal text-[12px] leading-[1.5] text-white"
            >
              <PinkCheckIcon />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Desktop Privacy Grid */}
        <ul
          role="list"
          className={`${INTER} hidden md:grid list-none m-0 p-0 grid-cols-3 gap-x-8 gap-y-3.5`}
        >
          {PRIVACY_ITEMS.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-[13px] leading-[1.4] text-[#D4D4D4]">
              <PinkLockIcon />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- Row 4: Book a Demo CTA ---------- */}
      <div className="w-full md:w-[1200px]">
        <Link
          href="#book-a-demo"
          className={`${INTER} w-full md:w-auto inline-flex items-center justify-center gap-[10px] h-[54px] py-[16px] px-[20px] rounded-[4px] bg-[#E6007E] md:h-[50px] md:pt-[16px] md:pr-[24px] md:pb-[16px] md:pl-[28px] md:bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold text-[18px] md:text-[15px] leading-[1.2] transition-colors whitespace-nowrap`}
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
