"use client";

import { useState } from "react";
import Image from "next/image";
import { ANTON, INTER } from "@/components/home/shared";
import { APP_STORE_URL, PLAY_STORE_URL } from "./links";

// Figma WebReDesign "What's the plan tonight?" (nodes 162:1080 to 162:1105 on frame 32:121):
// 1440 x 649.2 from Figma y 4656.5, so desktop positions are the Figma y values minus 4656.5.
// Figma only fills in "Cab ride home"; the other chips use copy from the app's existing features.

const PLANS = [
  {
    chip: "Cab ride home",
    feature: "SHIELD MODE",
    text: "Set your destination and check in along the way. Miss a check-in and your Trusted Circle is alerted.",
  },
  {
    chip: "Night out",
    feature: "ONE-TAP SOS",
    text: "Tap SOS, press volume 3 times or use the widget. Your Trusted Circle gets your live location in seconds.",
  },
  {
    chip: "Solo trip",
    feature: "TRUSTED CIRCLE",
    text: "Up to five people get your alerts on WhatsApp, with SMS as backup. They can even trigger SOS for you, remotely.",
  },
  {
    chip: "Walking home",
    feature: "QUICK DIAL",
    text: "Police, the women helpline and ambulance are built in, one tap away when you need help fast.",
  },
];

export function AppPlanTonight() {
  const [active, setActive] = useState(0);
  const plan = PLANS[active];

  return (
    <section
      aria-labelledby="plan-tonight-heading"
      className="relative w-full bg-[#252525] text-white flex flex-col gap-6 px-4 pt-12 pb-14 md:block md:p-0 md:h-[649.25px]"
    >
      <h2
        id="plan-tonight-heading"
        className={`${ANTON} m-0 text-[52px] leading-[60px] md:absolute md:left-[114px] md:top-[92px] md:text-[80px] md:leading-[93.64px] md:whitespace-nowrap`}
      >
        WHAT&apos;S THE PLAN
        <br />
        <span className="text-[#E6007E]">TONIGHT?</span>
      </h2>

      <div role="group" aria-label="Pick a plan" className={`${INTER} flex flex-wrap gap-[15px] md:absolute md:left-[114.45px] md:top-[303.81px]`}>
        {PLANS.map((p, i) => {
          const isActive = i === active;
          return (
            <button
              key={p.chip}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(i)}
              className={`h-[43.7px] rounded-[22.89px] border-[2.08px] px-[18.73px] text-[16.65px] font-semibold whitespace-nowrap transition-colors ${
                isActive ? "border-[#E6007E] bg-[#E6007E]" : "border-[#8A8A8A] hover:border-white"
              }`}
            >
              {p.chip}
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className={`${INTER} rounded-[12.49px] bg-[#111111] p-5 md:absolute md:left-[114.45px] md:top-[376.65px] md:w-[657.57px] md:h-[191.45px] md:px-[27.05px] md:pt-[27.05px] md:pb-0`}
      >
        <p className="m-0 text-[13.53px] leading-[16px] font-semibold tracking-[1.08px] text-[#BDBDBD]">NAZR HAS YOU COVERED WITH</p>
        <p className={`${ANTON} m-0 mt-1 text-[36px] leading-[50px] text-[#E6007E] md:mt-[4.81px] md:text-[45.78px] md:leading-[69px]`}>{plan.feature}</p>
        <p className="m-0 mt-1 text-[16px] leading-[26px] font-medium md:-mt-[8.66px] md:text-[17.69px] md:leading-[29.13px]">{plan.text}</p>
      </div>

      {/* ---------- App card (Figma 162:1094: 339.2 x 478.6 at x 994) ---------- */}
      <div
        id="get-the-app"
        className={`${INTER} relative mx-auto mt-4 flex w-full max-w-[339.19px] scroll-mt-24 flex-col items-center rounded-[14.57px] bg-[#111111] px-[31.9px] pt-[23.37px] pb-8 md:mt-0 md:absolute md:left-[994px] md:top-[89px] md:h-[478.61px] md:pb-0`}
      >
        <h3 className={`${ANTON} m-0 text-[31.21px] leading-[47px] text-center`}>GET THE NAZR APP</h3>
        <div className="relative mt-[6.6px] w-[199.77px] h-[199.77px] overflow-hidden rounded-[6.24px] bg-white">
          <Image
            src="/images/app-new/qr-code.png"
            alt="QR code to download the NAZR app"
            width={203}
            height={189}
            className="absolute left-[-1.95px] top-[10px] w-[203px] h-[188.5px] max-w-none"
          />
        </div>
        <p className="m-0 mt-[17.12px] text-[13.53px] leading-[16px] text-[#BDBDBD]">Scan to download</p>
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-[17.3px] flex items-center justify-center w-full h-[49.94px] rounded-[24.97px] bg-[#E6007E] text-[18.73px] font-semibold transition-colors hover:bg-[#cc0070]"
        >
          App Store
        </a>
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-[16.65px] flex items-center justify-center w-full h-[49.94px] rounded-[24.97px] bg-white text-[18.73px] font-semibold text-[#111111] transition-colors hover:bg-[#EDEDED]"
        >
          Google Play
        </a>
      </div>
    </section>
  );
}
