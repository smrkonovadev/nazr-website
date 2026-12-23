import Link from "next/link";
import { ANTON, INTER, SmallArrow } from "./shared";

// Figma WebReDesign "NAZR_Two_Paths_01_Editorial" (node 245:1861), 1440 x 690.
// The frame sits 5px left of the page, so desktop values are page px; card text positions are relative to each card.
// Mobile follows "Ecosystem – Two Paths" (node 168:794); its headline layer is empty, so it keeps the desktop words.

// The Figma 22 x 16 arrow (2px round stroke).
function LongArrow({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24.08 18" fill="none" className={className} aria-hidden="true">
      <path
        d="M1 9H23.0764M15.0486 17L23.0764 9L15.0486 1"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HomeTwoPaths() {
  return (
    <section
      id="for-businesses"
      className="relative w-full bg-[#111111] text-white flex flex-col gap-4 px-4 py-12 md:block md:p-0 md:h-[645px] scroll-mt-4"
    >
      <p className={`translate-y-[0px] md:translate-y-[2px] ${INTER} m-0 text-[14px] font-bold tracking-normal leading-none text-[#EC008C] md:absolute md:left-[67px] md:top-[51px]`}>
        THE NAZR ECOSYSTEM
      </p>
      <h2
        className={`${ANTON} m-0 text-[36px] leading-[1.05] text-white md:absolute md:left-[67px] md:top-[83px] md:text-[64px] md:leading-[72px]`}
      >
        SAFETY YOUR WAY
      </h2>
      <p
        className={`${INTER} m-0 text-[16px] leading-[22.4px] text-[#BDBDBD] md:absolute md:left-[69px] md:top-[170px] md:leading-[22px]`}
      >
        For everyday life. For the spaces we share.
      </p>

      {/* Hovering "For Businesses" (desktop) swaps the two cards' colours: the business card turns pink, the shop card grey. */}
      <div className="pt-2 flex flex-col gap-4 md:pt-0 group/paths">
        {/* For you: 69, 236, 650 x 419. In both cards the label, heading, text and button share a 32px left edge. */}
        <div className="relative flex flex-col gap-[16px] rounded-[14px] md:rounded-[14px/16.4px] bg-[#E6007E] transition-colors duration-300 md:group-has-[[data-biz-card]:hover]/paths:bg-[#252525] px-5 py-6 md:block md:p-0 md:absolute md:left-[69px] md:top-[219px] md:w-[650px] md:h-[419px]">
          <p className={`translate-y-[0px] md:translate-y-[-4px] ${INTER} m-0 text-[14px] leading-[20px] font-bold text-white transition-colors duration-300 md:group-has-[[data-biz-card]:hover]/paths:text-[#EC008C] md:absolute md:left-[32px] md:top-[31px]`}>
            01 / SHOP
          </p>
          <h3
            className={`${ANTON} m-0 text-[36px] leading-[36px] text-white md:absolute md:left-[32px] md:top-[63px] md:text-[96px] md:leading-[96px] md:whitespace-nowrap`}
          >
            FOR YOU
          </h3>
          <p
            className={`${INTER} m-0 text-[16px] leading-[22px] text-white transition-colors duration-300 md:group-has-[[data-biz-card]:hover]/paths:text-[#BDBDBD] md:absolute md:left-[32px] md:top-[172px] md:leading-[22px] md:whitespace-nowrap`}
          >
            Safety tools you&apos;ll actually want to carry,
            <br className="hidden md:block" /> plus an SOS app for the moments in between.
          </p>
          <Link
            href="/shop"
            aria-label="Shop safety products"
            className={`${INTER} relative self-start inline-flex items-center gap-2 h-[52px] px-5 rounded-[4px] bg-[#111111] hover:bg-black md:group-has-[[data-biz-card]:hover]/paths:bg-[#E6007E] text-white text-[16px] leading-[19px] font-medium transition-colors md:gap-3 md:h-[54px] md:absolute md:left-[32px] md:top-[333px] md:px-6`}
          >
            Shop
            <SmallArrow strokeWidth={1.8} className="btn-arrow md:hidden w-[12px] h-[10px]" />
            <LongArrow className="btn-arrow hidden md:block shrink-0 w-[24.08px] h-[18px]" />
          </Link>
        </div>

        {/* For your organisation: 734, 236, 645 x 419 */}
        <div data-biz-card="" className="relative flex flex-col gap-[16px] rounded-[14px] md:rounded-[14px/16.4px] bg-[#252525] transition-colors duration-300 md:group-has-[[data-biz-card]:hover]/paths:bg-[#E6007E] px-5 py-6 md:block md:p-0 md:absolute md:left-[734px] md:top-[219px] md:w-[645px] md:h-[419px]">
          <p className={`translate-y-[0px] md:translate-y-[-4px] ${INTER} m-0 text-[14px] leading-[20px] font-bold text-[#EC008C] transition-colors duration-300 md:group-has-[[data-biz-card]:hover]/paths:text-white md:absolute md:left-[32px] md:top-[31px]`}>
            02 / FOR BUSINESSES
          </p>
          <h3
            className={`${ANTON} m-0 text-[36px] leading-[36px] text-white md:absolute md:left-[32px] md:top-[63px] md:text-[64px] md:leading-[73px] md:whitespace-nowrap`}
          >
            FOR YOUR
            <br />
            <span className="md:-ml-[2px]">ORGANISATION</span>
          </h3>
          <p
            className={`${INTER} m-0 text-[16px] leading-[22px] text-[#BDBDBD] transition-colors duration-300 md:group-has-[[data-biz-card]:hover]/paths:text-white md:absolute md:left-[32px] md:top-[214px] md:leading-[22px] md:whitespace-nowrap`}
          >
            Campus safety programmes, custom-branded Sip Check
            <br className="hidden md:block" /> for venues and events, and the NAZR app as an API
            <br className="hidden md:block" /> or white-label for your teams.
          </p>
          <Link
            href="/business"
            aria-label="Safety solutions for businesses and campuses"
            className={`${INTER} relative self-start inline-flex items-center gap-2 h-[52px] px-5 rounded-[4px] bg-[#E6007E] hover:bg-[#cc0070] md:hover:bg-[#111111] md:group-has-[[data-biz-card]:hover]/paths:bg-[#111111] text-white text-[16px] leading-[19px] font-medium transition-colors md:gap-3 md:h-[54px] md:absolute md:left-[32px] md:top-[333px] md:px-6`}
          >
            For Businesses
            <SmallArrow strokeWidth={1.8} className="btn-arrow md:hidden w-[12px] h-[10px]" />
            <LongArrow className="btn-arrow hidden md:block shrink-0 w-[24.08px] h-[18px]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
