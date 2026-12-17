import { ANTON, H2, INTER, Eyebrow } from "./ui";
import { STORIES } from "./communityData";

// Figma "06 Voices of the Community" mobile (426:15153): six stacked quote cards.
// Desktop "15C_Voices of the Community (final quotes)" (754:22642), 1440 x 1155: 120px padding,
// header (eyebrow + 88px Bebas heading, 20px apart) then 56px to a 3 x 2 grid with 24px gaps.
// Each row grows to its tallest card.
export function CommunityStories() {
  return (
    <section
      aria-labelledby="community-stories-heading"
      className="flex w-full flex-col gap-4 bg-[#111111] px-4 py-14 text-white md:min-h-[1155px] md:gap-14 md:p-[120px]"
    >
      <div className="flex flex-col gap-4">
        <Eyebrow className="md:text-[#E6007E]! md:[&>span]:bg-[#E6007E]!">Voices of the Community</Eyebrow>
        <h2
          id="community-stories-heading"
          className={`${H2} md:font-[family-name:var(--font-bebas)] md:text-[88px] md:leading-[0.95] md:font-normal`}
        >
          EVERY VOICE HAS A STORY.
        </h2>
      </div>
      <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-3 md:gap-6">
        {STORIES.map((story, i) => (
          <li key={i} className="flex">
            <figure className="m-0 flex w-full flex-col gap-4 rounded-[14px] bg-white/6 p-5 md:gap-5 md:rounded-[20px] md:bg-[#252525] md:p-8">
              <span
                aria-hidden="true"
                className={`${ANTON} block h-[34px] text-[48px] leading-[0.7] text-[#E6007E] md:h-[84px] md:font-[family-name:var(--font-bebas)] md:text-[112px] md:leading-[84px]`}
              >
                &ldquo;
              </span>
              <blockquote className={`${INTER} m-0 text-[14px] leading-[1.5] text-white md:text-[18px] md:leading-[1.6]`}>{story.quote}</blockquote>
              <span aria-hidden="true" className="block h-px w-full bg-white/12 md:bg-white" />
              <figcaption className="flex items-center gap-3 md:gap-3.5">
                {story.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={story.photo} alt="" width={48} height={48} className="size-11 shrink-0 rounded-full object-cover md:size-12" />
                ) : (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/community/avatar-mobile.svg" alt="" width={44} height={44} className="size-11 shrink-0 md:hidden" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/community/avatar.svg" alt="" width={48} height={48} className="hidden size-12 shrink-0 md:block" />
                  </>
                )}
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className={`${INTER} text-[14px] leading-[normal] font-medium text-white/72 md:leading-[1.4] md:text-[#BDBDBD]`}>{story.name}</span>
                  <span className={`${INTER} text-[12px] leading-[normal] text-white/48 md:leading-[1.5] md:text-[#BDBDBD]`}>{story.context}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
