import Link from "next/link";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";

export function AboutCtaSection() {
  return (
    <section
      aria-labelledby="about-cta-heading"
      className="w-full border-t border-[#FFFFFF1F] md:border-t-0 text-white opacity-100 py-12 px-[16px] flex flex-col items-center justify-center text-center gap-6 md:px-[120px] md:py-20 md:gap-8"
      style={{
        background:
          "linear-gradient(180deg, rgba(17, 17, 17, 0.2) 0%, rgba(17, 17, 17, 0.95) 100%), #252525",
      }}
    >
      <div className="flex flex-col items-center gap-[16px]">
        <p
          className={`translate-y-0 md:translate-y-[7.4px] ${INTER} m-0 flex items-center justify-center gap-[16px] text-[16px] font-bold leading-none tracking-normal uppercase text-[#EC008C]`}
        >
          <span aria-hidden="true" className="block w-7 h-[2px] shrink-0 bg-[#EC008C]" />
          GET TO KNOW NAZR
        </p>

        <h2
          id="about-cta-heading"
          className={`${ANTON} m-0 max-w-full font-normal text-[40px] leading-[1.05] tracking-[0] text-center uppercase text-white md:max-w-[1120px] md:text-[80px] md:leading-[90px]`}
        >
          BE PART OF A MORE SAFETY-
          <br className="hidden md:block"/>
          CONSCIOUS WORLD.
        </h2>
      </div>

      <p
        className={`${INTER} m-0 max-w-[361px] md:max-w-[540px] font-normal text-[14px] md:text-[18px] leading-[1.6] tracking-[0] text-center text-[#FFFFFFB8] md:text-[#BDBDBD]`}
      >
        Discover NAZR&apos;s products, explore the app and learn more about what we
        are building.
      </p>

      <div className="w-full max-w-[361px] flex flex-col md:flex-row md:flex-wrap items-center justify-center md:max-w-full md:w-auto md:min-h-[50px] gap-[12px] md:gap-[16px] opacity-100">
        <Link
          href="/shop"
          className={`${INTER} inline-flex items-center justify-center w-full h-[54px] py-[16px] px-[24px] rounded-[4px] bg-[#E6007E] text-[18px] md:w-[233px] md:h-[50px] md:pt-[16px] md:pr-[24px] md:pb-[16px] md:pl-[28px] gap-[10px] md:bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold md:text-[15px] leading-[1.2] tracking-[0] transition-colors whitespace-nowrap`}
        >
          <span>Explore Our Products</span>
          <SmallArrow strokeWidth={2} className="btn-arrow w-[12px] h-[10px] shrink-0" />
        </Link>

        <Link
          href="/nazrapp"
          className={`${INTER} inline-flex items-center justify-center w-full h-[56px] py-[16px] px-[24px] rounded-[4px] border border-white bg-transparent hover:bg-white/10 text-[18px] md:w-auto md:h-[50px] md:pt-[16px] md:pr-[24px] md:pb-[16px] md:pl-[28px] gap-[10px] md:border-0 md:bg-[#EC008C] md:hover:bg-[#cc0070] text-white font-semibold md:text-[15px] leading-[1.2] tracking-[0] transition-colors whitespace-nowrap`}
        >
          <span>
            Discover the <span className="md:hidden">NAZR </span>App
          </span>
          <SmallArrow strokeWidth={2} className="btn-arrow w-[12px] h-[10px] shrink-0" />
        </Link>
      </div>
    </section>
  );
}
