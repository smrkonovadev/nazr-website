import Link from "next/link";
import { ANTON, INTER } from "./shared";

// Figma WebReDesign "NAZR_Reviews_02_Light" (node 245:1804), 1440 x 752.
// Desktop values are Figma px inside that frame. Mobile follows "Reviews" (node 168:770): one column,
// with the outlined "Read all reviews" button last.

const FEATURED = {
  quote: "Tiny product. Huge peace of mind.",
  author: "Sakshi G., Bangalore",
};

const REVIEWS = [
  { lines: ["Love that it doesn’t look", "like a safety product"], author: "Kavya K, Mumbai" },
  { lines: ["Finally, a safety product", "I actually carry"], author: "Priyanshi M, Hyderabad" },
  { lines: ["Need for today"], author: "Krisha, Mumbai" },
  { lines: ["Very useful app devised", "for women"], author: "Pranali, Pune" },
];

// The Figma star: 15.22 x 14.47, laid out on a 23px step on desktop. Mobile sets "★★★★★" in
// Inter (16px featured, 14px cards), so the stars are smaller and closer there.
function ReviewStars({ star, gap }: { star: string; gap: string }) {
  return (
    <span className={`flex items-center ${gap}`}>
      <span className="sr-only">5 out of 5 stars</span>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 15.22 14.47" className={`${star} md:w-[15.22px] md:h-[14.47px]`} aria-hidden="true">
          <path
            fill="#E6007E"
            d="M7.61 0L9.63 5.22L15.22 5.53L10.88 9.06L12.31 14.47L7.61 11.44L2.91 14.47L4.34 9.06L0 5.53L5.59 5.22L7.61 0Z"
          />
        </svg>
      ))}
    </span>
  );
}

export function HomeReviews() {
  return (
    <section className="relative w-full bg-[#F5F5F5] text-[#111111] flex flex-col gap-4 px-4 py-12 md:block md:p-0 md:h-[717px]">
      {/* Header */}
      <p className={`translate-y-[0px] md:translate-y-[2px] ${INTER} m-0 text-[14px] font-bold tracking-normal leading-none text-[#EC008C] md:absolute md:left-[72px] md:top-[42px]`}>
        CUSTOMER REVIEWS
      </p>
      <h2
        className={`mb-[9.3px] md:mb-0 ${ANTON} m-0 text-[36px] leading-[1.05] text-[#111111] md:absolute md:left-[72px] md:top-[74px] md:text-[64px] md:leading-[69.8px]`}
      >
        WHAT WOMEN ARE SAYING.
      </h2>
      <Link
        href="/shop"
        className={`${INTER} relative order-last self-stretch w-full justify-center md:self-start md:w-auto inline-flex items-center gap-2 h-[48px] px-5 rounded-[4px] border-[1.3px] border-[#161616] text-[#161616] hover:bg-[#161616] hover:text-white text-[15px] leading-[18px] font-medium transition-colors md:border-0 md:bg-[#E6007E] md:hover:bg-[#cc0070] md:text-white md:gap-3 md:px-6 md:text-[16px] md:leading-[19px] md:absolute md:right-[72px] md:top-[87px]`}
      >
        Read all reviews
        <svg viewBox="0 0 16.71 13.41" className="btn-arrow shrink-0 w-[12px] h-[10px] md:w-[16.71px] md:h-[13.41px]" aria-hidden="true">
          <path d="M0 6.71H16M10 12.71L16 6.71L10 0.71" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </Link>

      {/* Featured quote: card 72, 184, 1296 x 200 with an 8px pink bar. Stars, quote and name share one left edge. */}
      <figure className="relative overflow-hidden m-0 bg-white rounded-[10px] pl-[28px] pr-5 py-[22px] md:p-0 md:absolute md:left-[72px] md:top-[171px] md:w-[1296px] md:h-[200px]">
        <span aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-[8px] bg-[#E6007E]" />
        <span className="flex h-[19px] md:block md:h-auto md:absolute md:left-[34px] md:top-[34px]">
          <ReviewStars star="w-[13px] h-[12.4px]" gap="gap-[3.3px] md:gap-[7.78px]" />
        </span>
        <blockquote
          className={`${INTER} m-0 mt-3 text-[28px] leading-[32.2px] font-bold text-[#111111] md:mt-0 md:absolute md:left-[32px] md:top-[62px] md:text-[43px] md:leading-[52px] md:tracking-[-0.35px] md:whitespace-nowrap`}
        >
          &ldquo;{FEATURED.quote}&rdquo;
        </blockquote>
        <figcaption
          className={`${INTER} mt-3 text-[18px] leading-[22px] font-bold text-[#555555] md:mt-0 md:absolute md:left-[34px] md:top-[140px]`}
        >
          {FEATURED.author}
        </figcaption>
      </figure>

      {/* Review cards: 312 x 140, 16px apart and 16px under the featured card. In each card the stars,
          comment and name share one left edge, and the names sit on one line along the cards' bottom. */}
      <ul className="list-none p-0 m-0 grid grid-cols-1 gap-4 md:absolute md:left-[72px] md:top-[387px] md:grid-cols-4 md:gap-[16px]">
        {REVIEWS.map((review) => (
          <li key={review.author}>
            <figure className="relative m-0 h-full bg-white rounded-[8px] p-4 md:flex md:flex-col md:px-4 md:pt-[17px] md:pb-[17px] md:w-[312px] md:h-[140px]">
              <span className="flex h-[17px] md:h-[14.47px]">
                <ReviewStars star="w-[11.4px] h-[10.8px]" gap="gap-[2.8px] md:gap-[7.78px]" />
              </span>
              <blockquote
                className={`${INTER} m-0 mt-2 text-[16px] leading-[20.5px] md:mt-[6px] md:leading-[22px] text-[#111111] md:whitespace-nowrap`}
              >
                {review.lines.map((line) => (
                  <span key={line} className="md:block">
                    {line}{" "}
                  </span>
                ))}
              </blockquote>
              <figcaption
                className={`${INTER} mt-2 text-[14px] leading-[17px] text-[#555555] md:mt-auto`}
              >
                {review.author}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {/* Safety partner strip: 1296 x 116, 16px under the review cards */}
      <div className="relative bg-[#111111] rounded-[10px] p-5 flex flex-col gap-[10px] md:p-0 md:block md:absolute md:left-[72px] md:top-[543px] md:w-[1296px] md:h-[116px]">
        <div className="md:absolute md:left-[28px] md:top-[30px]">
          <p className={`${INTER} m-0 text-[14px] leading-[16px] font-bold text-[#EC008C]`}>SAFETY PARTNER</p>
          <p className={`${INTER} m-0 mt-[8px] text-[24px] leading-[29px] font-bold text-white md:text-[26px] md:leading-[31px]`}>
            Jai Hind College, Mumbai
          </p>
        </div>
        {/* 4.95/5 and its caption: ink centred on the 116px strip (58px), same as the divider */}
        <span aria-hidden="true" className="hidden md:block absolute left-[748px] top-[23px] w-px h-[70px] bg-[#555555]" />
        <div className="flex items-center gap-4 pt-[6px] md:block md:pt-0">
          <p
            className={`${ANTON} relative -top-[2.4px] m-0 w-[74px] shrink-0 text-[28px] leading-[37px] text-white md:w-auto md:absolute md:left-[797px] md:top-[19.3px] md:text-[64px] md:leading-[80px]`}
          >
            4.95/5
          </p>
          <p
            className={`${INTER} m-0 w-[170px] text-[16px] leading-[19.4px] text-[#BDBDBD] md:w-auto md:leading-[23px] md:absolute md:left-[988px] md:top-[35px] md:whitespace-nowrap`}
          >
            From our first <br className="hidden md:block" />
            college workshop
          </p>
        </div>
      </div>
    </section>
  );
}
