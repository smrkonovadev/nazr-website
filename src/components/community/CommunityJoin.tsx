import { ANTON, INTER, ButtonLink, Eyebrow } from "./ui";
import { CONNECT_HREF, INSTAGRAM_URL, SECTION } from "./communityData";

// Figma "07 Your Voice CTA" mobile (Nazr 2:4490): 64px padding, 40px heading, full-width buttons with Inter Regular labels.
// Desktop "06 Join (bold pink)" (Nazr 2:4790), 1440 x 677: everything centred on pink, 28px apart.
export function CommunityJoin() {
  return (
    <section
      id={SECTION.join}
      aria-labelledby="community-join-heading"
      className="flex w-full scroll-mt-4 flex-col items-center justify-center gap-4 bg-[#E6007E] px-4 py-16 text-center text-white md:min-h-[677px] md:gap-7 md:px-[120px] md:py-10"
    >
      <div className="flex flex-col items-center gap-[16px] md:gap-7">
        <Eyebrow tone="join" size="lg" className="translate-y-[0px] md:translate-y-[12px] ">Be Part of the Movement</Eyebrow>
        <h2
          id="community-join-heading"
          className={`${ANTON} m-0 text-[40px] leading-none uppercase md:w-[1000px] md:text-[90px] md:leading-[100px]`}
        >
          YOUR VOICE CAN MAKE A <br className="hidden md:block" />
          DIFFERENCE.
        </h2>
      </div>
      <p className={`${INTER} m-0 text-[16px] leading-[22px] md:w-[600px] md:leading-[22px]`}>
        Be part of a community that believes awareness, conversations and everyday action can help create safer environments.
      </p>
      <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-start md:gap-4">
        <ButtonLink href={CONNECT_HREF} variant="black" owl className="w-full max-md:font-normal md:w-auto">
          Connect With NAZR
        </ButtonLink>
        <ButtonLink href={INSTAGRAM_URL} variant="outlineLight" className="w-full max-md:font-normal md:w-auto">
          Follow Us on Instagram
        </ButtonLink>
      </div>
    </section>
  );
}
