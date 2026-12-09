import Image from "next/image";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";
import { ON_ME, STORE_ALL_PRODUCTS } from "./products";

// Figma WebReDesign "Frame 1171277615" (node 260:1113): the pink strip above the footer, 1440 x 176.
// The Figma frame starts at x -24, so its x values are shifted by -24 here.

export function ShopFinalCta() {
  return (
    <section className="relative w-full overflow-hidden bg-[#E6007E] text-white px-5 pt-12 pb-12 md:p-0 md:h-[176px]">
      <span aria-hidden="true" className="hidden md:block absolute left-[1039.46px] top-[-98px] w-[409.66px] h-[380px] rounded-[50%] bg-[#FF4FB0]/35" />
      <div
        aria-hidden="true"
        className="hidden md:block absolute left-[1186.58px] top-[-12.57px] w-[112.77px] h-[201.54px] [transform:rotate(-16.77deg)_skewX(2.53deg)]"
      >
        <Image src={ON_ME.image} alt="" fill sizes="113px" className="object-fill" />
      </div>

      <h2 className={`${ANTON} m-0 uppercase text-[44px] leading-[48px] md:absolute md:left-[72px] md:top-[22px] md:text-[60px] md:leading-[64px] md:whitespace-nowrap`}>
        Make safety part
        <br />
        of your everyday.
      </h2>

      <span aria-hidden="true" className="hidden md:block absolute left-[558px] top-[15px] w-px h-[120px] bg-white/45" />

      <p className={`${INTER} m-0 mt-5 text-[17px] leading-[25px] md:mt-0 md:absolute md:left-[608px] md:top-[27px] md:text-[18px] md:leading-[26px] md:whitespace-nowrap`}>
        Explore the NAZR collection and <br className="hidden md:block" />
        find the right safety tool for you.
      </p>

      <a
        href={STORE_ALL_PRODUCTS}
        className="relative block mt-6 w-[250px] h-[50px] rounded-[7px] bg-[#111111] hover:bg-black text-white transition-colors md:mt-0 md:absolute md:left-[608px] md:top-[91px]"
      >
        <span className={`${ANTON} absolute left-[11px] top-[10px] w-[134px] text-center text-[19px] leading-[29px] whitespace-nowrap`}>
          Shop All Products
        </span>
        <SmallArrow className="absolute left-[157.1px] top-[19.1px] w-[13.8px] h-[11.8px]" />
      </a>
    </section>
  );
}
