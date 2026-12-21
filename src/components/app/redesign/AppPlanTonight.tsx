"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ANTON, INTER } from "@/components/home/shared";
import { APP_STORE_LABEL, APP_STORE_URL, GET_APP_ID, PLAY_STORE_LABEL, PLAY_STORE_URL } from "./links";

// Figma WebReDesign "What's the plan tonight?" (nodes 162:1080 to 162:1105 on frame 32:121):
// 1440 x 649.2 from Figma y 4656.5, so desktop positions are the Figma y values minus 4656.5.
// One state per chip on "Final Arrangments" (426:20187 Shield Mode, 426:20210 SOS, 426:20261 Trusted
// Circle, 426:20186 Helpline Directory). Like a video, the section plays through them on its own
// until someone picks a chip; it holds still while hovered or focused, and for reduced motion.
// Mobile follows "Section / Plan Tonight" on "AppPage - Mobile" (426:14226): a black rounded card with a
// 2 x 2 grid of chips, the feature card and the download card, all stacked.

/** `short` is the mobile copy where the mobile Figma has one. */
const PLANS: { chip: string; feature: string; text: string; short?: string }[] = [
  {
    chip: "Cab ride home",
    feature: "SHIELD MODE",
    text: "Set your destination and check in along the way. Miss a check-in and your Trusted Circle is alerted.",
    short: "Set a destination. Miss a check-in and your circle is alerted.",
  },
  {
    chip: "Night out",
    feature: "SOS",
    text: "Press volume 3 times. Up to five people get your live location on WhatsApp, with SMS as backup.",
  },
  {
    chip: "Solo trip",
    feature: "TRUSTED CIRCLE",
    text: "Your people follow your live location. They don’t even need the app.",
  },
  {
    chip: "Walking home",
    feature: "HELPLINE DIRECTORY",
    text: "The closest right numbers, ready to call in one tap.",
  },
];

/** How long each plan shows while the section plays through them. */
const STEP_MS = 4000;

export function AppPlanTonight() {
  const [active, setActive] = useState(0);
  // Stops for good once a chip is picked; pauses while the pointer or focus is inside.
  const [autoplay, setAutoplay] = useState(true);
  const [paused, setPaused] = useState(false);
  const plan = PLANS[active];

  useEffect(() => {
    if (!autoplay || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % PLANS.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [active, autoplay, paused]);

  const pick = (i: number) => {
    setAutoplay(false);
    setActive(i);
  };

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
      aria-labelledby="plan-tonight-heading"
      className="relative mx-4 mb-4 rounded-[20px] bg-black text-white flex flex-col gap-4 px-5 py-6 md:flex-row md:items-center md:gap-0 md:mx-0 md:mb-0 md:w-full md:rounded-none md:bg-[#252525] md:p-0 md:h-[627px]"
    >
      <h2
        id="plan-tonight-heading"
        className={`${ANTON} m-0 text-center text-[40px] leading-[1.08] md:text-left md:absolute md:left-[114px] md:top-[92px] md:text-[80px] md:leading-[93.64px] md:whitespace-nowrap`}
      >
        WHAT&apos;S THE PLAN <br className="hidden md:block" />
        <span className="md:text-[#E6007E]">TONIGHT?</span>
      </h2>

      <div
        role="tablist"
        aria-label="Pick a plan"
        className={`${INTER} grid grid-cols-2 gap-2 md:flex md:flex-wrap md:gap-[15px] md:absolute md:left-[114.45px] md:top-[303.81px]`}
      >
        {PLANS.map((p, i) => {
          const isActive = i === active;
          return (
            <button
              key={p.chip}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => pick(i)}
              className={`h-11 rounded-[22px] border-2 text-[15px] leading-[1.45] font-semibold whitespace-nowrap transition-colors md:h-[43.7px] md:rounded-[22.89px] md:border-[2.08px] md:px-[18.73px] md:text-[16.65px] md:leading-normal ${
                isActive ? "border-[#E6007E] bg-[#E6007E]" : "border-white/50 hover:border-white md:border-[#8A8A8A]"
              }`}
            >
              {p.chip}
            </button>
          );
        })}
      </div>

      {/* Height follows the copy: 191.45 for two lines, 162.3 for one (Figma 426:20197 / 426:20271). */}
      <div
        aria-live={autoplay ? "off" : "polite"}
        className={`${INTER} rounded-[12px] bg-[#111111] p-4 max-md:text-center md:rounded-[12.49px] md:absolute md:left-[114.45px] md:top-[376.65px] md:w-[657.57px] md:px-[27.05px] md:pt-[27.05px] md:pb-[25px]`}
      >
        <p className="m-0 text-[12px] font-semibold tracking-[1px] leading-[1.45] text-white/72 md:text-[13.53px] md:leading-[16px] md:tracking-[0.08em] md:text-[#BDBDBD]">
          NAZR HAS YOU COVERED WITH
        </p>
        {/* key restarts the fade for each plan */}
        <div key={active} className="motion-safe:animate-plan-in">
          <h3 className={`${ANTON} m-0 mt-1 text-[24px] leading-[1.08] text-[#E6007E] md:mt-[4.81px] md:text-[45.78px] md:leading-[69px]`}>{plan.feature}</h3>
          <p className="m-0 mt-1 text-[14px] leading-[1.45] font-medium md:font-normal md:-mt-[8.66px] md:text-[18px] md:leading-[29.13px]">
            {plan.short ? (
              <>
                <span className="md:hidden">{plan.short}</span>
                <span className="hidden md:inline">{plan.text}</span>
              </>
            ) : (
              plan.text
            )}
          </p>
        </div>
      </div>

      {/* The cards above show one plan at a time; the other plans stay in the page code (hidden) so
          search engines read all four. */}
      {PLANS.map((p, i) =>
        i === active ? null : (
          <div key={p.chip} hidden>
            <h3>{p.feature}</h3>
            <p>{p.text}</p>
          </div>
        ),
      )}

      {/* ---------- App card (Figma 162:1094: 339.2 x 478.6 at x 994): the #download target ---------- */}
      <section
        id={GET_APP_ID}
        aria-labelledby="get-the-app-heading"
        className={`${INTER} relative flex w-full scroll-mt-24 flex-col items-center gap-3 rounded-[14px] bg-[#111111] p-5 md:gap-0 md:w-[339.19px] md:rounded-[14.57px] md:px-[31.9px] md:pt-[23.37px] md:pb-0 md:absolute md:left-[994px] md:top-[89px] md:h-[478.61px]`}
      >
        <h2 id="get-the-app-heading" className={`${ANTON} m-0 text-[24px] leading-[1.08] text-center md:text-[31.21px] md:leading-[47px]`}>
          GET THE NAZR APP
        </h2>
        {/* Mobile: 160 x 172 white tile with the code fitted inside (Figma 426:14245). */}
        <div className="relative flex items-center justify-center w-[160px] h-[172px] overflow-hidden rounded-[6px] bg-white md:block md:mt-[6.6px] md:w-[199.77px] md:h-[199.77px] md:rounded-[6.24px]">
          <Image
            src="/images/app-new/qr-code.png"
            alt="QR code to download the NAZR app"
            width={203}
            height={189}
            className="w-[140px] h-[152px] object-contain md:object-fill md:absolute md:left-[-1.95px] md:top-[10px] md:w-[203px] md:h-[188.5px] md:max-w-none"
          />
        </div>
        <p className="m-0 text-[12px] leading-[1.45] text-white/72 md:mt-[17.12px] md:text-[13.53px] md:leading-[16px] md:text-[#BDBDBD]">Scan to download</p>
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={APP_STORE_LABEL}
          className="flex items-center justify-center w-full h-12 rounded-full bg-[#E6007E] text-[15px] font-semibold transition-colors hover:bg-[#cc0070] md:mt-[17.3px] md:h-[49.94px] md:text-[18.73px]"
        >
          App Store
        </a>
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={PLAY_STORE_LABEL}
          className="flex items-center justify-center w-full h-12 rounded-full bg-white text-[15px] font-semibold text-[#111111] transition-colors hover:bg-[#EDEDED] md:mt-[16.65px] md:h-[49.94px] md:text-[18.73px]"
        >
          Google Play
        </a>
      </section>
    </section>
  );
}
