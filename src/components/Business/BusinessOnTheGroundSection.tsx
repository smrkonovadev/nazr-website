import Image from "next/image";
import Link from "next/link";
import { ANTON, INTER } from "@/components/home/shared";

const COMMUNITY_CARDS = [
  {
    badge: "CAMPUS",
    title: "CAMPUS WORKSHOPS",
    mobileTitle: "CAMPUS WORKSHOPS",
    description:
      "Interactive, game-based safety workshops run with college women's development cells.",
    mobileDescription: "Game-based sessions with college women's cells.",
    image: "/images/Business/Image Placeholder-6.png",
    alt: "Students participating in an interactive NAZR campus safety workshop",
  },
  {
    badge: "FITNESS",
    title: "WOMEN'S FITNESS AND SELF-DEFENCE",
    mobileTitle: "FITNESS AND SELF-DEFENCE",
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
    src: "/images/Business/Image Placeholder-5.png",
    alt: "Community leaders and organisers conversing in front of NAZR branding",
  },
  {
    src: "/images/Business/Image Placeholder-1.png",
    alt: "Workshop participants holding pink NAZR safety kits",
  },
  {
    src: "/images/Business/Image Placeholder-2.png",
    alt: "NAZR safety activation inside a live sporting venue",
  },
  {
    src: "/images/Business/Image Placeholder-3.png",
    alt: "Event attendees and partners ringside at a NAZR-supported event",
  },
  {
    src: "/images/Business/Image Placeholder-4.png",
    alt: "Instructor demonstrating practical self-defence wrist-release technique",
  },
] as const;

export function BusinessOnTheGroundSection() {
  return (
    <section
      aria-labelledby="on-the-ground-heading"
      className="w-full bg-[#111111] text-white opacity-100 px-[16px] py-12 flex flex-col gap-6 md:w-[1440px] md:px-[120px] md:py-20 md:gap-10"
    >
      {/* ---------- Row 1: Header + Right Intro ---------- */}
      <div className="flex flex-col gap-[16px] md:w-[1200px] md:flex-row md:items-start md:justify-between md:gap-[64px]">
        <div className="flex flex-col items-start gap-[16px] md:gap-0 md:flex-1">
          <p
            className={`translate-y-[16.6px] md:translate-y-[5.3px] ${INTER} m-0 mb-4 flex items-center gap-[16px] text-[16px] font-bold leading-none tracking-normal uppercase text-[#E6007E] md:text-[#EC008C]`}
          >
            <span aria-hidden="true" className="block w-7 h-[2px] bg-[#E6007E] md:bg-[#EC008C]" />
            ON THE GROUND
          </p>

          <h2
            id="on-the-ground-heading"
            className={`md:-mb-[19.1px] ${ANTON} m-0 font-normal text-[40px] leading-[1.05] tracking-[0] uppercase text-white md:text-[64px] md:leading-[72px]`}
          >
            BUILDING CONFIDENCE, ONE{" "}
            <br className="hidden md:block"/>
            COMMUNITY AT A TIME.
          </h2>

          <p
            className={`${INTER} md:hidden m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#FFFFFFB8]`}
          >
            We go where people are: campuses, gyms and live events.
          </p>
        </div>

        <p
          className={`${INTER} hidden md:block m-0 font-normal text-[16px] leading-[1.6] tracking-[0] text-[#BDBDBD] md:w-[440px] md:shrink-0 md:pt-[28px]`}
        >
          Products and tech are only part of the picture. Real change happens when
          people understand the risks around them and feel confident looking out for
          one another. That&apos;s why we go where people are: campuses, gyms, events
          and communities.
        </p>
      </div>

      {/* ---------- Row 2: 3 Community Cards ---------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-[12px] md:gap-[24px] md:w-[1200px]">
        {COMMUNITY_CARDS.map((card) => (
          <article
            key={card.title}
            className="bg-[#FFFFFF0F] md:bg-[#252525] rounded-[16px] md:rounded-[20px] min-h-[262px] md:min-h-[452px] overflow-hidden flex flex-col"
          >
            <div className="relative w-full h-[160px] md:h-[224px] shrink-0 overflow-hidden bg-[#1B1B1B]">
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(max-width: 767px) 100vw, 384px"
                className="object-cover"
              />
            </div>

            <div className="flex-1 p-[16px] md:p-[28px] flex flex-col gap-[6px] md:gap-3">
              <span
                className={`${INTER} inline-flex items-center w-fit font-medium md:font-semibold text-[16px] md:text-[16px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] md:text-[#EC008C] md:px-[12px] md:py-[5px] md:rounded-[999px] md:border md:border-[#EC008C]/60`}
              >
                {card.badge}
              </span>

              <h3
                className={`${ANTON} m-0 font-normal text-[24px] leading-[1.1] tracking-[0] uppercase text-white`}
              >
                <span className="md:hidden">{card.mobileTitle}</span>
                <span className="hidden md:inline">{card.title}</span>
              </h3>

              <p
                className={`${INTER} md:hidden m-0 font-normal text-[12px] leading-[1.5] text-[#FFFFFFB8]`}
              >
                {card.mobileDescription}
              </p>

              <p
                className={`${INTER} hidden md:block m-0 font-normal text-[14px] leading-[1.55] text-[#BDBDBD]`}
              >
                {card.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* ---------- Row 3: Community Photo Gallery Strip / 2x3 Mobile Grid ---------- */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-[8px] md:gap-[16px] md:w-[1200px]">
        {GALLERY_IMAGES.map((img) => (
          <div
            key={img.src}
            className="relative w-full h-[120px] md:h-[168px] rounded-[12px] md:rounded-[16px] overflow-hidden bg-[#1B1B1B]"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 767px) 50vw, 228px"
              className="object-cover"
            />
          </div>
        ))}
        {/* Mobile 6th tile to complete 2x3 grid */}
        <div className="relative w-full h-[120px] rounded-[12px] overflow-hidden bg-[#1B1B1B] md:hidden">
          <Image
            src={GALLERY_IMAGES[1].src}
            alt={GALLERY_IMAGES[1].alt}
            fill
            sizes="50vw"
            className="object-cover"
          />
        </div>
      </div>

      <p
        className={`${INTER} hidden md:block m-0 font-normal text-[16px] leading-[1.5] tracking-[0] text-[#EC008C] md:w-[1200px]`}
      >
        Stats row and testimonials are built and hidden. Switch them on once figures
        and written permissions are confirmed. No partner names or logos for now.
      </p>

      {/* ---------- Row 4: Action Buttons ---------- */}
      <div className={`${INTER} flex flex-col md:flex-row md:flex-wrap items-stretch md:items-center gap-[12px] md:gap-4 md:w-[1200px]`}>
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
            className="btn-arrow w-[16px] h-[16px] shrink-0"
          />
        </Link>

        <Link
          href="/blog"
          className="w-full md:w-auto inline-flex items-center justify-center gap-[10px] h-[54px] py-[16px] px-[20px] rounded-[4px] border border-white md:h-[50px] md:pt-[16px] md:pr-[24px] md:pb-[16px] md:pl-[28px] md:border-white/75 hover:bg-white/10 text-white font-semibold text-[18px] md:text-[15px] leading-[1.2] transition-colors whitespace-nowrap"
        >
          <span>Explore Our Resources</span>
          <Image
            src="/images/Business/ArrowRight.svg"
            alt=""
            width={16}
            height={16}
            className="btn-arrow w-[16px] h-[16px] shrink-0"
          />
        </Link>
      </div>
    </section>
  );
}
