import Link from "next/link";
import { ANTON, INTER, SmallArrow } from "./shared";

// Figma WebReDesign "NAZR_Final_CTA_01_Statement" (node 245:2084), 1440 x 350.
// The Figma frame starts 13px left of the page, so its x values are shifted by -13 here.
// Mobile follows "Final CTA" (node 168:897); its headline vector is empty, so it keeps the desktop words.

// The Figma 16 x 12 arrow (2px round stroke).
function CtaArrow({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 18.14 14" fill="none" className={className} aria-hidden="true">
      <path d="M1 7H17.14M11.09 13L17.14 7L11.09 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HomeFinalCta() {
  return (
    <section className="relative w-full bg-[#E6007E] text-[#111111] flex flex-col gap-4 px-4 py-12 md:block md:p-0 md:h-[350px]">
      <p className={`translate-y-[2.2px] md:translate-y-[3.4px] ${INTER} m-0 text-[16px] font-bold tracking-normal leading-none md:absolute md:left-[67.8px] md:top-[68px]`}>
        NAZR / EVERYDAY SAFETY
      </p>
      <h2
        className={`${ANTON} m-0 uppercase text-[48px] leading-[52.8px] md:absolute md:left-[68px] md:top-[101px] md:text-[80px] md:leading-[80px] md:whitespace-nowrap`}
      >
        Carry with
        <br />
        confidence.
      </h2>

      <span aria-hidden="true" className="hidden md:block absolute left-[784.1px] top-[70px] w-px h-[210px] bg-[rgba(17,17,17,0.3)]" />

      <p
        className={`${INTER} m-0 text-[17px] leading-[23.8px] text-[#111111] md:absolute md:left-[844.7px] md:top-[92px] md:text-[22px] md:leading-[32px] md:whitespace-nowrap`}
      >
        For your commute, your nights out,
        <br className="hidden md:block" /> and every move in between.
      </p>

      <div className="pt-2 flex flex-col gap-3 md:pt-0 md:block">
        <Link
          href="/shop"
          aria-label="Shop women's safety products"
          className={`${INTER} relative flex w-full items-center justify-center gap-2 h-[52px] px-5 rounded-[4px] bg-[#111111] hover:bg-black text-white text-[16px] leading-[19px] font-bold transition-colors md:justify-start md:gap-[16px] md:h-[58px] md:text-[17px] md:leading-[21px] md:absolute md:left-[844.7px] md:top-[187px] md:w-[232px] md:p-0 md:pl-[22.2px]`}
        >
          Shop products
          <SmallArrow strokeWidth={1.8} className="btn-arrow md:hidden w-[12px] h-[10px]" />
          <CtaArrow className="btn-arrow hidden md:block w-[18.14px] h-[14px] md:absolute md:left-[191.7px] md:top-[22px]" />
        </Link>
        <Link
          href="/nazrapp"
          aria-label="Get the NAZR safety app"
          className={`${INTER} relative flex w-full items-center justify-center gap-2 h-[52px] px-5 rounded-[4px] border-[1.3px] md:border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white text-[16px] leading-[19px] font-bold transition-colors md:justify-start md:gap-[16px] md:h-[58px] md:text-[17px] md:leading-[21px] md:absolute md:left-[1092.9px] md:top-[187px] md:w-[207px] md:p-0 md:pl-[21.2px]`}
        >
          Get the app
          <SmallArrow strokeWidth={1.8} className="btn-arrow md:hidden w-[12px] h-[10px]" />
          <CtaArrow className="btn-arrow hidden md:block w-[18.14px] h-[14px] md:absolute md:left-[165.5px] md:top-[22px]" />
        </Link>
      </div>
    </section>
  );
}
