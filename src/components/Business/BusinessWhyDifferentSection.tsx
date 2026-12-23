"use client";

import { useState } from "react";
import type { KeyboardEvent } from "react";
import Image from "@/components/ui/ZoomImage";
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
    <Image
      src="/images/Business/mobile/icon-shield-lg.svg"
      alt=""
      width={20}
      height={22}
      className="w-[19.4px] h-[22px]"
    />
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
        d="M15 4.5L6.75 12.75L3 9"
        stroke="#E6007E"
        strokeWidth="2"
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
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-[22px] h-[22px]"
      aria-hidden="true"
    >
      <circle cx="16" cy="4" r="1" />
      <path d="m18 19 1-7-6 1" />
      <path d="m5 8 3-3 5.5 3-2.36 3.5" />
      <path d="M4.24 14.5a5 5 0 0 0 6.88 6" />
      <path d="M13.76 17.5a5 5 0 0 0-6.88-6" />
    </svg>
  );
}

function PinkLockIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="w-[16px] h-[16px] shrink-0" aria-hidden="true">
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
  "bg-white rounded-[14px] md:rounded-[16px] p-[16px] md:pt-[28px] md:px-[28px] md:pb-[32px] flex flex-col gap-[6px] md:gap-3.5 cursor-pointer transition-[box-shadow,transform] duration-300 ease-out outline-none focus-visible:ring-2 focus-visible:ring-[#EC008C] focus-visible:ring-offset-2";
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
    // Figma: desktop "08 What Makes NAZR Different" 986:45739; mobile "07 India Experts" 986:45378.
    <section
      aria-labelledby="why-different-heading"
      className="w-full bg-[#F5F5F5] text-[#111111] opacity-100 px-[16px] py-12 flex flex-col gap-6 md:w-[1440px] md:px-[120px] md:py-[120px] md:gap-7"
    >
      {/* ---------- Row 1: Header + Right Intro (986:45740 / 986:45379) ---------- */}
      <div className="flex flex-col gap-[16px] md:gap-[64px] md:w-[1200px] md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col items-center text-center md:items-start md:text-left gap-[16px] md:gap-0 md:flex-1">
          <p
            className={`translate-y-[0px] md:translate-y-[4px] ${INTER} m-0 md:mb-5 flex items-center gap-[12px] text-[14px] font-medium leading-[1.2] tracking-[0.14em] md:font-semibold uppercase text-[#E6007E] md:text-[#EC008C]`}
          >
            <span aria-hidden="true" className="block w-7 h-[2px] bg-[#E6007E] md:bg-[#EC008C]" />
            WHAT MAKES NAZR DIFFERENT
          </p>

          <h2
            id="why-different-heading"
            className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] tracking-[0] uppercase text-[#111111] md:text-[64px] md:leading-[72px]`}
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
            className={`${INTER} md:hidden m-0 font-normal text-[16px] leading-[22px] md:leading-[1.55] tracking-[0] text-[#111111A3]`}
          >
            India&apos;s first integrated women&apos;s safety ecosystem.
          </p>
        </div>

        <p
          className={`${INTER} hidden md:block m-0 font-normal text-[16px] leading-[1.6] md:leading-[22px] tracking-[0] text-[#5C5C5C] md:w-[460px] md:shrink-0`}
        >
          NAZR is India&apos;s first integrated women&apos;s safety ecosystem, built
          around the people who use it and the organisations that look after them.
        </p>
      </div>

      {/* ---------- Row 2: Bento Grid (Large Dark Card + 2x2 White Cards) (986:45745 / 986:45385 + 986:45391) ---------- */}
      <div className="grid grid-cols-1 md:grid-cols-[616px_560px] gap-6 md:gap-[24px] md:w-[1200px]">
        {/* Large Left Card */}
        <article className="group relative isolate overflow-hidden w-full min-h-[178px] md:w-[616px] md:min-h-0 rounded-[16px] bg-[#111111] md:bg-[#090909] text-white p-[20px] md:pt-[28px] md:px-[28px] md:pb-[32px] flex flex-col items-center text-center md:items-start md:text-left justify-start md:justify-end gap-[12px] md:gap-[14px]">
          {/* Workshop photo behind the copy (Figma 1201:9349), faded to the card colour where the text sits. */}
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <Image
              src="/images/Business/expert-led-workshop.webp"
              alt=""
              fill
              sizes="(max-width: 767px) 361px, 616px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,17,0.55)_0%,rgba(17,17,17,0.92)_100%)] md:bg-[linear-gradient(180deg,rgba(9,9,9,0)_25%,rgba(9,9,9,0.75)_58%,#090909_88%)]" />
          </div>
          <span className="icon-grad inline-flex items-center justify-center w-[44px] h-[44px] rounded-[12px] bg-[#E6007E] md:bg-[#EC008C] shrink-0">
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

          <span aria-hidden="true" className="hidden md:block h-[6px] shrink-0" />

          <h3 className="m-0 font-[family-name:var(--font-anton)] font-normal text-[24px] leading-[1.1] uppercase md:font-[family-name:var(--font-inter)] md:font-semibold md:text-[28px] md:leading-[1.4] md:normal-case text-white">
            <span className="md:hidden">EXPERT-LED, NOT OFF-THE-SHELF</span>
            <span className="hidden md:inline">Expert-led, not off-the-shelf</span>
          </h3>

          <p className={`${INTER} md:hidden m-0 font-normal text-[16px] leading-[22px] md:leading-[1.55] text-[#FFFFFFB8]`}>
            Psychologists, legal experts and self-defence coaches shape every programme.
          </p>

          <p className={`${INTER} hidden md:block m-0 font-normal text-[16px] leading-[1.55] md:leading-[22px] text-[#BDBDBD]`}>
            Psychologists, legal experts and self-defence coaches shape every
            programme, from what a workshop teaches to how an alert is worded.
          </p>
        </article>

        {/* Right 2x2 White Cards */}
        <div className="grid grid-cols-2 gap-[8px] md:gap-[24px]">
          <article {...cardProps(0)}>
            <span className={`${INTER} md:hidden font-semibold text-[15px] leading-[1.2] text-[#E6007E]`}>
              01
            </span>
            <span className="icon-grad hidden md:inline-flex items-center justify-center w-[44px] h-[44px] rounded-[12px] bg-[#EC008C] shrink-0">
              <Image
                src="/images/Business/Plug.svg"
                alt=""
                width={22}
                height={22}
                className="w-[22px] h-[22px]"
              />
            </span>
            <h3 className={`${INTER} m-0 font-semibold text-[14px] md:text-[16px] leading-[1.35] md:leading-[1.4] text-[#111111]`}>
              Works with what you have
            </h3>
            <p className={`${INTER} md:hidden m-0 font-normal text-[12px] leading-[1.5] text-[#111111A3]`}>
              As-is, via API, or under your brand.
            </p>
            <p className={`${INTER} hidden md:block m-0 font-normal text-[14px] leading-[1.55] text-[#5C5C5C]`}>
              No need to replace your systems. Use NAZR as it is, plug it into your
              existing app or tools through our API, or launch it under your own brand.
            </p>
          </article>

          <article {...cardProps(1)}>
            <span className={`${INTER} md:hidden font-semibold text-[15px] leading-[1.2] text-[#E6007E]`}>
              02
            </span>
            <Image
              src="/images/Business/icon-box-2-grad.svg"
              alt=""
              width={44}
              height={44}
              className="hidden md:block w-[44px] h-[44px] rounded-[12px] shrink-0"
            />
            <h3 className={`${INTER} m-0 font-semibold text-[14px] md:text-[16px] leading-[1.35] md:leading-[1.4] text-[#111111]`}>
              Care beyond your premises
            </h3>
            <p className={`${INTER} md:hidden m-0 font-normal text-[12px] leading-[1.5] text-[#111111A3]`}>
              On site and on the move.
            </p>
            <p className={`${INTER} hidden md:block m-0 font-normal text-[14px] leading-[1.55] text-[#5C5C5C]`}>
              People are supported on site and on the move. Alerts go to the right
              people based on where someone is, with clear roles for your team and
              their personal contacts.
            </p>
          </article>

          <article {...cardProps(2)}>
            <span className={`${INTER} md:hidden font-semibold text-[15px] leading-[1.2] text-[#E6007E]`}>
              03
            </span>
            <span className="icon-grad hidden md:inline-flex items-center justify-center w-[44px] h-[44px] rounded-[12px] bg-[#EC008C] shrink-0">
              <FlagIcon />
            </span>
            <h3 className={`${INTER} m-0 font-semibold text-[14px] md:text-[16px] leading-[1.35] md:leading-[1.4] text-[#111111]`}>
              Built for India
            </h3>
            <p className={`${INTER} md:hidden m-0 font-normal text-[12px] leading-[1.5] text-[#111111A3]`}>
              India&apos;s campuses, nights out and helplines.
            </p>
            <p className={`${INTER} hidden md:block m-0 font-normal text-[14px] leading-[1.55] text-[#5C5C5C]`}>
              Made in India, designed around Indian campuses, workplaces and nights out,
              with India&apos;s helplines built into the app.
            </p>
          </article>

          <article {...cardProps(3)}>
            <span className={`${INTER} md:hidden font-semibold text-[15px] leading-[1.2] text-[#E6007E]`}>
              04
            </span>
            <span className="icon-grad hidden md:inline-flex items-center justify-center w-[44px] h-[44px] rounded-[12px] bg-[#EC008C] shrink-0">
              <AccessibilityIcon />
            </span>
            <h3 className={`${INTER} m-0 font-semibold text-[14px] md:text-[16px] leading-[1.35] md:leading-[1.4] text-[#111111]`}>
              Inclusive by design
            </h3>
            <p className={`${INTER} md:hidden m-0 font-normal text-[12px] leading-[1.5] text-[#111111A3]`}>
              Simpler layouts, accessibility built in.
            </p>
            <p className={`${INTER} hidden md:block m-0 font-normal text-[14px] leading-[1.55] text-[#5C5C5C]`}>
              Built so everyone can use it, with simpler layouts and accessibility
              features for people with disabilities.
            </p>
          </article>
        </div>
      </div>

      {/* ---------- Row 3: Dark Privacy / Compliance Card (986:45759 / 986:45410) ---------- */}
      <div className="w-full min-h-[276px] md:min-h-0 md:w-[1200px] rounded-[16px] md:rounded-[24px] bg-[#111111] text-white p-[20px] md:px-[40px] md:pt-[38px] md:pb-[36px] flex flex-col gap-[12px] md:gap-5">
        <div className="flex flex-col md:flex-row md:flex-wrap md:items-baseline gap-y-3 md:gap-y-1 md:gap-x-4">
          <h3
            className={`${ANTON} m-0 font-normal text-[24px] md:text-[32px] leading-[1.1] md:leading-[1] tracking-[0] uppercase text-white`}
          >
            <span className="md:hidden">CERTIFIED · TESTED · COMPLIANT</span>
            <span className="hidden md:inline">PRIVACY, BUILT IN.</span>
          </h3>
          <p className={`${INTER} md:hidden m-0 font-normal text-[16px] leading-[22px] md:leading-[1.5] text-[#FFFFFFB8]`}>
            Privacy, built in. Safety should never cost privacy.
          </p>
          <p className={`${INTER} hidden md:block m-0 font-normal text-[16px] leading-[1.6] md:leading-[22px] text-[#BDBDBD]`}>
            Safety should never cost privacy.
          </p>
        </div>

        {/* Mobile Privacy Checklist */}
        <ul
          role="list"
          className={`${INTER} md:hidden list-none m-0 p-0 flex flex-col gap-[12px]`}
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
          className={`${INTER} hidden md:grid list-none m-0 p-0 grid-cols-[repeat(3,360px)] gap-x-4 gap-y-3.5`}
        >
          {PRIVACY_ITEMS.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-[14px] leading-[1.55] text-white whitespace-nowrap">
              <PinkLockIcon />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- Row 4: Book a Demo CTA (986:45782 / 986:45437), centred on desktop ---------- */}
      <div className="w-full md:w-[1200px] md:flex md:justify-center">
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
            className="w-[16px] h-[16px] shrink-0"
          />
        </Link>
      </div>
    </section>
  );
}
