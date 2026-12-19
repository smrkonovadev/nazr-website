import Image from "next/image";
import { ANTON, INTER, ButtonLink, Eyebrow } from "./ui";
import { MARQUEE_WORDS, SECTION } from "./communityData";

// Figma "01 Hero" mobile (426:15010): photo first, then eyebrow, heading, copy and full-width buttons.
// Desktop "01 Hero (giant type)" (426:15397), 1440 x 634: eyebrow over a copy | photo row.
// On mobile the row is display: contents so its children can be reordered around the eyebrow.
export function CommunityHero() {
  return (
    <section
      aria-labelledby="community-hero-heading"
      className="flex w-full flex-col gap-4 bg-[#111111] px-4 py-10 text-white md:block md:px-[120px] md:py-14"
    >
      {/* The eyebrow sits in the copy column (above the heading, 16px apart) so it stays with the heading
          when the column is bottom-aligned with the photo. Mobile order and gaps are unchanged. */}
      <div className="max-md:contents md:flex md:items-end md:gap-12">
        <div className="flex flex-col items-start gap-4 max-md:order-3 md:w-[645px] md:shrink-0 md:gap-7">
          <div className="flex flex-col items-start gap-[16px]">
            <Eyebrow className="translate-y-0 md:translate-y-[2.6px]">The NAZR Community</Eyebrow>
            <h1
              id="community-hero-heading"
              className={`${ANTON} m-0 text-[48px] leading-none md:w-[666px] md:text-[90px] md:leading-[90px] md:tracking-[-1.8px]`}
            >
              <span className="whitespace-nowrap">TOGETHER, WE MAKE</span>
              <br />
              SAFETY <span className="text-[#E6007E]">LOUDER.</span>
            </h1>
          </div>
          <p className={`${INTER} m-0 text-[14px] leading-[1.5] text-white/72 md:w-[480px] md:text-[18px] md:leading-[1.6] md:text-[#BDBDBD]`}>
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
        <div className="relative h-[260px] w-full overflow-hidden rounded-[12px] max-md:order-1 md:h-[380px] md:w-[528px] md:shrink-0 md:rounded-[24px]">
          <Image
            src="/images/community/hero.png"
            alt="Three friends taking a selfie at a NAZR event, one holding a drink with a NAZR cover"
            fill
            priority
            sizes="(min-width: 768px) 528px, 100vw"
            className="object-cover"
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
