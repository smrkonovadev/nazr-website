import Link from "next/link";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";

// Mobile (Figma 526:7861): flat #111 with a hairline on top and full-width square buttons.
export function AboutCtaSection() {
  return (
    <section
      aria-labelledby="about-cta-heading"
      className="w-full text-white opacity-100 px-4 py-14 flex flex-col items-center justify-center text-center gap-6 bg-[#111111] border-t border-white/[0.12] md:border-t-0 md:[background:linear-gradient(180deg,rgba(17,17,17,0.2)_0%,rgba(17,17,17,0.95)_100%),#252525] md:w-[1440px] md:min-h-[519px] md:pt-[48px] md:pr-[120px] md:pb-[140px] md:pl-[120px] md:gap-[28px]"
    >
      <p
        className={`${INTER} m-0 flex items-center justify-center gap-3 font-medium text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] md:font-semibold md:text-[#EC008C]`}
      >
        <span aria-hidden="true" className="block w-7 h-[2px] bg-[#E6007E] md:bg-[#EC008C]" />
        GET TO KNOW NAZR
      </p>

      <h2
        id="about-cta-heading"
        className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] tracking-[0] text-center uppercase text-white md:text-[80px] md:leading-[90px]`}
      >
        BE PART OF A MORE SAFETY-
        <br className="hidden md:block" />
        CONSCIOUS WORLD.
      </h2>

      <p
        className={`${INTER} m-0 max-w-[540px] font-normal text-[14px] md:text-[18px] leading-[1.6] tracking-[0] text-center text-white/[0.72] md:text-[#BDBDBD]`}
      >
        Discover NAZR&apos;s products, explore the app and learn more about what we
        are building.
      </p>

      <div className="flex flex-col w-full gap-3 md:flex-row md:flex-wrap md:items-center md:justify-center md:w-[452px] md:min-h-[50px] md:gap-[16px] opacity-100">
        <Link
          href="/shop"
          className={`${INTER} flex w-full h-[54px] items-center justify-center py-[16px] px-[24px] gap-[10px] rounded-[4px] bg-[#E6007E] hover:bg-[#cc0070] text-white font-semibold text-[18px] leading-[1.2] tracking-[0] transition-colors whitespace-nowrap md:inline-flex md:w-[233px] md:h-[50px] md:pl-[28px] md:rounded-[999px] md:bg-[#EC008C] md:text-[15px]`}
        >
          <span>Explore Our Products</span>
          <SmallArrow strokeWidth={2} className="w-[14px] h-[12px] md:w-[12px] md:h-[10px] shrink-0" />
        </Link>

        <Link
          href="/nazrapp"
          className={`${INTER} flex w-full h-[54px] items-center justify-center py-[16px] px-[24px] gap-[10px] rounded-[4px] border border-white hover:bg-white/10 text-white font-semibold text-[18px] leading-[1.2] tracking-[0] transition-colors whitespace-nowrap md:inline-flex md:w-auto md:h-[50px] md:pl-[28px] md:rounded-[999px] md:border-0 md:bg-[#EC008C] md:hover:bg-[#cc0070] md:text-[15px]`}
        >
          {/* Figma's mobile button says "the NAZR App". */}
          <span className="md:hidden">Discover the NAZR App</span>
          <span className="max-md:hidden">Discover the App</span>
          <SmallArrow strokeWidth={2} className="w-[14px] h-[12px] md:w-[12px] md:h-[10px] shrink-0" />
        </Link>
      </div>
    </section>
  );
}
