import { INTER, Eyebrow } from "./ui";
import { arrowMark, quoteMark } from "./fonts";
import { FEATURED_VOICE, VOICE_QUOTES, VOICE_MILESTONE, VOICE_FOLLOW_UP, type Voice } from "./communityData";

// Figma WebReDesign "15D_Voices of the Community – Alt 1: Featured Mosaic (dark)" (node 986:44708), 1440 x 1317.
// md: values are Figma px on the 1440 canvas (the section sits in a DesktopScaler): 120px padding, 48px between rows.
// Row 1: pink featured quote (2 parts) + milestone (1 part); row 2: three quote cards; then the full-width story.
// Mobile follows "06 Voices of the Community" (Figma Nazr 2:4428) instead: a centred header over a full-bleed wall
// of four scrolling review-pill rows (light, dark, light, dark); the mosaic is desktop-only.

const ANTON = "font-[family-name:var(--font-anton)] font-normal";
/** Card labels: 16px caps, pink; on desktop 1.2 line height with 14% tracking (Figma). Bold unless semibold. */
const LABEL = `${INTER} m-0 text-[14px] font-bold leading-none tracking-normal uppercase text-[#E6007E] md:leading-[19px] md:tracking-[0.14em]`;
const CAPTION = `${INTER} m-0 text-[12px] leading-[1.5]`;

type Review = { quote: string; name: string; bg?: string };

// Figma's review pills: light rows on #FFF8F2, dark rows on #272727 then #090909, names in #F69BC3.
const LIGHT_REVIEWS: Review[] = [
  { quote: "“Finally, a safety product I actually carry.”", name: "Priyanshi M." },
  { quote: "“Love that it doesn’t look like a safety product.”", name: "Kavya K." },
  { quote: "“Got one for my sister too!”", name: "Shanaya S." },
  { quote: "“Small, smart, essential.”", name: "Rhea P." },
];

const DARK_REVIEWS: Review[] = [
  { quote: "“I felt prepared without feeling afraid.”", name: "Aarohi D.", bg: "bg-[#272727]" },
  { quote: "“Discreet, clear, and genuinely useful.”", name: "Meera S.", bg: "bg-[#272727]" },
  { quote: "“It lives in every going-out bag.”", name: "Naina R.", bg: "bg-[#090909]" },
  { quote: "“The kind of gift that says I’ve got you.”", name: "Tara V.", bg: "bg-[#090909]" },
];

// One row: the strip starts off the left edge (Figma -103.89px light, -97.1px dark) and loops through two copies.
function ReviewRow({ reviews, dark = false, reverse = false }: { reviews: Review[]; dark?: boolean; reverse?: boolean }) {
  return (
    <div className={`w-full overflow-hidden ${dark ? "h-[40.672px]" : "h-[41px]"}`}>
      <div
        className={`flex w-max ${dark ? "ml-[-97.1px]" : "ml-[-103.89px]"} ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        } [animation-duration:36s] motion-reduce:animate-none`}
      >
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
            className={`${INTER} m-0 flex shrink-0 list-none gap-[8.473px] p-0 pr-[8.473px] font-medium leading-[normal] whitespace-nowrap`}
          >
            {reviews.map((review) => (
              <li
                key={review.name}
                className={`flex h-[40.672px] shrink-0 items-center gap-[10.168px] rounded-full px-[16.947px] ${
                  dark ? `${review.bg} text-[#FFF8F2]` : "bg-[#FFF8F2] text-[#090909]"
                }`}
              >
                <span className="text-[11.863px]">{review.quote}</span>
                <span className="text-[9.321px] text-[#F69BC3]">{review.name}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

function Person({ voice, featured = false }: { voice: Voice; featured?: boolean }) {
  return (
    <figcaption className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className={`${INTER} flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[14px] leading-[1.4] font-medium ${
          featured ? "bg-white/25 text-white" : "bg-[#E6007E]/20 text-[#E6007E]"
        }`}
      >
        {voice.initial}
      </span>
      <span className="flex flex-col gap-[2px]">
        <span className={`${INTER} text-[14px] leading-[20px] font-medium text-white`}>{voice.name}</span>
        <span className={`${CAPTION} ${featured ? "text-white" : "text-[#BDBDBD]"}`}>{voice.context}</span>
      </span>
    </figcaption>
  );
}

export function CommunityStories() {
  return (
    <section
      id="stories"
      aria-labelledby="community-stories-heading"
      className="flex w-full flex-col gap-4 bg-[#111111] px-4 py-14 text-white md:gap-[48px] md:p-[120px]"
    >
      <header className="flex flex-col gap-4 max-md:items-center">
        <Eyebrow tone="voices" size="lg">Voices of the Community</Eyebrow>
        <h2 id="community-stories-heading" className={`${ANTON} m-0 text-center text-[40px] leading-none text-white md:text-left md:text-[64px] md:leading-[70px]`}>
          EVERY VOICE HAS A STORY.
        </h2>
      </header>

      {/* Mobile: the review wall, edge to edge, rows 8.473px apart. */}
      <div className="-mx-4 flex flex-col gap-[8.473px] md:hidden">
        <ReviewRow reviews={LIGHT_REVIEWS} />
        <ReviewRow reviews={DARK_REVIEWS} dark reverse />
        {/* Rows 3 and 4 repeat rows 1 and 2, so screen readers hear the reviews once. */}
        <div aria-hidden="true" className="contents">
          <ReviewRow reviews={LIGHT_REVIEWS} />
          <ReviewRow reviews={DARK_REVIEWS} dark reverse />
        </div>
      </div>

      {/* Rows sit 48px apart on desktop (24px between the boxes within a row). */}
      <div className="hidden flex-col md:flex md:gap-12">
      {/* Row 1: featured quote (flex 2) + milestone (flex 1); the milestone's content sets the 362px height */}
      <div className="flex flex-col gap-3 md:flex-row md:gap-6">
        <figure className="m-0 flex flex-col justify-between gap-8 rounded-[20px] bg-[#E6007E] p-6 md:flex-[2_1_0%] md:p-12">
          <blockquote className="m-0 flex flex-col gap-2">
            <span aria-hidden="true" className={`${quoteMark.className} block text-[72px] leading-[48px] font-semibold text-white md:text-[96px] md:leading-[64px]`}>
              &ldquo;
            </span>
            <p className={`${ANTON} m-0 text-[40px] leading-[1.1] uppercase text-white md:text-[64px] md:leading-[70px]`}>{FEATURED_VOICE.quote}</p>
          </blockquote>
          <Person voice={FEATURED_VOICE} featured />
        </figure>

        <div className="flex flex-col justify-between gap-4 rounded-[20px] bg-[#252525] p-6 md:flex-[1_1_0%] md:gap-0 md:p-10">
          <p className={`${LABEL} md:font-semibold`}>{VOICE_MILESTONE.label}</p>
          <p className={`${ANTON} m-0 text-[96px] leading-[1.1] text-white md:text-[128px] md:leading-[141px]`}>{VOICE_MILESTONE.figure}</p>
          <p className={`${INTER} m-0 text-[16px] leading-[1.6] text-[#BDBDBD] md:leading-[22px]`}>{VOICE_MILESTONE.text}</p>
          <p className={`${CAPTION} text-[#8A8A8A]`}>{VOICE_MILESTONE.context}</p>
        </div>
      </div>

      {/* Row 2: three equal quote cards, 263px tall: 32px padding, a 135px quote block, 24px gap, the person */}
      <ul className="m-0 flex list-none flex-col gap-3 p-0 md:flex-row md:gap-6">
        {VOICE_QUOTES.map((voice) => (
          <li key={voice.quote} className="flex md:flex-1">
            <figure className="m-0 flex w-full flex-col gap-5 rounded-[20px] bg-[#252525] p-6 md:gap-6 md:p-8">
              <blockquote className="m-0 flex flex-col gap-2 md:h-[135px]">
                <span aria-hidden="true" className={`${quoteMark.className} block text-[56px] leading-[40px] font-semibold text-[#E6007E]`}>
                  &ldquo;
                </span>
                <p className={`${ANTON} m-0 text-[26px] leading-[29px] uppercase text-white`}>{voice.quote}</p>
              </blockquote>
              <Person voice={voice} />
            </figure>
          </li>
        ))}
      </ul>

      {/* Story: "2 → 1" + copy, 40px 48px padding */}
      <div className="flex flex-col gap-4 rounded-[20px] bg-[#252525] p-6 md:flex-row md:items-center md:gap-12 md:px-12 md:py-10">
        <p className="m-0 flex shrink-0 items-center gap-3">
          <span className="sr-only">2 to 1</span>
          <span aria-hidden="true" className={`${ANTON} text-[72px] leading-[1.1] text-white md:text-[90px]`}>2</span>
          <span aria-hidden="true" className={`${arrowMark.className} text-[40px] leading-[1.1] text-[#E6007E] md:text-[51px]`}>&rarr;</span>
          <span aria-hidden="true" className={`${ANTON} text-[72px] leading-[1.1] text-[#E6007E] md:text-[90px]`}>1</span>
        </p>
        <div className="flex min-w-0 flex-col gap-3 md:flex-1">
          <p className={LABEL}>{VOICE_FOLLOW_UP.label}</p>
          <p className={`${INTER} m-0 text-[16px] leading-[1.6] text-white md:text-[18px] md:leading-[22px]`}>{VOICE_FOLLOW_UP.text}</p>
          <p className={`${CAPTION} text-[#8A8A8A]`}>{VOICE_FOLLOW_UP.context}</p>
        </div>
      </div>
      </div>
    </section>
  );
}
