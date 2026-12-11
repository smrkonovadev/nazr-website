import { ANTON, H2, INTER, Eyebrow } from "./ui";
import { STORIES } from "./communityData";

// Figma "06 Voices of the Community" mobile (426:15153): six stacked quote cards.
// Desktop "05 Community Stories (wall)" (426:15533), 1440 x 1116: two rows of three.
export function CommunityStories() {
  return (
    <section
      aria-labelledby="community-stories-heading"
      className="flex w-full flex-col gap-4 bg-[#111111] px-4 py-14 text-white md:h-[1116px] md:gap-14 md:p-[120px]"
    >
      <Eyebrow>Voices of the Community</Eyebrow>
      <h2 id="community-stories-heading" className={`${H2} md:w-[1000px] md:leading-[0.95]`}>
        EVERY VOICE HAS A STORY.
      </h2>
      <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-3 md:gap-x-6 md:gap-y-14">
        {STORIES.map((story, i) => (
          <li key={i}>
            <figure className="m-0 flex h-full flex-col gap-4 rounded-[14px] bg-white/6 p-5 md:gap-5 md:rounded-[20px] md:bg-[#252525] md:px-8 md:pt-7 md:pb-8">
              <span
                aria-hidden="true"
                className={`${ANTON} block h-[34px] text-[48px] leading-[0.7] text-[#E6007E] md:h-[78px] md:font-[family-name:var(--font-bebas)] md:text-[112px] md:text-[#EC008C]`}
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
