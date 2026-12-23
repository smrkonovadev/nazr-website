"use client";

import Image from "@/components/ui/ZoomImage";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SosPhoneMockup } from "@/components/ui/HelpWithoutHoldUp";
import { ANTON, INTER } from "./shared";

// Figma: WebReDesign / "NAZR_SOS_3_Ways" (node 245:1581 on the home page), a 1440 x 920 frame.
// Desktop values below are the Figma pixel positions inside that frame.

const APP_STORE_URL = "https://apps.apple.com/in/app/nazr-women-safety-app/id6787188929";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.nazr.app";

const WAYS = [
  {
    id: 1,
    num: "01",
    title: "In-App SOS Button",
    description: "Tap the SOS button in the NAZR app to alert your support network.",
  },
  {
    id: 2,
    num: "02",
    title: "Volume Button SOS",
    note: "(Only for Android)",
    description: "Press your volume button three times to instantly trigger an SOS and alert your trusted contacts.",
  },
  {
    id: 3,
    num: "03",
    title: "Home Widget SOS",
    description: "Trigger SOS directly from your home screen without opening the application.",
  },
] as { id: number; num: string; title: string; note?: string; description: string }[];

// Concentric rings behind the phone (diameters from Figma), centred on the phone.
const RINGS = [500, 410, 320, 230];
// Mobile ("SOS – 3 Ways", node 168:395): rings in the 361 x 414 panel, centred at (180.5, 202).
const RINGS_MOBILE = [331, 272, 212, 152];

function AppleLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8.93-2.85-.9.04-1.99.6-2.63 1.35-.57.65-.98 1.71-.87 2.73.99.08 2.02-.52 2.57-1.23z"
      />
    </svg>
  );
}

export function HomeSosThreeWays() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [preloaded, setPreloaded] = useState(false);
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  // Load the phone animations only once the section is close to the viewport.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // After the default animation, warm up the three card animations so hovering is instant.
  useEffect(() => {
    if (!isInView) return;
    const timer = setTimeout(() => setPreloaded(true), 1500);
    return () => clearTimeout(timer);
  }, [isInView]);

  const effectiveCard = hoveredCard ?? activeCard;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="sos-three-ways-heading"
      className="relative w-full bg-[#F5F5F5] text-[#161616] flex flex-col gap-4 px-4 py-12 md:block md:p-0 md:h-[909px]"
    >
      {/* ---------- Heading (Figma text boxes: heading 366, 75; subtitle 412, 168.7) ---------- */}
      <div className="text-center md:text-left md:absolute md:left-[366px] md:top-[75px]">
        <h2
          id="sos-three-ways-heading"
          className={`${ANTON} m-0 uppercase text-[36px] leading-[1.05] md:text-[64px] md:leading-[96px] md:whitespace-nowrap text-[#161616]`}
        >
          Help<span className="md:hidden">.</span> <br className="md:hidden" />
          without the hold up.
        </h2>
        <p
          className={`mb-[7.9px] md:mb-0 ${INTER} m-0 mt-4 md:mt-[-2.3px] md:ml-[46px] text-[16px] leading-[22.5px] md:leading-[19.4px] md:whitespace-nowrap font-normal text-[#161616]`}
        >
          Three ways to activate SOS. For whichever you can reach the fastest.
        </p>
      </div>

      {/* ---------- Dark card with rings + phone ---------- */}
      <div
        className="relative h-[414px] overflow-hidden rounded-[14.5px] bg-[#171717] md:rounded-[22px] md:absolute md:left-[64px] md:top-[214px] md:w-[545px] md:h-[625px]"
      >
        {/* Ring centre: Figma (336, 530) in the section = (272, 305) inside the card */}
        <div aria-hidden="true" className="md:hidden absolute left-1/2 top-[202px]">
          {RINGS_MOBILE.map((d) => (
            <span
              key={d}
              className="absolute rounded-full border border-[#6E2750]"
              style={{ width: d, height: d, left: -d / 2, top: -d / 2 }}
            />
          ))}
        </div>
        <div aria-hidden="true" className="hidden md:block absolute left-[272px] top-[305px]">
          {RINGS.map((d) => (
            <span
              key={d}
              className="absolute rounded-full border-[1.5px] border-[#6E2750]"
              style={{ width: d, height: d, left: -d / 2, top: -d / 2 }}
            />
          ))}
        </div>

        {/* Phone: Figma box 250 x 524 centred at (274, 310) in the card (mobile: 166 x 347 centred at
            (181.5, 205.7)). The phone sits off-centre in the lottie canvas, so the wrapper is offset. */}
        <div className="absolute left-[calc(50%-13.6px)] top-[222.3px] -translate-x-1/2 -translate-y-1/2 scale-[0.647] md:scale-[0.9765] md:left-[252px] md:top-[335px]">
          <SosPhoneMockup
            effectiveCard={effectiveCard}
            isInView={isInView}
            preloaded={preloaded}
            containerClass="w-[372px] h-[625px]"
          />
        </div>
      </div>

      {/* ---------- Three ways ---------- */}
      <ul className="list-none m-0 p-0 pt-2 flex flex-col gap-3 md:pt-0 md:gap-[22px] md:absolute md:left-[640px] md:top-[214px] md:w-[736px]">
        {WAYS.map((way) => {
          const isActive = effectiveCard === way.id;
          return (
            <li
              key={way.id}
              onMouseEnter={() => setHoveredCard(way.id)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => setActiveCard((cur) => (cur === way.id ? null : way.id))}
              className={`relative overflow-hidden grid grid-cols-[auto_1fr] items-center gap-x-[14px] rounded-[14px] bg-white pl-[23px] pr-[18px] py-5 cursor-pointer select-none transition-shadow duration-300 md:block md:p-0 md:h-[153px] ${
                isActive ? "shadow-[0_12px_30px_rgba(22,22,22,0.13),0_4px_10px_rgba(22,22,22,0.07),0_8px_24px_rgba(230,0,126,0.09)]" : ""
              }`}
            >
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[5px] bg-[#E6007E]" />

              {/* Figma: number 38.8, 32.8 / title 92.5, 31 / copy 93, 80 inside the 736 x 153 card.
                  On desktop each description stays on one line: the longest is ~615px of the ~640px available. */}
              <span
                aria-hidden="true"
                className={`${ANTON} text-[26px] leading-[39px] md:absolute md:left-[38.8px] md:top-[43.8px] text-[#E6007E]`}
              >
                {way.num}
              </span>

              <div className="contents md:block md:absolute md:left-[92.5px] md:top-[42px]">
                <h3 className={`${ANTON} m-0 text-[24px] leading-[36px] md:text-[30px] md:leading-[45px] text-[#161616]`}>
                  <span className="sr-only">{way.num}. </span>
                  {way.title}
                  {way.note && (
                    <span className={`${INTER} block whitespace-nowrap text-[13px] leading-[18px] font-medium normal-case text-[#777777] md:inline md:ml-2 md:align-middle md:text-[14px] md:leading-none`}>
                      {way.note}
                    </span>
                  )}
                </h3>
                <p
                  className={`${INTER} col-span-2 m-0 mt-[6px] md:mt-[4px] md:ml-[0.5px] md:pr-6 text-[16px] leading-[1.45] font-normal md:font-medium md:tracking-[-0.02em] text-[#333333]`}
                >
                  {way.description}
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      {/* ---------- App buttons ---------- */}
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-4 md:gap-0 md:absolute md:left-[639.5px] md:top-[787.5px] md:w-[571px] md:h-[53px]">
        <Link
          href="/nazrapp"
          aria-label="Get the NAZR safety app"
          className={`${INTER} inline-flex items-center justify-center gap-[10px] h-[45px] w-full rounded-[4px] border border-[#E6007E] bg-[#111111] hover:bg-[#1f1f1f] text-white text-[16px] leading-[19px] font-medium transition-colors md:gap-[6px] md:h-[53px] md:w-[181px] md:px-4 md:border-[#FF0E97] md:bg-black md:text-[#FFF1EB] md:font-[family-name:var(--font-roboto)] md:leading-[20px] md:font-normal md:absolute md:left-0 md:top-0`}
        >
          <Image
            unoptimized
            src="/images/logosvg.svg"
            alt=""
            width={35}
            height={24}
            className="owl-lead shrink-0 w-[30px] h-[20.57px] md:w-[35px] md:h-[24px] brightness-0 invert md:sepia-[0.15]"
          />
          <span>Get the app</span>
        </Link>

        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download on the App Store"
          className={`${INTER} relative block h-[49px] w-[170px] transition-opacity hover:opacity-85 md:h-[52px] md:w-[180px] md:rounded-[9px] md:border md:border-[#A6A6A6] md:bg-black md:hover:bg-[#1f1f1f] md:hover:opacity-100 text-white md:transition-colors md:absolute md:left-[196.5px] md:top-[0.5px]`}
        >
          <Image unoptimized src="/images/home-mobile/badge-app-store.svg" alt="Download on the App Store" width={170} height={49} className="md:hidden w-[170px] h-[49px]" />
          {/* Desktop positions are the Figma badge glyph boxes (logo 27.6 x 33 at 17,8) */}
          <span aria-hidden="true" className="hidden md:block">
            <AppleLogo className="absolute left-[10px] top-[1px] w-[43px] h-[43px]" />
            <span className="absolute left-[55px] top-[6px] text-[12px] leading-[12px] tracking-[0.8px] font-normal whitespace-nowrap">
              Download on the
            </span>
            <span className="absolute left-[55px] top-[19px] text-[24.5px] leading-[24.5px] tracking-[-0.04em] font-semibold whitespace-nowrap">
              App Store
            </span>
          </span>
        </a>

        <a
          href={PLAY_STORE_URL}
          aria-label="Get it on Google Play"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-[49px] w-[170px] md:h-[52px] md:w-[180px] transition-opacity hover:opacity-85 md:absolute md:left-[390.5px] md:top-[0.5px]"
        >
          <Image
            unoptimized
            src="/images/home-mobile/badge-google-play.svg"
            alt="Get it on Google Play"
            width={170}
            height={49}
            className="md:hidden w-[170px] h-[49px]"
          />
          <Image
            unoptimized
            src="/images/google-play-badge.png"
            alt="Get it on Google Play"
            width={201}
            height={57}
            className="hidden md:block w-full h-[52px] object-contain"
          />
        </a>
      </div>
    </section>
  );
}
