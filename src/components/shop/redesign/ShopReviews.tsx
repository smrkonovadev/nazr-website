import type { CSSProperties } from "react";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";
import { REVIEW_SUMMARY } from "./products";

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

function ReviewPill({ review, dark }: { review: Review; dark?: boolean }) {
  return (
    <li
      style={{ "--pw": `${review.width}px` } as CSSProperties}
      className={`flex items-center shrink-0 gap-[10.168px] h-[40.672px] px-[16.947px] rounded-full md:justify-between md:h-[62px] md:w-(--pw) md:px-[24px] md:gap-0 ${
        dark ? "bg-[#090909] text-[#FFF8F2]" : "bg-[#FFF8F2] text-[#090909]"
      }`}
    >
      {/* The full quote is always in the markup; on screen it may be cut off with an ellipsis. The inner
          <q> keeps the quotation marks it has always shown; <cite> is reset from its default italic. */}
      <blockquote className="whitespace-nowrap text-[11.863px] leading-[15px] md:flex-1 md:min-w-0 md:overflow-hidden md:text-ellipsis md:text-[16px] md:leading-[19px]">
        <q>{review.quote}</q>
      </blockquote>
      <cite className="shrink-0 not-italic text-[9.321px] leading-[12px] text-[#F69BC3] whitespace-nowrap md:text-[12px] md:leading-[15px]">
        {review.name}
      </cite>
    </li>
  );
}

function ReviewRow({
  reviews,
  dark,
  reverse = false,
  duration = "32s",
}: {
  reviews: Review[];
  dark?: boolean;
  reverse?: boolean;
  duration?: string;
}) {
  return (
    <div className="w-full overflow-hidden flex select-none group">
      <div
        className={`flex w-max ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        } group-hover:[animation-play-state:paused] motion-reduce:[animation:none] will-change-transform`}
        style={{ animationDuration: duration }}
      >
        <ul className="list-none m-0 p-0 flex items-center shrink-0 gap-[10px] pr-[10px] md:gap-[16px] md:pr-[16px]">
          {reviews.map((review) => (
            <ReviewPill key={`t1-${review.name}`} review={review} dark={dark} />
          ))}
        </ul>
        <ul
          aria-hidden="true"
          className="list-none m-0 p-0 flex items-center shrink-0 gap-[10px] pr-[10px] md:gap-[16px] md:pr-[16px]"
        >
          {reviews.map((review) => (
            <ReviewPill key={`t2-${review.name}`} review={review} dark={dark} />
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ShopReviews() {
  return (
    <section className="relative w-full overflow-hidden bg-[#E6007E] py-12 md:pt-[60px] md:pb-[38px]">
      <div className={`${INTER} font-medium w-full flex flex-col items-center gap-6 md:gap-[40px]`}>
        <div className="flex flex-col items-center gap-2 text-center md:w-[650px] md:gap-[8px] md:-translate-x-[5.5px]">
          <p className="m-0 text-[18px] leading-[22px] tracking-[1.44px] text-[#FFF8F2] md:text-[20px] md:leading-[23px] md:tracking-[3.4px] md:-mr-[3.4px]">
            <span aria-hidden="true">★★★★★</span>
            <span className="sr-only">Rated {REVIEW_SUMMARY.average} out of 5</span>
          </p>
          <p className="m-0 text-[14px] leading-[16px] tracking-[0.02em] uppercase text-[#FFF8F2] md:leading-[22px] md:tracking-normal md:whitespace-nowrap md:relative md:top-[2px]">
            {REVIEW_SUMMARY.average} / 5 from {REVIEW_SUMMARY.total} verified reviews
          </p>
          <h2 className={`${ANTON} m-0 mt-[8px] uppercase text-[46px] leading-[0.98] md:mt-[10px] md:text-[78px]`}>
            <span className="block text-white md:text-[#FFF8F2] md:whitespace-nowrap">Women who</span>
            <span className="block mt-[2px] text-[#090909] md:mt-[8px] md:h-[84px] md:whitespace-nowrap">Stare back.</span>
          </h2>
        </div>

        <div className="w-full flex flex-col gap-[10px] md:gap-[16px]">
          <ReviewRow reviews={LIGHT} duration="32s" />
          <ReviewRow reviews={DARK} dark reverse duration="34s" />
        </div>

<a
  href="#products"
  aria-label="Shop NAZR safety products"
  className="flex items-center justify-center gap-[8px] w-[200px] h-[50px] rounded-[4px] bg-[#090909] hover:bg-black text-[#FFF8F2] text-[15px] leading-[18px] transition-colors md:relative md:-left-[5.5px] md:w-[218px] md:h-[52px] md:text-[16px] md:leading-[19px]"
>
  <span>Shop NAZR</span>
  <SmallArrow className="btn-arrow w-[13.8px] h-[11.8px] shrink-0" />
</a>
      </div>
    </section>
  );
}