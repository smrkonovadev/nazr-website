import { ANTON, INTER, ButtonLink, Eyebrow } from "./ui";
import { CONNECT_HREF, INSTAGRAM_URL, SECTION } from "./communityData";

// Figma "07 Your Voice CTA" mobile (426:15213): black eyebrow, 40px heading, full-width buttons.
// Desktop "06 Join (bold pink)" (426:15544), 1440 x 876, everything centred on pink.
export function CommunityJoin() {
  return (
    <section
      id={SECTION.join}
      aria-labelledby="community-join-heading"
      className="flex w-full scroll-mt-4 flex-col items-center justify-center gap-4 bg-[#E6007E] px-4 py-10 text-center text-white md:gap-5 md:px-[120px] md:py-16"
    >
      <div className="flex flex-col items-center gap-[16px]">
        <Eyebrow className="translate-y-0 md:translate-y-[7.6px]" tone="join">Be Part of the Movement</Eyebrow>
        <h2
          id="community-join-heading"
          className={`${ANTON} m-0 text-[40px] leading-none uppercase md:w-[1000px] md:text-[90px] md:leading-[100px]`}
        >
          YOUR VOICE CAN MAKE A <br className="hidden md:block" />
          DIFFERENCE.
        </h2>
      </div>
      <p className={`${INTER} m-0 text-[14px] leading-[1.5] md:w-[600px] md:text-[18px] md:leading-[1.6]`}>
        Be part of a community that believes awareness, conversations and everyday action can help create safer environments.
      </p>
      {/* Desktop: two equal columns, so both buttons take the wider label's width and the same height
          (the black one gets a matching 1.5px border, the same colour as its fill). */}
      <div className="grid w-full grid-cols-1 gap-3 md:w-auto md:grid-cols-[1fr_1fr] md:gap-4">
        <ButtonLink href={CONNECT_HREF} variant="black" className="w-full border-[1.5px] border-[#111111] hover:border-[#2E2E2E]">
          Connect With NAZR
        </ButtonLink>
        <ButtonLink href={INSTAGRAM_URL} variant="outlineLight" className="w-full">
          Follow Us on Instagram
        </ButtonLink>
      </div>
    </section>
  );
}
