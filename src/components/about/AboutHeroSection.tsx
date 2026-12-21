import Image from "next/image";
import Link from "next/link";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";

const ABOUT_HERO_IMAGE = "/images/About/about-hero-portrait.webp";
const ABOUT_HERO_ALT =
  "Smiling woman talking with friends at a NAZR community event";

export function AboutHeroSection() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="w-full bg-[#111111] text-white overflow-hidden px-[16px] pt-[32px] pb-[48px] md:px-[120px] md:pt-[18px] md:pb-[100px]"
    >
      <div className="flex flex-col gap-[24px] md:w-[1200px] md:mx-auto md:flex-row md:items-center md:gap-[64px] opacity-100">
        {/* ---------- Left Image (above the copy on mobile) ---------- */}
        <div className="relative w-full max-w-[361px] h-[380px] mx-auto rounded-[12px] md:mx-0 md:w-[560px] md:h-[640px] md:max-w-none shrink-0 md:rounded-[24px] overflow-hidden">
          <Image
            src={ABOUT_HERO_IMAGE}
            alt={ABOUT_HERO_ALT}
            fill
            priority
            sizes="(max-width: 767px) 361px, 560px"
            className="object-cover"
          />
        </div>

        {/* ---------- Right Contents Container ---------- */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left justify-center gap-[16px] md:gap-[24px] w-full max-w-[361px] mx-auto md:mx-0 md:max-w-none md:flex-1 md:min-w-0 opacity-100">
          <p
            className={`${INTER} m-0 flex items-center gap-[12px] text-[12px] font-medium leading-[14px] tracking-[0.14em] md:font-semibold md:leading-[15px] uppercase text-[#E6007E] md:text-[#EC008C]`}
          >
            <span aria-hidden="true" className="block w-7 h-[2px] shrink-0 bg-[#E6007E] md:bg-[#EC008C]" />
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
            className={`${INTER} m-0 font-normal text-[14px] md:text-[18px] leading-[1.6] max-md:leading-[22px] tracking-[0] text-white`}
          >
            NAZR is a personal safety brand built around a simple belief: everyone
            deserves to feel more prepared, aware and confident in their everyday
            lives.
          </p>

          <p
            className={`${INTER} m-0 font-normal text-[14px] md:text-[16px] leading-[1.6] max-md:leading-[22px] tracking-[0] text-[#FFFFFFB8] md:text-[#BDBDBD]`}
          >
            We bring together practical safety products and technology to make
            personal safety more accessible.
          </p>

          <Link
            href="/shop"
            className={`${INTER} max-md:mt-[8px] inline-flex items-center justify-center w-full max-w-[361px] h-[54px] py-[16px] px-[24px] rounded-[4px] md:rounded-full bg-[#E6007E] text-[18px] md:w-[233px] md:max-w-none md:h-[50px] md:pt-[16px] md:pr-[24px] md:pb-[16px] md:pl-[28px] gap-[10px] md:bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold md:text-[15px] leading-[1.2] tracking-[0] transition-colors opacity-100 whitespace-nowrap`}
          >
            <span>Explore Our Products</span>
            <SmallArrow strokeWidth={2} className="btn-arrow btn-arrow-desktop-on max-md:!max-w-none max-md:!mx-[2px] max-md:!opacity-100 max-md:![transform:none] md:mx-[2px] w-[13px] h-[11px] shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
