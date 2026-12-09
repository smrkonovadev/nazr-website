import Image from "next/image";
import Link from "next/link";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";

const HERO_IMAGE = "/images/Business/Hero Media (1).png";
const HERO_ALT =
  "Three women holding pink NAZR safety kits in a gym studio with NAZR branding behind them, featuring a badge that says Now offering pilots for institutions";

const SECTORS = [
  "Colleges & Universities",
  "Corporates",
  "Hotels & Hospitality",
  "Bars, Clubs & Venues",
  "Events & Festivals",
  "Gyms & Communities",
] as const;

export function BusinessHero() {
  return (
    <section
      aria-labelledby="business-hero-heading"
      className="relative w-full bg-[#111111] text-white overflow-hidden px-4 pt-8 pb-12 md:h-[723px] md:px-[120px] md:py-[35px] md:flex md:items-center"
    >
      <div className="flex flex-col gap-10 md:w-[1200px] md:h-[653px] md:mx-auto md:flex-row md:items-center md:gap-[64px]">
        {/* ---------- Left Column: Copy, CTAs & Sector Tags ---------- */}
        <div className="order-2 md:order-1 flex flex-col items-start md:flex-1 md:min-w-0">
          <p
            className={`${INTER} m-0 mb-[18px] flex items-center gap-3 text-[12px] leading-[1.2] font-semibold tracking-[0.14em] uppercase text-[#EC008C]`}
          >
            <span aria-hidden="true" className="block w-7 h-[2px] bg-[#EC008C]" />
            NAZR FOR ORGANISATIONS
          </p>

          <h1
            id="business-hero-heading"
            className={`${ANTON} m-0 uppercase text-white font-normal text-[44px] leading-[1.14] tracking-[0] md:text-[80px] md:leading-[1.14]`}
          >
            ONE SAFETY PARTNER
            <br />
            FOR EVERYONE YOU
            <br />
            LOOK AFTER.
          </h1>

          <p
            className={`${INTER} m-0 mt-5 max-w-[540px] font-normal text-[15px] leading-[1.6] tracking-[0] text-[#BDBDBD] md:text-[18px]`}
          >
            From everyday safety tools and drink seals to your own safety app, a live
            partner dashboard and on-ground workshops, NAZR builds a safety plan that
            fits your space, your people and your budget.
          </p>

          <p
            className={`${INTER} m-0 mt-3.5 font-normal text-[15px] leading-[1.6] tracking-[0] text-[#E5E5E5] md:text-[16px]`}
          >
            Start with one, or bring in the whole ecosystem.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className={`${INTER} mt-6 flex flex-wrap items-center gap-3.5 md:gap-4`}>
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

          {/* Target Organisation Pills */}
          <ul
            role="list"
            aria-label="Organisations we partner with"
            className={`${INTER} list-none m-0 p-0 mt-6 flex flex-wrap gap-2.5 w-full`}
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
        <div className="order-1 md:order-2 relative w-full max-w-[358px] mx-auto md:mx-0 md:w-[473px] md:h-[620px] md:max-w-none shrink-0 aspect-[473/620] rounded-[24px] p-[24px] opacity-100 overflow-hidden">
          <Image
            src={HERO_IMAGE}
            alt={HERO_ALT}
            fill
            priority
            sizes="(max-width: 767px) 358px, 473px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
