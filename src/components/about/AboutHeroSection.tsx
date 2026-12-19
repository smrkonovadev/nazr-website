import Image from "next/image";
import Link from "next/link";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";

const ABOUT_HERO_IMAGE = "/images/About/about-hero-community.png";
const ABOUT_HERO_ALT =
  "Women gathered around a table at a NAZR community event";

export function AboutHeroSection() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="w-full bg-[#111111] text-white overflow-hidden px-[16px] py-10 md:px-[120px] md:py-10"
    >
      <div className="flex flex-col gap-[24px] md:w-[1200px] md:mx-auto md:flex-row md:items-center md:gap-10 lg:gap-14 opacity-100">
        {/* ---------- Right Image (above the copy on mobile) ---------- */}
        <div className="relative order-1 md:order-2 w-full max-w-[361px] h-[400px] mx-auto rounded-[12px] md:mx-0 md:w-[560px] md:h-[600px] md:max-w-none shrink-0 md:rounded-[24px] overflow-hidden">
          <Image
            src={ABOUT_HERO_IMAGE}
            alt={ABOUT_HERO_ALT}
            fill
            priority
            sizes="(max-width: 767px) 361px, 560px"
            className="object-cover"
          />
        </div>

        {/* ---------- Left Contents Container ---------- */}
        <div className="order-2 md:order-1 flex flex-col items-start justify-center gap-[16px] w-full max-w-[361px] mx-auto md:mx-0 md:max-w-none md:flex-1 md:min-w-0 opacity-100">
          <p
            className={`translate-y-0 md:translate-y-[7.4px] ${INTER} m-0 flex items-center gap-[16px] text-[16px] font-bold leading-none tracking-normal uppercase text-[#EC008C]`}
          >
            <span aria-hidden="true" className="block w-7 h-[2px] shrink-0 bg-[#EC008C]" />
            ABOUT NAZR
          </p>

          <h1
            id="about-hero-heading"
            className={`${ANTON} m-0 font-normal text-[48px] leading-[1.05] tracking-[0] uppercase md:text-[80px] md:leading-[90px]`}
          >
            <span className="block text-white">SAFETY SHOULD</span>
            <span className="block text-white">NEVER BE AN</span>
            <span className="block text-[#E6007E] md:text-[#EC008C]">AFTERTHOUGHT.</span>
          </h1>

          <p
            className={`${INTER} m-0 font-normal text-[14px] md:text-[18px] leading-[1.6] tracking-[0] text-[#E5E5E5]`}
          >
            NAZR is a personal safety brand built around a simple belief: everyone
            deserves to feel more prepared, aware and confident in their everyday
            lives.
          </p>

          <p
            className={`${INTER} m-0 font-normal text-[14px] md:text-[16px] leading-[1.6] tracking-[0] text-[#BDBDBD]`}
          >
            We bring together practical safety products and technology to make
            personal safety more accessible.
          </p>

          <Link
            href="/shop"
            className={`${INTER} inline-flex items-center justify-center w-full max-w-[361px] h-[54px] py-[16px] px-[24px] rounded-[4px] bg-[#E6007E] text-[18px] md:w-[233px] md:max-w-none md:h-[50px] md:pt-[16px] md:pr-[24px] md:pb-[16px] md:pl-[28px] gap-[10px] md:bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold md:text-[15px] leading-[1.2] tracking-[0] transition-colors opacity-100 whitespace-nowrap`}
          >
            <span>Explore Our Products</span>
            <SmallArrow strokeWidth={2} className="btn-arrow w-[13px] h-[11px] shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
