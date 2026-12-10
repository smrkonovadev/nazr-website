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
      className="w-full bg-[#111111] text-white overflow-hidden px-4 pt-2 pb-12 md:px-[120px] "
    >
      <div className="flex flex-col gap-10 md:w-[1200px] md:h-[640px] md:mx-auto md:flex-row md:items-center md:gap-[64px] opacity-100">
        {/* ---------- Left Image Container ---------- */}
        <div className="w-full max-w-[358px] mx-auto md:mx-0 md:w-[560px] md:h-[640px] md:max-w-none shrink-0 rounded-[24px] p-4 md:p-[20px] bg-[#252525] flex items-center justify-center gap-[10px] opacity-100 overflow-hidden">
          <div className="relative w-full aspect-[512/640] md:w-[512px] md:h-[640px] shrink-0 rounded-[48px] md:rounded-[70px] overflow-hidden opacity-100">
            <Image
              src={ABOUT_HERO_IMAGE}
              alt={ABOUT_HERO_ALT}
              fill
              priority
              sizes="(max-width: 767px) 326px, 512px"
              className="object-cover"
            />
          </div>
        </div>

        {/* ---------- Right Contents Container ---------- */}
        <div className="flex flex-col items-start justify-center gap-[24px] w-full md:w-[576px] md:min-h-[569px] opacity-100">
          <p
            className={`${INTER} m-0 flex items-center gap-3 font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
          >
            <span aria-hidden="true" className="block w-7 h-[2px] bg-[#EC008C]" />
            ABOUT NAZR
          </p>

          <h1
            id="about-hero-heading"
            className={`${ANTON} m-0 font-normal text-[48px] leading-[1.08] tracking-[0] uppercase md:text-[80px] md:leading-[90px]`}
          >
            <span className="block text-white">SAFETY SHOULD</span>
            <span className="block text-white">NEVER BE AN</span>
            <span className="block text-[#EC008C]">AFTERTHOUGHT.</span>
          </h1>

          <p
            className={`${INTER} m-0 font-normal text-[16px] md:text-[18px] leading-[1.6] tracking-[0] text-[#E5E5E5]`}
          >
            NAZR is a personal safety brand built around a simple belief: everyone
            deserves to feel more prepared, aware and confident in their everyday
            lives.
          </p>

          <p
            className={`${INTER} m-0 font-normal text-[15px] md:text-[16px] leading-[1.6] tracking-[0] text-[#BDBDBD]`}
          >
            We bring together practical safety products and technology to make
            personal safety more accessible.
          </p>

          <Link
            href="/shop"
            className={`${INTER} inline-flex items-center justify-center md:w-[233px] h-[50px] pt-[16px] pr-[24px] pb-[16px] pl-[28px] gap-[10px] rounded-[999px] bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold text-[15px] leading-[1.2] tracking-[0] transition-colors opacity-100 whitespace-nowrap`}
          >
            <span>Explore Our Products</span>
            <SmallArrow strokeWidth={2} className="w-[13px] h-[11px] shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
