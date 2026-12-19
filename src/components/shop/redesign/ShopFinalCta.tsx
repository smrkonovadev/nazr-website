import Image from "next/image";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";
import { ON_ME } from "./products";

// Figma WebReDesign "Frame 1171277615" (node 260:1113): the pink strip above the footer, 1440 x 176.
// The Figma frame starts at x -24, so its x values are shifted by -24 here. Mobile follows the pink
// banner of "ShopPage - mobile" (423:11191), 352px tall.

// The SEO spec asks for alt="Pink NAZR On Me safety spray", but ON_ME.image is the silver On Me, so
// the colour is corrected here. Only one of the two copies below is displayed at a time.
const ON_ME_ALT = "Silver NAZR On Me safety spray";

export function ShopFinalCta() {
  return (
    <section className="relative w-full overflow-hidden bg-[#E6007E] text-white flex flex-col items-start gap-4 px-4 pt-10 pb-11 md:block md:p-0 md:h-[176px]">
      <span aria-hidden="true" className="md:hidden absolute left-[236px] top-[162px] w-[240px] h-[240px] rounded-full bg-[#FF4FB0]/35" />
      <div className="md:hidden absolute left-[271.07px] top-[163.48px] w-[92px] h-[176px] rotate-[14deg]">
        <Image src={ON_ME.image} alt={ON_ME_ALT} fill sizes="92px" className="object-contain" />
      </div>

      <span aria-hidden="true" className="hidden md:block absolute left-[1039.46px] top-[-98px] w-[409.66px] h-[380px] rounded-[50%] bg-[#FF4FB0]/35" />
      <div
        className="hidden md:block absolute left-[1186.58px] top-[-12.57px] w-[112.77px] h-[201.54px] [transform:rotate(-16.77deg)_skewX(2.53deg)]"
      >
        <Image src={ON_ME.image} alt={ON_ME_ALT} fill sizes="113px" className="object-fill" />
      </div>

      <h2 className={`${ANTON} m-0 w-[236px] uppercase text-[40px] leading-none md:w-auto md:absolute md:left-[72px] md:top-[22px] md:text-[60px] md:leading-[64px] md:whitespace-nowrap`}>
        Make safety part{" "}
        <br className="hidden md:block" />
        of your everyday.
      </h2>

      <span aria-hidden="true" className="hidden md:block absolute left-[558px] top-[15px] w-px h-[120px] bg-white/45" />

      <p className={`${INTER} m-0 w-[226px] text-[15px] leading-[1.45] md:w-auto md:absolute md:left-[608px] md:top-[27px] md:text-[18px] md:leading-[26px] md:whitespace-nowrap`}>
        Explore the NAZR collection and <br className="hidden md:block" />
        find the right safety tool for you.
      </p>

      <a
        href="#products"
        aria-label="Shop all NAZR safety products"
        className="relative flex items-center gap-[10px] h-[50px] px-5 rounded-[4px] bg-[#111111] hover:bg-black text-white transition-colors md:block md:px-0 md:w-[250px] md:absolute md:left-[608px] md:top-[91px]"
      >
        <span className={`${ANTON} text-[16px] leading-[24px] whitespace-nowrap md:absolute md:left-[11px] md:top-[10px] md:w-[134px] md:text-center md:text-[19px] md:leading-[29px]`}>
          Shop All Products
        </span>
        <SmallArrow className="btn-arrow w-[13px] h-[11px] md:absolute md:left-[157.1px] md:top-[19.1px] md:w-[13.8px] md:h-[11.8px]" />
      </a>
    </section>
  );
}
