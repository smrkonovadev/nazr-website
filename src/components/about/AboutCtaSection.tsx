import Link from "next/link";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";

export function AboutCtaSection() {
  return (
    <section
      aria-labelledby="about-cta-heading"
      className="w-full text-white opacity-100 px-4 pt-12 pb-20 flex flex-col items-center justify-center text-center gap-6 md:w-[1440px] md:min-h-[519px] md:pt-[48px] md:pr-[120px] md:pb-[140px] md:pl-[120px] md:gap-[28px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(17, 17, 17, 0.2) 0%, rgba(17, 17, 17, 0.95) 100%), #252525",
      }}
    >
      <p
        className={`${INTER} m-0 flex items-center justify-center gap-3 font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
      >
        <span aria-hidden="true" className="block w-7 h-[2px] bg-[#EC008C]" />
        GET TO KNOW NAZR
      </p>

      <h2
        id="about-cta-heading"
        className={`${ANTON} m-0 font-normal text-[44px] leading-[1.06] tracking-[0] text-center uppercase text-white md:text-[80px] md:leading-[90px]`}
      >
        BE PART OF A MORE SAFETY-
        <br />
        CONSCIOUS WORLD.
      </h2>

      <p
        className={`${INTER} m-0 max-w-[540px] font-normal text-[16px] md:text-[18px] leading-[1.6] tracking-[0] text-center text-[#BDBDBD]`}
      >
        Discover NAZR&apos;s products, explore the app and learn more about what we
        are building.
      </p>

      <div className="flex flex-wrap items-center justify-center md:w-[452px] md:min-h-[50px] gap-[16px] opacity-100">
        <Link
          href="/shop"
          className={`${INTER} inline-flex items-center justify-center md:w-[233px] h-[50px] pt-[16px] pr-[24px] pb-[16px] pl-[28px] gap-[10px] rounded-[999px] bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold text-[15px] leading-[1.2] tracking-[0] transition-colors whitespace-nowrap`}
        >
          <span>Explore Our Products</span>
          <SmallArrow strokeWidth={2} className="w-[12px] h-[10px] shrink-0" />
        </Link>

        <Link
          href="/nazrapp"
          className={`${INTER} inline-flex items-center justify-center h-[50px] pt-[16px] pr-[24px] pb-[16px] pl-[28px] gap-[10px] rounded-[999px] bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold text-[15px] leading-[1.2] tracking-[0] transition-colors whitespace-nowrap`}
        >
          <span>Discover the App</span>
          <SmallArrow strokeWidth={2} className="w-[12px] h-[10px] shrink-0" />
        </Link>
      </div>
    </section>
  );
}
