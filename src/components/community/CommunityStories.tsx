import { ANTON, H2, INTER, Eyebrow } from "./ui";
import { STORIES } from "./communityData";

export function CommunityStories() {
  return (
    <section
      aria-labelledby="community-stories-heading"
      className="w-full bg-[#111111] px-4 py-10 text-white sm:px-6 md:px-[clamp(48px,8.33vw,120px)] md:py-14"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col">
        <header className="mb-6 flex flex-col gap-3 md:mb-6 md:gap-2">
          <Eyebrow className="md:text-[#E6007E]! md:[&>span]:bg-[#E6007E]!">
            Voices of the Community
          </Eyebrow>
          <h2
            id="community-stories-heading"
            className={`${H2} md:text-[clamp(48px,5vw,72px)] md:leading-[0.95]`}
          >
            EVERY VOICE HAS A STORY.
          </h2>
        </header>

        <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 md:grid-cols-3 md:grid-rows-2 md:gap-4">
          {STORIES.map((story, i) => (
            <li key={`${story.name}-${i}`} className="flex">
              <figure className="m-0 flex w-full flex-col rounded-[14px] border border-white/[0.06] bg-[#222222] p-4 sm:p-5 md:rounded-[18px] md:p-5">
                <span
                  aria-hidden="true"
                  className={`${ANTON} mb-2 block h-7 text-[44px] leading-[0.8] text-[#E6007E] md:mb-1 md:text-[48px]`}
                >
                  &ldquo;
                </span>
                <blockquote className={`${INTER} m-0 flex-1 text-[15px] leading-[1.5] text-white/90 md:text-[14px] md:leading-[1.45] lg:text-[15px]`}>
                  {story.quote}
                </blockquote>
                <figcaption className="mt-4 border-t border-white/20 pt-3 md:mt-3 md:pt-2.5">
                  <span className={`${INTER} block text-[12px] leading-[1.35] font-semibold text-white/80`}>
                    {story.name}
                  </span>
                  <span className={`${INTER} mt-0.5 block text-[11px] leading-[1.35] text-white/50`}>
                    {story.context}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
