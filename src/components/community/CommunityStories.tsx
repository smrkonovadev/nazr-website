import { INTER } from "./ui";
import { FEATURED_VOICE, VOICE_QUOTES, VOICE_MILESTONE, VOICE_FOLLOW_UP, type Voice } from "./communityData";

// Figma WebReDesign "15D_Voices of the Community – Alt 1: Featured Mosaic (dark)" (node 806:22744), 1440 x 1318.
// md: values are Figma px on the 1440 canvas (the section sits in a DesktopScaler): 120px padding, 48px between rows.
// Row 1: pink featured quote (2 parts) + milestone (1 part); row 2: three quote cards; then the full-width story.
// There is no mobile frame, so mobile stacks the same cards.

const ANTON = "font-[family-name:var(--font-anton)] font-normal";
/** 16px semibold caps, 0.14em tracking, pink (the eyebrow and card labels). */
const LABEL = `${INTER} m-0 text-[16px] font-bold leading-none tracking-normal uppercase text-[#E6007E]`;
const CAPTION = `${INTER} m-0 text-[12px] leading-[1.5]`;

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
        <span className={`${INTER} text-[14px] leading-[1.4] font-medium text-white`}>{voice.name}</span>
        <span className={`${CAPTION} ${featured ? "text-white" : "text-[#BDBDBD]"}`}>{voice.context}</span>
      </span>
    </figcaption>
  );
}

export function CommunityStories() {
  return (
    <section
      aria-labelledby="community-stories-heading"
      className="flex w-full flex-col gap-6 bg-[#111111] px-4 py-10 text-white md:gap-[48px] md:px-[120px] md:pt-14 md:pb-[120px]"
    >
      <header className="flex flex-col gap-4 md:gap-5">
        <p className={`${LABEL} flex items-center gap-3`}>
          <span aria-hidden="true" className="block h-[2px] w-7 shrink-0 bg-[#E6007E]" />
          Voices of the Community
        </p>
        <h2 id="community-stories-heading" className={`mb-[4px] md:-mb-[21px] ${ANTON} m-0 text-[48px] leading-[0.92] text-white md:text-[64px]`}>
          EVERY VOICE HAS A STORY.
        </h2>
      </header>

      {/* The boxes keep one small gap all round (12px mobile, 24px desktop), between rows as within them. */}
      <div className="flex flex-col gap-3 md:gap-6">
      {/* Row 1: featured quote (flex 2) + milestone (flex 1), 368px tall */}
      <div className="flex flex-col gap-3 md:min-h-[368px] md:flex-row md:gap-6">
        <figure className="m-0 flex flex-col justify-between gap-8 rounded-[20px] bg-[#E6007E] p-6 md:flex-[2_1_0%] md:p-12">
          <blockquote className="m-0 flex flex-col gap-2">
            <span aria-hidden="true" className={`${ANTON} block text-[80px] leading-[0.92] text-white md:text-[112px]`}>
              &ldquo;
            </span>
            <p className={`${ANTON} m-0 text-[56px] leading-[0.92] uppercase text-white md:text-[96px]`}>{FEATURED_VOICE.quote}</p>
          </blockquote>
          <Person voice={FEATURED_VOICE} featured />
        </figure>

        <div className="flex flex-col justify-between gap-4 rounded-[20px] bg-[#252525] p-6 md:flex-[1_1_0%] md:p-10">
          <p className={LABEL}>{VOICE_MILESTONE.label}</p>
          <p className={`${ANTON} m-0 text-[112px] leading-[0.92] text-white md:text-[160px]`}>{VOICE_MILESTONE.figure}</p>
          <p className={`${INTER} m-0 text-[16px] leading-[1.6] text-[#BDBDBD]`}>{VOICE_MILESTONE.text}</p>
          <p className={`${CAPTION} text-[#8A8A8A]`}>{VOICE_MILESTONE.context}</p>
        </div>
      </div>

      {/* Row 2: three equal quote cards, 269px tall */}
      <ul className="m-0 flex list-none flex-col gap-3 p-0 md:min-h-[269px] md:flex-row md:gap-6">
        {VOICE_QUOTES.map((voice) => (
          <li key={voice.quote} className="flex md:flex-1">
            <figure className="m-0 flex w-full flex-col justify-between gap-5 rounded-[20px] bg-[#252525] p-6 md:p-8">
              <blockquote className="m-0 flex flex-col gap-2">
                <span aria-hidden="true" className={`${ANTON} block text-[64px] leading-[0.95] text-[#E6007E]`}>
                  &ldquo;
                </span>
                <p className={`${ANTON} m-0 text-[28px] leading-none uppercase text-white md:text-[32px]`}>{voice.quote}</p>
              </blockquote>
              <Person voice={voice} />
            </figure>
          </li>
        ))}
      </ul>

      {/* Story: "2 → 1" + copy, 40px 48px padding */}
      <div className="flex flex-col gap-4 rounded-[20px] bg-[#252525] p-6 md:min-h-[199px] md:flex-row md:items-center md:gap-12 md:px-12 md:py-10">
        <p className="m-0 flex shrink-0 items-center gap-3">
          <span className="sr-only">2 to 1</span>
          <span aria-hidden="true" className={`${ANTON} text-[80px] leading-[0.92] text-white md:text-[112px]`}>2</span>
          <span aria-hidden="true" className={`${ANTON} text-[48px] leading-[0.95] text-[#E6007E] md:text-[64px]`}>&rarr;</span>
          <span aria-hidden="true" className={`${ANTON} text-[80px] leading-[0.92] text-[#E6007E] md:text-[112px]`}>1</span>
        </p>
        <div className="flex min-w-0 flex-col gap-3 md:flex-1">
          <p className={LABEL}>{VOICE_FOLLOW_UP.label}</p>
          <p className={`${INTER} m-0 text-[16px] leading-[1.6] text-white md:text-[18px]`}>{VOICE_FOLLOW_UP.text}</p>
          <p className={`${CAPTION} text-[#8A8A8A]`}>{VOICE_FOLLOW_UP.context}</p>
        </div>
      </div>
      </div>
    </section>
  );
}
