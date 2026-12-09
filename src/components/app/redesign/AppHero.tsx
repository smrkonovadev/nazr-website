import type { ReactNode } from "react";
import { SosPhoneMockup } from "@/components/ui/HelpWithoutHoldUp";
import { ANTON, INTER } from "@/components/home/shared";
import { APP_STORE_URL, PLAY_STORE_URL } from "./links";

// Figma WebReDesign "Desktop - 3" (node 32:121), hero: copy (32:123), phone + toasts (75:254, 85:457)
// and the helplines strip (32:183). The Figma hero runs from y 0 to 872 including its 78px nav; our
// Header is 100px, so desktop positions here are the Figma y values minus 100.

const ICON = {
  fill: "none",
  stroke: "white",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
      <path {...ICON} d="M12 3V15M17 10L12 15L7 10M5 21H19" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
      <path {...ICON} d="M5 3L19 12L5 21V3Z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
      <path
        {...ICON}
        d="M12 21C12 21 19 14.8 19 9C19 5.13 15.87 2 12 2C8.13 2 5 5.13 5 9C5 14.8 12 21 12 21Z"
      />
      <circle {...ICON} cx="12" cy="9" r="2.5" />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
      <circle {...ICON} cx="9" cy="8" r="3" />
      <path
        {...ICON}
        d="M3 20C3 16.7 5.7 14 9 14C12.3 14 15 16.7 15 20M16 11C17.66 11 19 9.66 19 8C19 6.34 17.66 5 16 5M21 20C21 17.4 19.4 15.2 17 14.4"
      />
    </svg>
  );
}

function Toast({ icon, title, text, className }: { icon: ReactNode; title: string; text: string; className: string }) {
  return (
    <div
      className={`${INTER} absolute z-10 flex items-center gap-3 rounded-[16px] bg-white py-[14px] pl-[14px] pr-5 shadow-[0_12px_16px_rgba(0,0,0,0.35)] ${className}`}
    >
      <span className="flex shrink-0 items-center justify-center w-10 h-10 rounded-full bg-[#E6007E]">{icon}</span>
      <span className="flex flex-col whitespace-nowrap">
        <span className="text-[15px] leading-[20px] font-bold text-[#111111]">{title}</span>
        <span className="text-[13px] leading-[18px] text-[#252525]">{text}</span>
      </span>
    </div>
  );
}

const HELPLINES = [
  { number: "112", label: "All emergencies" },
  { number: "181", label: "Women helpline" },
  { number: "100", label: "Police" },
  { number: "108", label: "Ambulance" },
];

export function AppHero() {
  return (
    <section
      aria-labelledby="app-hero-heading"
      className="relative w-full bg-[#111111] text-white px-4 pt-8 pb-10 md:p-0 md:h-[772px]"
    >
      {/* ---------- Copy (Figma 32:123: x 106, y 189.5, 664 wide, 28px gaps) ---------- */}
      <div className="flex flex-col gap-6 md:gap-[28px] md:absolute md:left-[106px] md:top-[89.5px] md:w-[664px]">
        <p className={`${INTER} m-0 flex items-center gap-3 text-[13px] leading-[20px] md:text-[14px] font-semibold tracking-[1.68px] text-[#BDBDBD]`}>
          <span aria-hidden="true" className="block w-8 h-1 bg-[#EC008C]" />
          THE FREE NAZR APP
        </p>

        <h1
          id="app-hero-heading"
          className={`${ANTON} m-0 uppercase text-[52px] leading-[1.08] md:text-[90px] md:leading-[108px] md:whitespace-nowrap`}
        >
          Safety, just a
          <br />
          <span className="text-[#E6007E]">Tap</span> away.
        </h1>

        <p className={`${INTER} m-0 text-[16px] leading-[25px] text-[#F5F5F5] md:text-[18px] md:leading-[28px]`}>
          Part of NAZR, India&apos;s first human safety ecosystem. SOS, your Trusted <br className="hidden md:block" />
          Circle and Shield Mode in one app. It runs in the background, so you <br className="hidden md:block" />
          can keep moving.
        </p>

        <div className={`${INTER} flex flex-wrap gap-3 md:gap-4`}>
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 h-[60px] rounded-full bg-[#E6007E] pl-[22px] pr-7 text-white transition-colors hover:bg-[#cc0070]"
          >
            <DownloadIcon />
            <span className="flex flex-col whitespace-nowrap">
              <span className="text-[12px] leading-[14px] font-medium opacity-90">Download on the</span>
              <span className="text-[20px] leading-[24px] font-bold">App Store</span>
            </span>
          </a>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 h-[60px] rounded-full border-2 border-white pl-[22px] pr-7 text-white transition-colors hover:bg-white/10"
          >
            <PlayIcon />
            <span className="flex flex-col whitespace-nowrap">
              <span className="text-[12px] leading-[14px] font-medium opacity-90">Get it on</span>
              <span className="text-[20px] leading-[24px] font-bold">Google Play</span>
            </span>
          </a>
        </div>

        <p className={`${INTER} m-0 text-[14px] leading-[20px] text-[#BDBDBD]`}>
          Free on iOS and Android. Your Trusted Circle doesn&apos;t need the app.
        </p>
      </div>

      {/* ---------- Phone + toasts. Desktop: Figma phone 297 x 608 centred at (1059.5, 328); the
          lottie phone sits off-centre in its 372 x 625 canvas, so the wrapper is offset. ---------- */}
      <div className="relative mt-8 h-[470px] md:static md:mt-0 md:h-auto">
        <div className="absolute left-[calc(50%-18px)] top-[calc(50%+20.5px)] -translate-x-1/2 -translate-y-1/2 scale-[0.8] md:left-[1033.4px] md:top-[357.7px] md:scale-[1.16]">
          <SosPhoneMockup effectiveCard={null} isInView preloaded={false} containerClass="w-[372px] h-[625px]" />
        </div>
        <Toast
          icon={<PinIcon />}
          title="Live location shared"
          text="Updating every few seconds"
          className="left-0 top-[48px] scale-[0.85] origin-top-left md:scale-100 md:left-[711px] md:top-[137.5px]"
        />
        <Toast
          icon={<PeopleIcon />}
          title="Trusted Circle alerted"
          text="Sent on WhatsApp, SMS backup"
          className="right-0 bottom-[40px] scale-[0.85] origin-bottom-right md:scale-100 md:right-auto md:bottom-auto md:left-[1120px] md:top-[530.5px]"
        />
      </div>

      {/* ---------- Helplines strip (Figma 32:183: x 106, y 776.5, 1200 x 64) ---------- */}
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-3 rounded-[16px] bg-[#252525] p-5 md:mt-0 md:flex md:items-center md:gap-10 md:rounded-b-none md:px-10 md:py-0 md:absolute md:left-[106px] md:top-[676.5px] md:w-[1200px] md:h-[64px]">
        <h2 className={`${ANTON} col-span-2 m-0 text-[24px] leading-[30px] md:text-[28px] md:leading-[32px] md:whitespace-nowrap`}>
          Verified helplines, built in
        </h2>
        <ul role="list" className="contents list-none m-0 p-0">
          {HELPLINES.map((h) => (
            <li key={h.number} className="flex items-baseline gap-[10px] md:flex-1">
              <a href={`tel:${h.number}`} className={`${ANTON} text-[24px] leading-[32px] md:text-[28px] hover:text-[#EC008C] transition-colors`}>
                {h.number}
              </a>
              <span className={`${INTER} text-[13px] leading-[20px] md:text-[14px] text-[#BDBDBD]`}>{h.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
