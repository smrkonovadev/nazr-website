import type { CSSProperties } from "react";
import { ANTON, INTER } from "@/components/home/shared";
import { REVIEW_SUMMARY, STORE_ALL_PRODUCTS } from "./products";

// Figma WebReDesign "Women who stare back reviews" (node 260:1003), 599px tall. The Figma frame is
// 1467px wide starting at x -19, so its centred content sits on x 714.5; the review rows are wider
// than the page and run off both edges. Mobile (423:11072) keeps the two rows, smaller, starting off the
// left edge.

type Review = { quote: string; name: string; width: number };

const LIGHT: Review[] = [
  { quote: "Finally, a safety product I actually carry.", name: "Priyanshi M.", width: 390 },
  { quote: "Love that it doesn’t look like a safety product.", name: "Kavya K.", width: 500 },
  { quote: "Got one for my sister too!", name: "Shanaya S.", width: 370 },
  { quote: "Small, smart, essential.", name: "Rhea P.", width: 300 },
];

const DARK: Review[] = [
  { quote: "I felt prepared without feeling afraid.", name: "Aarohi D.", width: 360 },
  { quote: "Discreet, clear, and genuinely useful.", name: "Meera S.", width: 390 },
  { quote: "It lives in every going-out bag.", name: "Naina R.", width: 330 },
  { quote: "The kind of gift that says I’ve got you.", name: "Tara V.", width: 410 },
];

function ReviewRow({ reviews, dark, offset }: { reviews: Review[]; dark?: boolean; offset: string }) {
  return (
    <ul className={`list-none m-0 p-0 flex shrink-0 w-max gap-[8.473px] md:ml-0 md:justify-center md:gap-[16px] md:w-full ${offset}`}>
      {reviews.map((review) => (
        <li
          key={review.name}
          style={{ "--pw": `${review.width}px` } as CSSProperties}
          className={`flex items-center shrink-0 gap-[10.168px] h-[40.672px] px-[16.947px] rounded-full md:justify-between md:h-[62px] md:w-(--pw) md:px-[24px] md:gap-0 ${
            dark ? "bg-[#090909] text-[#FFF8F2]" : "bg-[#FFF8F2] text-[#090909]"
          }`}
        >
          <q className="whitespace-nowrap text-[11.863px] leading-[15px] md:flex-1 md:min-w-0 md:overflow-hidden md:text-ellipsis md:text-[16px] md:leading-[19px]">
            {review.quote}
          </q>
          <span className="shrink-0 text-[9.321px] leading-[12px] text-[#F69BC3] whitespace-nowrap md:text-[12px] md:leading-[15px]">{review.name}</span>
        </li>
      ))}
    </ul>
  );
}

export function ShopReviews() {
  return (
    <section className="relative w-full overflow-hidden bg-[#E6007E] py-12 md:p-0 md:h-[599px]">
      <div className={`${INTER} font-medium flex flex-col items-center gap-6 md:absolute md:left-[-19px] md:top-0 md:w-[1467px] md:gap-[40px] md:pt-[60px]`}>
        <div className="flex flex-col items-center gap-2 text-center md:w-[650px] md:gap-[8px]">
          <p className="m-0 text-[18px] leading-[22px] tracking-[1.44px] text-[#FFF8F2] md:text-[19px] md:leading-[23px] md:tracking-normal">
            <span aria-hidden="true">★★★★★</span>
            <span className="sr-only">Rated {REVIEW_SUMMARY.average} out of 5</span>
          </p>
          <p className="m-0 text-[13px] leading-[16px] tracking-[0.26px] uppercase text-[#FFF8F2] md:text-[18px] md:leading-[22px] md:tracking-normal md:whitespace-nowrap">
            {REVIEW_SUMMARY.average} / 5 from {REVIEW_SUMMARY.total} verified reviews
          </p>
          <h2 className={`${ANTON} m-0 uppercase text-[46px] leading-[0.98] md:text-[78px]`}>
            <span className="block text-[#FFF8F2] md:whitespace-nowrap">Women who</span>
            <span className="block mt-[2px] text-[#090909] md:mt-[8px] md:h-[84px] md:whitespace-nowrap">Stare back.</span>
          </h2>
        </div>

        <div className="w-full flex flex-col items-start gap-[8.473px] md:items-center md:gap-[16px]">
          <ReviewRow reviews={LIGHT} offset="ml-[-103.89px]" />
          <ReviewRow reviews={DARK} dark offset="ml-[-97.1px]" />
        </div>

        <a
          href={STORE_ALL_PRODUCTS}
          className="flex items-center justify-center w-[200px] h-[50px] rounded-full bg-[#090909] hover:bg-black text-[#FFF8F2] text-[15px] leading-[18px] transition-colors md:w-[218px] md:h-[52px] md:text-[16px] md:leading-[19px]"
        >
          Shop Nazr
        </a>
      </div>
    </section>
  );
}
