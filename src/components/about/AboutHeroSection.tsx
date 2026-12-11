import Image from "next/image";
import Link from "next/link";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";

const ABOUT_HERO_IMAGE = "/images/About/114 1.png";
const ABOUT_HERO_ALT =
  "Women conversing warmly at a NAZR community event";

export function AboutHeroSection() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="w-full bg-[#111111] text-white overflow-hidden pt-[16px] pr-[16px] pb-[48px] pl-[16px] md:px-[120px] md:pt-2 md:pb-12"
    >
      <div className="flex flex-col gap-[24px] md:w-[1200px] md:h-[640px] md:mx-auto md:flex-row md:items-center md:gap-[64px] opacity-100">
        {/* ---------- Left Image Container ---------- */}
        <div className="w-full max-w-[361px] h-[380px] mx-auto rounded-[12px] p-0 bg-transparent md:mx-0 md:w-[560px] md:h-[640px] md:max-w-none shrink-0 md:rounded-[24px] md:p-[20px] md:bg-[#252525] flex items-center justify-center gap-[10px] opacity-100 overflow-hidden">
          <div className="relative w-full h-[380px] md:w-[512px] md:h-[640px] shrink-0 rounded-[12px] md:rounded-[70px] overflow-hidden opacity-100">
            <Image
              src={ABOUT_HERO_IMAGE}
              alt={ABOUT_HERO_ALT}
              fill
              priority
              sizes="(max-width: 767px) 361px, 512px"
              className="object-cover"
            />
          </div>
        </div>

        {/* ---------- Right Contents Container ---------- */}
        <div className="flex flex-col items-start justify-center gap-[16px] w-full max-w-[361px] mx-auto md:mx-0 md:max-w-none md:gap-[24px] md:w-[576px] md:min-h-[569px] opacity-100">
          <p
            className={`${INTER} m-0 flex items-center gap-3 font-medium md:font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
          >
            <span aria-hidden="true" className="block w-7 h-[2px] bg-[#EC008C]" />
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
            className={`${INTER} inline-flex items-center justify-center w-full max-w-[361px] h-[54px] py-[16px] px-[24px] rounded-[4px] bg-[#E6007E] text-[18px] md:w-[233px] md:max-w-none md:h-[50px] md:pt-[16px] md:pr-[24px] md:pb-[16px] md:pl-[28px] gap-[10px] md:rounded-[999px] md:bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold md:text-[15px] leading-[1.2] tracking-[0] transition-colors opacity-100 whitespace-nowrap`}
          >
            <span>Explore Our Products</span>
            <SmallArrow strokeWidth={2} className="w-[13px] h-[11px] shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
