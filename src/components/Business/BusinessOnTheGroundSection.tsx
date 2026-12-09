import Image from "next/image";
import Link from "next/link";
import { ANTON, INTER } from "@/components/home/shared";

const COMMUNITY_CARDS = [
  {
    badge: "CAMPUS",
    title: "CAMPUS WORKSHOPS",
    description:
      "Interactive, game-based safety workshops run with college women's development cells.",
    image: "/images/Business/Image Placeholder-6.png",
    alt: "Students participating in an interactive NAZR campus safety workshop",
  },
  {
    badge: "FITNESS",
    title: "WOMEN'S FITNESS AND SELF-DEFENCE",
    description:
      "Women-only pad-work, wellness and community sessions, run with MMA partners.",
    image: "/images/Business/Image Placeholder-7.png",
    alt: "Women training with boxing pads during a NAZR fitness and self-defence session",
  },
  {
    badge: "LIVE EVENTS",
    title: "SPORT AND LIVE EVENTS",
    description:
      "Official safety partner at a state-level MMA championship, bringing safety to fighters, fans and crew.",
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
      className="w-full bg-[#111111] text-white opacity-100 px-4 py-12 flex flex-col gap-10 md:w-[1440px] md:min-h-[1347px] md:p-[120px] md:gap-[56px]"
    >
      {/* ---------- Row 1: Header + Right Intro ---------- */}
      <div className="flex flex-col gap-6 md:w-[1200px] md:flex-row md:items-start md:justify-between md:gap-[64px]">
        <div className="flex flex-col items-start md:flex-1">
          <p
            className={`${INTER} m-0 mb-3 flex items-center gap-3 font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
          >
            <span aria-hidden="true" className="block w-7 h-[2px] bg-[#EC008C]" />
            ON THE GROUND
          </p>

          <h2
            id="on-the-ground-heading"
            className={`${ANTON} m-0 font-normal text-[38px] leading-[1.08] tracking-[0] uppercase text-white md:text-[64px] md:leading-[72px]`}
          >
            BUILDING CONFIDENCE, ONE
            <br />
            COMMUNITY AT A TIME.
          </h2>
        </div>

        <p
          className={`${INTER} m-0 font-normal text-[15px] md:text-[16px] leading-[1.6] tracking-[0] text-[#BDBDBD] md:w-[440px] md:shrink-0 md:pt-[28px]`}
        >
          Products and tech are only part of the picture. Real change happens when
          people understand the risks around them and feel confident looking out for
          one another. That&apos;s why we go where people are: campuses, gyms, events
          and communities.
        </p>
      </div>

      {/* ---------- Row 2: 3 Community Cards ---------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-[24px] md:w-[1200px]">
        {COMMUNITY_CARDS.map((card) => (
          <article
            key={card.title}
            className="bg-[#252525] rounded-[20px] overflow-hidden flex flex-col md:min-h-[452px]"
          >
            <div className="relative w-full h-[210px] md:h-[224px] shrink-0 overflow-hidden bg-[#1B1B1B]">
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(max-width: 767px) 100vw, 384px"
                className="object-cover"
              />
            </div>

            <div className="flex-1 p-6 md:p-[28px] flex flex-col gap-3">
              <span
                className={`${INTER} inline-flex items-center justify-center w-fit px-[12px] py-[5px] rounded-[999px] border border-[#EC008C]/60 font-semibold text-[11px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
              >
                {card.badge}
              </span>

              <h3
                className={`${ANTON} m-0 font-normal text-[24px] leading-[1.1] tracking-[0] uppercase text-white`}
              >
                {card.title}
              </h3>

              <p
                className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] text-[#BDBDBD]`}
              >
                {card.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* ---------- Row 3: 5-Photo Community Gallery Strip ---------- */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 md:gap-[16px] md:w-[1200px]">
        {GALLERY_IMAGES.map((img) => (
          <div
            key={img.src}
            className="relative w-full aspect-[4/3] md:h-[168px] rounded-[16px] overflow-hidden bg-[#1B1B1B]"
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
      </div>

      <p
        className={`${INTER} m-0 font-normal text-[12px] leading-[1.5] tracking-[0] text-[#EC008C] md:w-[1200px]`}
      >
        Stats row and testimonials are built and hidden. Switch them on once figures
        and written permissions are confirmed. No partner names or logos for now.
      </p>

      {/* ---------- Row 4: Action Buttons ---------- */}
      <div className={`${INTER} flex flex-wrap items-center gap-4 md:w-[1200px]`}>
        <Link
          href="/support"
          className="inline-flex items-center justify-center gap-[10px] h-[50px] pt-[16px] pr-[24px] pb-[16px] pl-[28px] rounded-[999px] bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold text-[15px] leading-[1.2] transition-colors whitespace-nowrap"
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
          className="inline-flex items-center justify-center gap-[10px] h-[50px] pt-[16px] pr-[24px] pb-[16px] pl-[28px] rounded-[999px] border border-white/75 hover:bg-white/10 text-white font-semibold text-[15px] leading-[1.2] transition-colors whitespace-nowrap"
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
    </section>
  );
}
