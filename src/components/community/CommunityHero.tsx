import Image from "@/components/ui/ZoomImage";
import { ANTON, INTER, ButtonLink, Eyebrow } from "./ui";
import { MARQUEE_WORDS, SECTION } from "./communityData";

// Figma "01 Hero" mobile (426:15010): photo first, then eyebrow, heading, copy and full-width buttons.
// Desktop "01 Hero (giant type)" (Nazr 2:4674), 1440 x 634: 80px top / 64px bottom padding, the eyebrow,
// 40px, then a row (64px gap, bottom-aligned) of thed the 528 x 380 photo, which the
// 1200px row clips at the right margin. On mobile the row is display: contents so its children can be
// reordered around the eyebrow. Mobile (Nazr 2:4310): 24px top / 56px bottom padding, everything centred.
export function CommunityHero() {
  return (
    <section
      aria-labelledby="community-hero-heading"
      className="flex w-full flex-col gap-4 bg-[#111111] px-4 pt-6 pb-14 text-white max-md:items-center md:min-h-[634px] md:gap-10 md:px-[120px] md:pt-20 md:pb-16"
    >
      <Eyebrow className="translate-y-[0px] md:translate-y-[37px] max-md:order-2">The NAZR Community</Eyebrow>
      <div className="max-md:contents md:flex md:items-end md:gap-16 md:overflow-x-clip">
        <div className="flex flex-col items-start gap-4 max-md:order-3 max-md:w-full max-md:items-center max-md:text-center md:w-[645px] md:shrink-0 md:gap-7">
          <h1
            id="community-hero-heading"
            className={`${ANTON} m-0 text-[48px] leading-none md:w-[666px] md:text-[90px] md:leading-[100px] md:tracking-[-1.8px]`}
          >
            <span className="whitespace-nowrap">TOGETHER, WE MAKE</span>
            <br />
            SAFETY <span className="text-[#E6007E]">LOUDER.</span>
          </h1>
          <p className={`${INTER} m-0 text-[16px] leading-[22px] text-white/72 md:w-[480px] md:leading-[22px] md:text-[#BDBDBD]`}>
            Building a community where safety conversations matter, awareness grows and people look out for one another.
          </p>
          <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-start md:gap-4">
            <ButtonLink href={`#${SECTION.initiatives}`} variant="pink" className="w-full md:w-auto">
              Explore Our Initiatives
            </ButtonLink>
            <ButtonLink href={`#${SECTION.join}`} variant="outlineLight" className="w-full md:w-auto">
              Join the Community
            </ButtonLink>
          </div>
        </div>
        <div className="group relative h-[260px] w-full overflow-hidden rounded-[12px] max-md:order-1 md:h-[380px] md:w-[528px] md:shrink-0 md:rounded-[24px]">
          <Image
            src="/images/community/hero-v2.webp"
            alt="People talking together at a NAZR event, with a NAZR banner behind them"
            fill
            priority
            sizes="(min-width: 768px) 528px, 100vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
        </div>
      </div>
    </section>
  );
}

// Figma "02 Ticker" mobile (426:15026): Anton 22 words, 10px black ✦, 12px gaps, 56px tall.
// Desktop "Marquee Strip (scrolls)" (426:15407): Anton 40, 18px ✦, 32px gaps, 84px tall.
// Four copies of the word set scroll by half their width, so the loop is seamless.
export function CommunityMarquee() {
  const items = Array.from({ length: 4 }, () => MARQUEE_WORDS).flat();
  return (
    <div className="flex h-14 w-full items-center overflow-hidden bg-[#E6007E] md:h-[84px]">
      <p className="sr-only">{MARQUEE_WORDS.join(", ")}</p>
      <div aria-hidden="true" className="flex w-max shrink-0 animate-marquee motion-reduce:animate-none">
        {items.map((word, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className={`${ANTON} pr-3 text-[22px] leading-none text-white md:pr-8 md:text-[40px]`}>{word}</span>
            <span className={`${INTER} pr-3 text-[10px] leading-[normal] text-[#111111] md:pr-8 md:text-[18px] md:leading-[1.6]`}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
