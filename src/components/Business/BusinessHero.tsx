import Image from "@/components/ui/ZoomImage";
import Link from "next/link";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";
import { BusinessTrustStrip } from "@/components/Business/BusinessTrustStrip";

const HERO_IMAGE = "/images/Business/Hero Media (1).png";
const HERO_ALT =
  "Women holding NAZR boxes after a NAZR self-defence workshop";

const SECTORS = [
  "Colleges & Universities",
  "Corporates",
  "Hotels & Hospitality",
  "Bars, Clubs & Venues",
  "Events & Festivals",
  "Gyms & Communities",
] as const;

const MOBILE_HIGHLIGHTS = [
  "DPIIT Recognised Startup",
  "Made in India",
  "Data hosted in India",
  "Live on App Store & Google Play",
] as const;

export function BusinessHero() {
  return (
    <section
      aria-labelledby="business-hero-heading"
      className="relative w-full bg-[#111111] text-white overflow-hidden flex flex-col"
    >
      <div className="w-full px-[16px] pt-10 pb-[48px] md:px-[120px] md:pt-[30px] md:pb-[100px] md:flex md:items-center">
        <div className="flex flex-col gap-[20px] max-w-[361px] mx-auto md:max-w-none md:w-[1200px] md:mx-auto md:flex-row md:items-center md:gap-[64px]">
        {/* ---------- Left Column: Copy, CTAs & Sector Tags (Figma 986:45785 desktop / 986:44956 mobile) ---------- */}
        <div className="order-2 md:order-1 flex flex-col items-center md:items-start gap-[20px] md:gap-0 md:flex-1 md:min-w-0">
          {/* Eyebrow and headline share the page's only H1 (SEO spec); the wrapper keeps the old spacing. */}
          <h1
            id="business-hero-heading"
            className="m-0 flex flex-col items-center md:items-start gap-[20px] md:gap-0"
          >
            <span
              className={`translate-y-[4px] md:translate-y-[8px] ${INTER} m-0 md:mb-6 flex items-center gap-[12px] text-[14px] font-medium md:font-semibold leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] md:text-[#EC008C]`}
            >
              <span aria-hidden="true" className="block w-7 h-[2px] bg-[#E6007E] md:bg-[#EC008C]" />
              <span>
                <span className="hidden md:inline">NAZR </span>FOR ORGANISATIONS
              </span>
            </span>{" "}
            <span
              className={`${ANTON} block m-0 uppercase text-white font-normal text-center md:text-left text-[48px] leading-[1.05] tracking-[0] md:text-[80px] md:leading-[1.14]`}
            >
              ONE SAFETY PARTNER <br className="hidden md:block" />
              FOR EVERYONE YOU <br className="hidden md:block" />
              LOOK AFTER.
            </span>
          </h1>

          {/* Mobile Copy */}
          <p
            className={`${INTER} md:hidden m-0 font-normal text-center text-[16px] leading-[22px] md:leading-[1.55] tracking-[0] text-[#FFFFFFB8]`}
          >
            Safety tools, your own app, a live partner dashboard and on-ground
            workshops. One plan, built around your people and budget.
          </p>

          {/* Desktop Copy */}
          <p
            className={`${INTER} hidden md:block m-0 mt-6 font-normal text-[16px] leading-[22px] tracking-[0] text-[#BDBDBD]`}
          >
            From everyday safety tools and drink seals to your own safety app, a live
            partner dashboard and on-ground workshops, NAZR builds a safety plan that
            fits your
            <br />
            space, your people and your budget.
          </p>

          <p
            className={`${INTER} hidden md:block m-0 mt-6 font-normal text-[16px] leading-[1.6] md:leading-[22px] tracking-[0] text-white`}
          >
            Start with one, or bring in the whole ecosystem.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className={`${INTER} w-full md:w-auto md:mt-6 flex flex-col md:flex-row md:flex-wrap items-stretch md:items-center gap-[12px] md:gap-4`}>
            <Link
              href="#book-a-demo"
              className="inline-flex items-center justify-center gap-[10px] md:gap-[13px] w-full h-[54px] py-[16px] px-[20px] rounded-[4px] bg-[#E6007E] md:bg-[#EC008C] hover:bg-[#cc0070] text-[18px] font-semibold leading-[1.2] md:w-auto md:h-[50px] md:pl-[28px] md:pr-[24px] md:text-[15px] text-white transition-colors whitespace-nowrap"
            >
              <span>Book a Demo</span>
              <SmallArrow strokeWidth={2} className="w-[13px] h-[11px]" />
            </Link>

            <Link
              href="/help"
              className="inline-flex items-center justify-center gap-[10px] md:gap-[13px] w-full h-[57px] py-[16px] px-[20px] rounded-[4px] border-[1.5px] border-white hover:bg-white/10 text-[18px] font-semibold leading-[1.2] md:w-auto md:h-[53px] md:pl-[28px] md:pr-[24px] md:text-[15px] text-white transition-colors whitespace-nowrap"
            >
              <span className="md:hidden">Explore Solutions</span>
              <span className="hidden md:inline">Get in Touch</span>
              <SmallArrow strokeWidth={2} className="w-[13px] h-[11px]" />
            </Link>
          </div>

          {/* Mobile 2x2 Down Cards */}
          <ul
            role="list"
            aria-label="Key highlights"
            className={`${INTER} md:hidden list-none m-0 p-0 w-full grid grid-cols-2 gap-[8px]`}
          >
            {MOBILE_HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className="h-[58px] p-[12px] rounded-[12px] bg-[#FFFFFF0F] flex items-center gap-[8px] opacity-100"
              >
                <span
                  aria-hidden="true"
                  className="w-[8px] h-[8px] rounded-full bg-[#E6007E] shrink-0"
                />
                <span className="font-normal text-[12px] leading-[1.4] tracking-[0] text-[#FFFFFFB8]">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          {/* Desktop Target Organisation Pills */}
          <ul
            role="list"
            aria-label="Organisations we partner with"
            className={`${INTER} hidden md:flex list-none m-0 p-0 mt-6 flex-wrap gap-2 w-full`}
          >
            {SECTORS.map((sector) => (
              <li
                key={sector}
                className="inline-flex items-center justify-center h-[36px] px-[14px] py-[8px] rounded-[999px] border border-[#BDBDBD] opacity-100 font-normal text-[12px] leading-[1.5] tracking-[0] text-[#BDBDBD] whitespace-nowrap"
              >
                {sector}
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- Right Column: Hero Photo Card (Figma 986:45800 desktop / 986:44983 mobile) ---------- */}
        <div className="group order-1 md:order-2 relative w-full h-[360px] pb-[12px] pl-[12px] pt-0 pr-0 rounded-[12px] md:mx-0 md:w-[473px] md:h-[653px] md:max-w-none shrink-0 md:rounded-[24px] md:p-[24px] opacity-100 overflow-hidden flex flex-col justify-end">
          <Image
            src={HERO_IMAGE}
            alt={HERO_ALT}
            fill
            priority
            sizes="(max-width: 767px) 361px, 473px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />

          {/* Bottom Pilot Badge Overlay */}
          <div className="relative z-10 w-full md:w-[425px] md:h-[42px] flex items-center opacity-100">
            <div className="inline-flex items-center h-[30px] py-[8px] px-[12px] md:w-[306px] md:h-[42px] md:pt-[12px] md:pr-[18px] md:pb-[12px] md:pl-[16px] gap-[8px] rounded-[999px] bg-[#E6007E] md:bg-[#EC008C] opacity-100">
              <Image
                src="/images/Business/Shield.svg"
                alt=""
                width={16}
                height={16}
                className="hidden md:block w-[16px] h-[16px] shrink-0"
              />
              <span
                className={`${INTER} font-semibold text-[12px] md:text-[15px] leading-[1.2] tracking-[0] text-white whitespace-nowrap`}
              >
                Now offering pilots for institutions
              </span>
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* Desktop Trust Strip, Figma 986:45823 (merged into the single Hero section; mobile uses the 2x2 highlight cards above) */}
      <div className="hidden md:block w-full">
        <BusinessTrustStrip />
      </div>
    </section>
  );
}
