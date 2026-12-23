import Image from "@/components/ui/ZoomImage";
import Link from "next/link";
import { ANTON, INTER } from "@/components/home/shared";
import { LoadTogether } from "@/components/ui/LoadTogether";

const COMMUNITY_CARDS = [
  {
    badge: "CAMPUS",
    title: "CAMPUS WORKSHOPS",
    mobileTitle: "CAMPUS WORKSHOPS",
    description:
      "Interactive, game-based safety workshops run with college women's development cells.",
    mobileDescription: "Game-based sessions with college women's cells.",
    image: "/images/Business/Image Placeholder-5.png",
    alt: "Students participating in an interactive NAZR campus safety workshop",
  },
  {
    badge: "FITNESS",
    title: "WOMEN'S FITNESS AND SELF-DEFENCE",
    mobileTitle: "FITNESS AND SELF-DEFENCE",
    // Two-line title; Figma gives it a 40px line height (986:46103).
    desktopLeading: "md:leading-[40px]",
    description:
      "Women-only pad-work, wellness and community sessions, run with MMA partners.",
    mobileDescription: "Women-only pad-work and wellness with MMA partners.",
    image: "/images/Business/Image Placeholder-7.png",
    alt: "Women training with boxing pads during a NAZR fitness and self-defence session",
  },
  {
    badge: "LIVE EVENTS",
    title: "SPORT AND LIVE EVENTS",
    mobileTitle: "SPORT AND LIVE EVENTS",
    description:
      "Official safety partner at a state-level MMA championship, bringing safety to fighters, fans and crew.",
    mobileDescription: "Safety partner at a state-level MMA championship.",
    image: "/images/Business/Image Placeholder-8.png",
    alt: "NAZR branded octagon and safety activation zone at a live MMA championship",
  },
] as const;

const GALLERY_IMAGES = [
  {
    src: "/images/Business/Image Placeholder-6.png",
    alt: "Community leaders and organisers conversing in front of NAZR branding",
  },
  {
    src: "/images/Business/Image Placeholder-1.png",
    mobileSrc: "/images/Business/mobile/collage-2.png",
    alt: "Workshop participants holding pink NAZR safety kits",
  },
  {
    src: "/images/Business/Image Placeholder-2.png",
    mobileSrc: "/images/Business/mobile/event-live.png",
    alt: "NAZR safety activation inside a live sporting venue",
  },
  {
    src: "/images/Business/Image Placeholder-3.png",
    mobileSrc: "/images/Business/mobile/collage-4.png",
    alt: "Event attendees and partners ringside at a NAZR-supported event",
  },
  {
    src: "/images/Business/Image Placeholder-4.png",
    alt: "Instructor demonstrating practical self-defence wrist-release technique",
  },
] as const;

// Figma: desktop "09 Our Work in the Community" 986:46103, mobile "08 Community Proof" 986:45439.
export function BusinessOnTheGroundSection() {
  return (
    <section
      aria-labelledby="on-the-ground-heading"
      className="w-full bg-[#111111] text-white opacity-100 px-[16px] py-12 flex flex-col gap-6 md:w-[1440px] md:px-[120px] md:py-[120px] md:gap-[56px]"
    >
      {/* ---------- Row 1: Header + Right Intro ---------- */}
      <div className="flex flex-col gap-[16px] md:w-[1200px] md:flex-row md:items-end md:justify-between md:gap-[64px]">
        <div className="flex flex-col items-center md:items-start gap-[16px] md:gap-[20px] md:flex-1">
          <p
            className={`translate-y-[0px] md:translate-y-[4px] ${INTER} m-0 flex items-center gap-[12px] text-[14px] font-medium md:font-semibold leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] md:text-[#EC008C]`}
          >
            <span aria-hidden="true" className="block w-7 h-[2px] bg-[#E6007E] md:bg-[#EC008C]" />
            ON THE GROUND
          </p>

          <h2
            id="on-the-ground-heading"
            className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] tracking-[0] text-center md:text-left uppercase text-white md:text-[64px] md:leading-[72px]`}
          >
            BUILDING CONFIDENCE, ONE{" "}
            <br className="hidden md:block"/>
            COMMUNITY AT A TIME.
          </h2>

          <p
            className={`${INTER} md:hidden m-0 font-normal text-[16px] leading-[22px] md:leading-[1.55] tracking-[0] text-center text-[#FFFFFFB8]`}
          >
            We go where people are: campuses, gyms and live events.
          </p>
        </div>

        <p
          className={`${INTER} hidden md:block m-0 font-normal text-[16px] leading-[22px] tracking-[0] text-[#BDBDBD] md:w-[460px] md:shrink-0`}
        >
          Products and tech are only part of the picture. Real change happens when
          people understand the risks around them and feel confident looking out for
          one another. That&apos;s why we go where people are: campuses, gyms, events
          and communities.
        </p>
      </div>

      {/* The cards, the photo strip and the buttons come in together, once every photo has arrived,
          rather than popping in one by one as each file lands. */}
      <LoadTogether className="flex flex-col gap-6 md:gap-[56px]">
      {/* ---------- Row 2: 3 Community Cards ---------- */}
      <div className="flex overflow-x-auto snap-x scroll-px-[16px] -mx-[16px] px-[16px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:overflow-visible md:grid md:grid-cols-3 gap-[12px] md:gap-[24px] md:w-[1200px]">
        {COMMUNITY_CARDS.map((card) => (
          <article
            key={card.title}
            className="group bg-[#FFFFFF0F] md:bg-[#252525] w-[326px] shrink-0 snap-start md:w-auto rounded-[16px] md:rounded-[20px] md:min-h-[464px] overflow-hidden flex flex-col"
          >
            <div className="relative w-full h-[160px] md:h-[220px] shrink-0 overflow-hidden bg-[#1B1B1B]">
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(max-width: 767px) 326px, 384px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
              />
            </div>

            <div className="flex-1 p-[16px] md:px-[24px] md:pt-[24px] md:pb-[32px] flex flex-col gap-[6px] md:gap-3">
              <span
                className={`${INTER} inline-flex items-center w-fit font-medium md:font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] md:text-[#EC008C] md:px-[12px] md:py-[6px] md:rounded-[999px] md:border md:border-[#EC008C]`}
              >
                {card.badge}
              </span>

              <h3
                className={`${ANTON} m-0 font-normal text-[24px] leading-[1.1] md:text-[28px] ${"desktopLeading" in card ? card.desktopLeading : "md:leading-[1]"} tracking-[0] uppercase text-white`}
              >
                <span className="md:hidden">{card.mobileTitle}</span>
                <span className="hidden md:inline">{card.title}</span>
              </h3>

              <p
                className={`${INTER} md:hidden m-0 font-normal text-[16px] leading-[22px] md:leading-[1.5] text-[#FFFFFFB8]`}
              >
                {card.mobileDescription}
              </p>

              <p
                className={`${INTER} hidden md:block m-0 font-normal text-[16px] leading-[22px] text-[#BDBDBD]`}
              >
                {card.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* ---------- Row 3: Community Photo Gallery Strip (swipeable on mobile) ---------- */}
      <div className="flex overflow-x-auto snap-x scroll-px-[16px] -mx-[16px] px-[16px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:overflow-visible md:grid md:grid-cols-5 gap-[8px] md:gap-[16px] md:w-[1200px] md:-mt-[32px]">
        {GALLERY_IMAGES.map((img) => (
          <div
            key={img.src}
            className="group relative w-[86px] shrink-0 snap-start md:w-full h-[120px] md:h-[170px] rounded-[12px] md:rounded-[16px] overflow-hidden bg-[#1B1B1B]"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 767px) 160px, 228px"
              className={`object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08] ${"mobileSrc" in img ? "max-md:hidden" : ""}`}
            />
            {"mobileSrc" in img && (
              <Image src={img.mobileSrc} alt={img.alt} fill sizes="86px" className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08] md:hidden" />
            )}
          </div>
        ))}
        {/* Mobile 6th tile (Figma 986:45474) */}
        <div className="group relative w-[86px] shrink-0 snap-start h-[120px] rounded-[12px] overflow-hidden bg-[#1B1B1B] md:hidden">
          <Image
            src={GALLERY_IMAGES[1].src}
            alt={GALLERY_IMAGES[1].alt}
            fill
            sizes="160px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08]"
          />
        </div>
      </div>

      {/* ---------- Row 4: Action Buttons ---------- */}
      <div className={`${INTER} flex flex-col md:flex-row md:flex-wrap items-stretch md:items-center md:justify-center gap-[12px] md:gap-4 md:w-[1200px]`}>
        <Link
          href="#book-a-demo"
          className="w-full md:w-auto inline-flex items-center justify-center gap-[10px] h-[54px] py-[16px] px-[20px] rounded-[4px] bg-[#E6007E] md:h-[50px] md:pt-[16px] md:pr-[24px] md:pb-[16px] md:pl-[28px] md:bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold text-[18px] md:text-[15px] leading-[1.2] transition-colors whitespace-nowrap"
        >
          <span>Book a Demo</span>
          <Image
            src="/images/Business/ArrowRight.svg"
            alt=""
            width={16}
            height={16}
            className="w-[16px] h-[16px] shrink-0"
          />
        </Link>

        <Link
          href="/blog"
          className="w-full md:w-auto inline-flex items-center justify-center gap-[10px] h-[57px] py-[16px] px-[20px] rounded-[4px] border-[1.5px] border-white md:h-[53px] md:pt-[16px] md:pr-[24px] md:pb-[16px] md:pl-[28px] hover:bg-white/10 text-white font-semibold text-[18px] md:text-[15px] leading-[1.2] transition-colors whitespace-nowrap"
        >
          <span>Explore Our Resources</span>
          <Image
            src="/images/Business/ArrowRight.svg"
            alt=""
            width={16}
            height={16}
            className="w-[16px] h-[16px] shrink-0"
          />
        </Link>
      </div>
      </LoadTogether>
    </section>
  );
}
