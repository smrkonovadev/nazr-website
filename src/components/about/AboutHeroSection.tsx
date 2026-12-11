import Image from "next/image";
import Link from "next/link";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";

const ABOUT_HERO_IMAGE = "/images/About/114 1.png";
// Mobile follows Figma "AboutPage - Mobile" (526:7625): no frame round the photo, 14px copy and a
// full-width square-cornered button.
const ABOUT_HERO_ALT =
  "Women conversing warmly at a NAZR community event";

export function AboutHeroSection() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="w-full bg-[#111111] text-white overflow-hidden px-4 pt-2 pb-12 md:px-[120px] "
    >
      <div className="flex flex-col gap-6 md:w-[1200px] md:h-[640px] md:mx-auto md:flex-row md:items-center md:gap-[64px] opacity-100">
        {/* ---------- Left Image Container ---------- */}
        <div className="w-full md:w-[560px] md:h-[640px] shrink-0 rounded-[12px] md:rounded-[24px] md:p-[20px] md:bg-[#252525] flex items-center justify-center gap-[10px] opacity-100 overflow-hidden">
          <div className="relative w-full h-[380px] md:w-[512px] md:h-[640px] shrink-0 rounded-[12px] md:rounded-[70px] overflow-hidden opacity-100">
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
        <div className="flex flex-col items-start justify-center gap-4 md:gap-[24px] w-full md:w-[576px] md:min-h-[569px] opacity-100">
          <p
            className={`${INTER} m-0 flex items-center gap-3 font-medium text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] md:font-semibold md:text-[#EC008C]`}
          >
            <span aria-hidden="true" className="block w-7 h-[2px] bg-[#E6007E] md:bg-[#EC008C]" />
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
            className={`${INTER} m-0 font-normal text-[14px] md:text-[18px] leading-[1.6] tracking-[0] text-white md:text-[#E5E5E5]`}
          >
            NAZR is a personal safety brand built around a simple belief: everyone
            deserves to feel more prepared, aware and confident in their everyday
            lives.
          </p>

          <p
            className={`${INTER} m-0 font-normal text-[14px] md:text-[16px] leading-[1.6] tracking-[0] text-white/[0.72] md:text-[#BDBDBD]`}
          >
            We bring together practical safety products and technology to make
            personal safety more accessible.
          </p>

          <Link
            href="/shop"
            className={`${INTER} mt-2 flex w-full h-[54px] items-center justify-center py-[16px] px-[24px] gap-[10px] rounded-[4px] bg-[#E6007E] hover:bg-[#cc0070] text-white font-semibold text-[18px] leading-[1.2] tracking-[0] transition-colors opacity-100 whitespace-nowrap md:mt-0 md:inline-flex md:w-[233px] md:h-[50px] md:pl-[28px] md:rounded-[999px] md:bg-[#EC008C] md:text-[15px]`}
          >
            <span>Explore Our Products</span>
            <SmallArrow strokeWidth={2} className="w-[14px] h-[12px] shrink-0 md:w-[13px] md:h-[11px]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
