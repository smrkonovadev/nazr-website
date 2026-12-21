import type { ReactNode } from "react";
import { SosPhoneMockup } from "@/components/ui/HelpWithoutHoldUp";
import { ANTON, INTER } from "@/components/home/shared";
import { APP_STORE_LABEL, APP_STORE_URL, PLAY_STORE_LABEL, PLAY_STORE_URL } from "./links";

// Figma WebReDesign "Desktop - 3" (node 32:121), hero: copy (32:123), phone + toasts (75:254, 85:457)
// and the helplines strip (32:183). The Figma hero runs from y 0 to 872 including its 78px nav; our
// Header is 100px, so desktop positions here are the Figma y values minus 100.
// Mobile follows "AppPage - Mobile" (426:13695): phone and badges (426:13710) first, then the copy
// (426:13863) and the 2 x 2 helpline cards (426:13883).

const ICON = {
  fill: "none",
  stroke: "white",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0 md:w-6 md:h-6" aria-hidden="true">
      <path {...ICON} d="M12 3V15M17 10L12 15L7 10M5 21H19" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0 md:w-6 md:h-6" aria-hidden="true">
      <path {...ICON} d="M5 3L19 12L5 21V3Z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 md:w-6 md:h-6" aria-hidden="true">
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
    <svg viewBox="0 0 24 24" className="w-4 h-4 md:w-6 md:h-6" aria-hidden="true">
      <circle {...ICON} cx="9" cy="8" r="3" />
      <path
        {...ICON}
        d="M3 20C3 16.7 5.7 14 9 14C12.3 14 15 16.7 15 20M16 11C17.66 11 19 9.66 19 8C19 6.34 17.66 5 16 5M21 20C21 17.4 19.4 15.2 17 14.4"
      />
    </svg>
  );
}

function Toast({ icon, title, text, className, delay }: { icon: ReactNode; title: string; text: string; className: string; delay: number }) {
  // Pops in once when the page loads (after the phone), one toast after the other.
  return (
    <div
      style={{ animationDelay: `${delay}ms` }}
      className={`${INTER} absolute z-10 flex items-center gap-2 rounded-[12px] bg-white py-[7px] pl-[7px] pr-3 shadow-[0_12px_16px_rgba(0,0,0,0.35)] animate-toast-pop motion-reduce:animate-none md:gap-3 md:rounded-[16px] md:py-[14px] md:pl-[14px] md:pr-5 ${className}`}
    >
      <span className="flex shrink-0 items-center justify-center w-7 h-7 rounded-full bg-[#E6007E] md:w-10 md:h-10">{icon}</span>
      <span className="flex flex-col gap-[1px] whitespace-nowrap md:gap-0">
        <span className="text-[12px] leading-[15px] font-semibold text-[#111111] md:text-[15px] md:leading-[20px] md:font-bold">{title}</span>
        <span className="text-[10px] leading-[13px] text-[#111111]/72 md:text-[13px] md:leading-[18px] md:text-[#252525]">{text}</span>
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
      className="relative w-full bg-[#111111] text-white flex flex-col gap-4 px-4 pt-4 pb-8 md:block md:p-0 md:h-[772px]"
    >
      {/* ---------- Copy (Figma 32:123: x 106, y 189.5, 664 wide, 28px gaps) ---------- */}
      {/* Desktop: the eyebrow sits 7px above the heading box; the 108px line-height adds 9px above the 90px caps,
          so the visible gap is 16px. The block starts 21px lower so the heading and everything under it stay put. */}
      <div className="max-md:order-2 flex flex-col gap-4 pb-2 md:pb-0 md:gap-[28px] md:absolute md:left-[78px] md:top-[92.5px] md:w-[664px]">
        {/* One h1 holds the eyebrow and the headline; it repeats the column's flex and gaps so both
            keep their place. */}
        <h1 id="app-hero-heading" className="m-0 flex flex-col gap-4 md:gap-[28px]">
          <span
            className={`md:translate-y-[0.6px] ${INTER} m-0 md:-mb-[21px] flex items-center gap-[10px] text-[12px] font-medium leading-[1.45] tracking-[1.44px] uppercase md:text-[14px] md:font-semibold md:leading-[20px] md:tracking-[1.68px] text-white md:gap-3 md:text-[#BDBDBD]`}
          >
            <span aria-hidden="true" className="block w-6 h-[3px] bg-[#E6007E] md:w-8 md:h-1 md:bg-[#EC008C]" />
            THE FREE NAZR APP
          </span>{" "}
          <span className={`${ANTON} m-0 uppercase text-[48px] leading-[52px] md:text-[90px] md:leading-[108px] md:whitespace-nowrap`}>
            Safety, just a <br className="hidden md:block" />
            <span className="text-[#E6007E]">Tap</span> away.
          </span>
        </h1>

        <p className={`${INTER} m-0 text-[16px] leading-[1.45] text-white/72 md:text-[18px] md:leading-[28px] md:text-[#F5F5F5]`}>
          <span className="md:hidden">SOS, Trusted Circle and Shield Mode in one free app.</span>
          <span className="hidden md:inline">
            Part of NAZR, India&apos;s first human safety ecosystem. SOS, your Trusted <br />
            Circle and Shield Mode in one app. It runs in the background, so you <br />
            can keep moving.
          </span>
        </p>

        <div className={`${INTER} flex gap-2 md:flex-wrap md:gap-4`}>
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={APP_STORE_LABEL}
            className="flex flex-1 min-w-0 items-center gap-2 h-14 rounded-[4px] bg-[#E6007E] px-[14px] text-white transition-colors hover:bg-[#cc0070] md:flex-none md:gap-3 md:h-[60px] md:pl-[22px] md:pr-7"
          >
            <DownloadIcon />
            <span className="flex flex-col whitespace-nowrap">
              <span className="text-[12px] leading-[14px] font-medium opacity-90">Download on the</span>
              <span className="text-[15px] leading-[20px] font-semibold md:text-[20px] md:leading-[24px] md:font-bold">App Store</span>
            </span>
          </a>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={PLAY_STORE_LABEL}
            className="flex flex-1 min-w-0 items-center gap-2 h-14 rounded-[4px] border-2 border-white px-[14px] text-white transition-colors hover:bg-white/10 md:flex-none md:gap-3 md:h-[60px] md:pl-[22px] md:pr-7"
          >
            <PlayIcon />
            <span className="flex flex-col whitespace-nowrap">
              <span className="text-[12px] leading-[14px] font-medium opacity-90">Get it on</span>
              <span className="text-[15px] leading-[20px] font-semibold md:text-[20px] md:leading-[24px] md:font-bold">Google Play</span>
            </span>
          </a>
        </div>

        <p className={`${INTER} m-0 text-[12px] leading-[1.45] text-white/72 md:text-[14px] md:leading-[20px] md:text-[#BDBDBD]`}>
          <span className="md:hidden">Free on iOS and Android. Your circle doesn&apos;t need the app.</span>
          <span className="hidden md:inline">Free on iOS and Android. Your Trusted Circle doesn&apos;t need the app.</span>
        </p>
      </div>

      {/* Desktop alignment: the copy and the phone share a vertical centre, the phone sits midway between
          the header and the helplines strip, and the right toast ends on the strip's right edge (x 1306). */}
      {/* ---------- Phone + toasts. Desktop: Figma phone 297 x 608 centred at (1059.5, 328); the
          lottie phone sits off-centre in its 372 x 625 canvas, so the wrapper is offset. Mobile:
          Figma phone 208 x 426 centred at (181, 233) of the 361 x 470 visual, so 0.7 of desktop. ---------- */}
      <div className="max-md:order-1 relative h-[470px] md:static md:h-auto">
        <div
          role="img"
          aria-label="NAZR app home screen with the SOS button, Shield Mode and quick-dial helplines"
          className="absolute left-[calc(50%-17.8px)] top-[253.6px] -translate-x-1/2 -translate-y-1/2 scale-[0.812] md:left-[983.4px] md:top-[367.2px] md:scale-[1.16]"
        >
          <SosPhoneMockup effectiveCard={null} isInView priority preloaded={false} containerClass="w-[372px] h-[625px]" />
        </div>
        <Toast
          icon={<PinIcon />}
          title="Live location shared"
          text="Updating every few seconds"
          delay={900}
          className="left-0 top-[110px] md:left-[661px] md:top-[147px]"
        />
        <Toast
          icon={<PeopleIcon />}
          title="Trusted Circle alerted"
          text="Sent on WhatsApp, SMS backup"
          delay={1300}
          className="right-0 top-[372px] md:right-[162px] md:top-[540px]"
        />
      </div>

      {/* ---------- Helplines strip (Figma 32:183: x 106, y 776.5, 1200 x 64) ---------- */}
      <div className="max-md:order-3 grid grid-cols-2 gap-2 md:flex md:items-center md:gap-10 md:rounded-t-[16px] md:bg-[#252525] md:px-10 md:absolute md:left-[78px] md:top-[676.5px] md:w-[1200px] md:h-[64px]">
        <h2 className={`${ANTON} col-span-2 m-0 max-md:uppercase text-[24px] leading-[1.08] md:text-[28px] md:leading-[32px] md:whitespace-nowrap`}>
          Verified helplines, built in
        </h2>
        <ul role="list" className="contents list-none m-0 p-0">
          {HELPLINES.map((h) => (
            <li
              key={h.number}
              className="flex flex-col gap-[2px] rounded-[12px] bg-white/6 px-[14px] py-3 md:flex-row md:items-baseline md:gap-[10px] md:flex-1 md:rounded-none md:bg-transparent md:p-0"
            >
              <a href={`tel:${h.number}`} className={`${ANTON} text-[28px] leading-[1.08] md:leading-[32px] hover:text-[#EC008C] transition-colors`}>
                {h.number}
              </a>
              <span className={`${INTER} text-[12px] leading-[1.45] text-white/72 md:text-[14px] md:leading-[20px] md:text-[#BDBDBD]`}>{h.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
