import Image from "next/image";
import Link from "next/link";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";
import { MOBILE_ASSETS, MobileButton, MobileEyebrow } from "./BusinessMobile";

const HERO_IMAGE = "/images/Business/Hero Media (1).png";
const HERO_ALT =
  "Three women holding pink NAZR safety kits in a gym studio with NAZR branding behind them, featuring a badge that says Now offering pilots for institutions";
const HERO_IMAGE_MOBILE = `${MOBILE_ASSETS}/hero.png`;
const HERO_ALT_MOBILE = "Women holding pink NAZR safety kits in a gym studio with NAZR branding behind them";

const SECTORS = [
  "Colleges & Universities",
  "Corporates",
  "Hotels & Hospitality",
  "Bars, Clubs & Venues",
  "Events & Festivals",
  "Gyms & Communities",
] as const;

// Mobile "Trust Badges 2x2" (Figma 426:15836). On desktop these live in BusinessTrustStrip.
const MOBILE_TRUST_BADGES = [
  ["DPIIT Recognised Startup", "Made in India"],
  ["Data hosted in India", "Live on App Store & Google Play"],
] as const;

export function BusinessHero() {
  return (
    <section
      aria-labelledby="business-hero-heading"
      className="relative w-full bg-[#111111] text-white overflow-hidden px-4 pt-9 pb-12 md:h-[723px] md:px-[120px] md:py-[35px] md:flex md:items-center"
    >
      <div className="flex flex-col gap-5 md:w-[1200px] md:h-[653px] md:mx-auto md:flex-row md:items-center md:gap-[64px]">
        {/* ---------- Mobile Hero Photo (Figma 426:15823, 361 x 360) ---------- */}
        <div className="order-1 md:hidden relative w-full h-[360px] rounded-[12px] overflow-hidden flex flex-col items-start justify-end pl-3 pb-3">
          <Image
            src={HERO_IMAGE_MOBILE}
            alt={HERO_ALT_MOBILE}
            fill
            priority
            sizes="(max-width: 767px) 358px, 1px"
            className="object-cover"
          />
          <span
            className={`${INTER} relative rounded-[999px] bg-[#E6007E] px-3 py-2 font-semibold text-[12px] leading-[1.2] text-white whitespace-nowrap`}
          >
            Now offering pilots for institutions
          </span>
        </div>

        {/* ---------- Left Column: Copy, CTAs & Sector Tags ---------- */}
        <div className="order-2 md:order-1 flex flex-col items-start gap-5 md:gap-0 md:flex-1 md:min-w-0">
          <p
            className={`${INTER} max-md:hidden m-0 mb-[18px] flex items-center gap-3 text-[12px] leading-[1.2] font-semibold tracking-[0.14em] uppercase text-[#EC008C]`}
          >
            <span aria-hidden="true" className="block w-7 h-[2px] bg-[#EC008C]" />
            NAZR FOR ORGANISATIONS
          </p>
          <div className="md:hidden">
            <MobileEyebrow>For Organisations</MobileEyebrow>
          </div>

          <h1
            id="business-hero-heading"
            className={`${ANTON} m-0 uppercase text-white font-normal text-[48px] leading-[1.05] tracking-[0] md:text-[80px] md:leading-[1.14]`}
          >
            ONE SAFETY PARTNER{" "}
            <br className="max-md:hidden" />
            FOR EVERYONE YOU{" "}
            <br className="max-md:hidden" />
            LOOK AFTER.
          </h1>

          <p className={`${INTER} md:hidden m-0 text-[14px] leading-[1.55] text-white/72`}>
            Safety tools, your own app, a live partner dashboard and on-ground workshops. One plan,
            built around your people and budget.
          </p>

          <p
            className={`${INTER} max-md:hidden m-0 mt-5 max-w-[540px] font-normal text-[15px] leading-[1.6] tracking-[0] text-[#BDBDBD] md:text-[18px]`}
          >
            From everyday safety tools and drink seals to your own safety app, a live
            partner dashboard and on-ground workshops, NAZR builds a safety plan that
            fits your space, your people and your budget.
          </p>

          <p
            className={`${INTER} max-md:hidden m-0 mt-3.5 font-normal text-[15px] leading-[1.6] tracking-[0] text-[#E5E5E5] md:text-[16px]`}
          >
            Start with one, or bring in the whole ecosystem.
          </p>

          {/* Mobile CTAs (Figma 426:15831) */}
          <div className="md:hidden w-full flex flex-col gap-3">
            <MobileButton href="/support">Book a Demo</MobileButton>
            <MobileButton href="#what-we-offer" variant="outline">
              Explore Solutions
            </MobileButton>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className={`${INTER} max-md:hidden mt-6 flex flex-wrap items-center gap-3.5 md:gap-4`}>
            <Link
              href="/support"
              className="inline-flex items-center justify-center gap-3 h-[50px] md:h-[54px] rounded-full bg-[#E6007E] hover:bg-[#cc0070] px-7 text-[15px] md:text-[16px] font-bold text-white transition-colors whitespace-nowrap"
            >
              Book a Demo
              <SmallArrow strokeWidth={2} className="w-[13px] h-[11px]" />
            </Link>

            <Link
              href="/support"
              className="inline-flex items-center justify-center gap-3 h-[50px] md:h-[54px] rounded-full border border-white/75 hover:bg-white/10 px-7 text-[15px] md:text-[16px] font-bold text-white transition-colors whitespace-nowrap"
            >
              Get in Touch
              <SmallArrow strokeWidth={2} className="w-[13px] h-[11px]" />
            </Link>
          </div>

          {/* Mobile Trust Badges 2x2 */}
          <ul role="list" className={`${INTER} md:hidden list-none m-0 p-0 w-full flex flex-col gap-2`}>
            {MOBILE_TRUST_BADGES.map((row) => (
              <li key={row[0]} className="flex gap-2">
                {row.map((label) => (
                  <span
                    key={label}
                    className="flex-1 min-w-0 flex items-center gap-2 rounded-[12px] bg-white/6 p-3 text-[12px] leading-[1.4] text-white/72"
                  >
                    <span aria-hidden="true" className="block w-2 h-2 shrink-0 rounded-full bg-[#E6007E]" />
                    <span className="flex-1 min-w-0">{label}</span>
                  </span>
                ))}
              </li>
            ))}
          </ul>

          {/* Target Organisation Pills */}
          <ul
            role="list"
            aria-label="Organisations we partner with"
            className={`${INTER} max-md:hidden list-none m-0 p-0 mt-6 flex flex-wrap gap-2.5 w-full`}
          >
            {SECTORS.map((sector) => (
              <li
                key={sector}
                className="inline-flex items-center justify-center h-[36px] px-[14px] py-[8px] rounded-[999px] border border-white/25 opacity-100 font-normal text-[12px] leading-[1.5] tracking-[0] text-[#BDBDBD] whitespace-nowrap"
              >
                {sector}
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- Right Column: Hero Photo Card ---------- */}
        <div className="max-md:hidden order-1 md:order-2 relative w-full max-w-[358px] mx-auto md:mx-0 md:w-[473px] md:h-[620px] md:max-w-none shrink-0 aspect-[473/620] rounded-[24px] p-[24px] opacity-100 overflow-hidden">
          <Image
            src={HERO_IMAGE}
            alt={HERO_ALT}
            fill
            priority
            sizes="(max-width: 767px) 1px, 473px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
