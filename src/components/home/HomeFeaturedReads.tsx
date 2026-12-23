import Image from "@/components/ui/ZoomImage";
import Link from "next/link";
import { ANTON, INTER, SmallArrow } from "./shared";

// Figma WebReDesign "NAZR_Blog_01_Magazine" (node 245:2032), 1440 x 790.
// Desktop values are Figma px; art positions are relative to their card. Mobile follows "Blog"
// (node 168:824), whose art is the desktop art scaled down (kept as flat SVGs in /images/home-mobile).

const FEATURE = {
  eyebrow: "01 / EVERYDAY SAFETY",
  title: "Small safety habits for your everyday commute",
  excerpt: "Practical ways to make your daily routine more prepared.",
  href: "/blog/preparedness-becomes-instinct",
};

const SIDE_READS = [
  {
    eyebrow: "NIGHTLIFE",
    lines: ["Going out? Make drink", "safety part of the plan."],
    href: "/blog/drink-spiking",
    art: "glass" as const,
    mobileArt: "/images/home-mobile/blog-sip-smart.svg",
    label: "SIP SMART.",
  },
  {
    eyebrow: "TECH & SAFETY",
    lines: ["Why a trusted circle", "matters."],
    href: "/blog/share-your-location",
    art: "circle" as const,
    mobileArt: "/images/home-mobile/blog-stay-close.svg",
    label: "STAY CLOSE.",
  },
];

// The Figma 20 x 20 north-east arrow (2px stroke).
function ArrowUpRight({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 21.71 21.71" fill="none" className={className} aria-hidden="true">
      <path d="M0.71 21L20.71 1M20.71 15V1H6.71" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

// "Read more" says nothing about the destination, so hidden text adds the article title ("Read more: <title>").
// Not an aria-label: the accessible name has to start with the visible words, and crawlers read the text.
function ReadMore({ href, title, size, className }: { href: string; title: string; size: 15 | 17; className?: string }) {
  return (
    <Link
      href={href}
      className={`${INTER} group relative inline-flex items-center gap-[8px] font-bold text-[#111111] hover:text-[#E6007E] transition-colors ${
        size === 17 ? "text-[17px] leading-[21px]" : "text-[16px] leading-[19px] md:text-[15px] md:leading-[18px]"
      } ${className ?? ""}`}
    >
      <span>
        Read more<span className="sr-only">: {title}</span>
      </span>
      <ArrowUpRight className="btn-arrow w-[14px] h-[14px] text-[#EC008C] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

/** Feature art: three concentric pink rings (Figma 205 / 159.5 / 114, 2px stroke, outer ring at 423.1, 62). */
function RingsArt() {
  return (
    <div
      aria-hidden="true"
      className="absolute right-[24px] top-[24px] w-[205px] h-[205px] scale-[0.6] origin-top-right md:scale-100 md:right-auto md:left-[423.1px] md:top-[62px]"
    >
      {[
        { s: 205, o: 0 },
        { s: 159.5, o: 22.8 },
        { s: 114, o: 45.5 },
      ].map(({ s, o }) => (
        <span
          key={s}
          className="absolute rounded-full border-2 border-[#E6007E]"
          style={{ width: s, height: s, left: o, top: o }}
        />
      ))}
    </div>
  );
}

function GlassArt() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80.28 90.84"
      fill="none"
      className="btn-arrow absolute left-[56%] top-[15%] w-[56px] h-[64px] md:left-[126.4px] md:top-[24.9px] md:w-[80.28px] md:h-[90.84px]"
    >
      <path
        d="M78.78 33.31C78.78 40.36 61.48 46.07 40.14 46.07C18.8 46.07 1.5 40.36 1.5 33.31C1.5 26.27 18.8 20.56 40.14 20.56C61.48 20.56 78.78 26.27 78.78 33.31Z"
        stroke="white"
        strokeWidth="3"
      />
      <path d="M1.5 33.31L15.02 89.34H65.26L78.78 33.31M40.14 33.31L50.96 0.47" stroke="white" strokeWidth="3" />
    </svg>
  );
}

/** Five interlocking 45.5px rings, as drawn in Figma (group at 122.4, 47.6). */
function CircleArt() {
  return (
    <div
      aria-hidden="true"
      className="absolute right-[10px] top-[12px] w-[91px] h-[77.2px] scale-[0.6] origin-top-right md:scale-100 md:right-auto md:left-[122.4px] md:top-[47.6px]"
    >
      {[
        [22.8, 13.7],
        [0, 0],
        [45.4, 0],
        [0, 31.7],
        [45.4, 31.7],
      ].map(([x, y]) => (
        <span
          key={`${x}-${y}`}
          className="absolute w-[45.5px] h-[45.5px] rounded-full border-2 border-[#EC008C]"
          style={{ left: x, top: y }}
        />
      ))}
    </div>
  );
}

export function HomeFeaturedReads() {
  return (
    <section className="relative w-full bg-[#F5F5F5] text-[#111111] flex flex-col gap-4 px-4 py-12 md:block md:p-0 md:h-[735px]">
      <p className={`translate-y-[0px] md:translate-y-[3px] ${INTER} m-0 text-[14px] font-bold tracking-normal leading-none text-[#EC008C] md:absolute md:left-[80px] md:top-[50px]`}>
        THE NAZR BLOG
      </p>
      <h2
        className={`mb-[9.3px] md:mb-0 ${ANTON} m-0 text-[36px] leading-[1.05] text-[#111111] md:absolute md:left-[80px] md:top-[83px] md:text-[85px] md:leading-[80px] md:whitespace-nowrap`}
      >
        FEATURED READS
      </h2>
      <Link
        href="/resources"
        className={`${INTER} order-last self-stretch w-full justify-center md:self-start md:w-auto md:justify-start inline-flex items-center gap-2 h-[48px] px-5 rounded-[4px] border-[1.3px] border-[#161616] text-[16px] leading-[19px] font-bold text-[#161616] hover:bg-[#161616] hover:text-white transition-colors md:h-auto md:p-0 md:rounded-none md:border-0 md:gap-[12px] md:text-[#111111] md:hover:bg-transparent md:hover:text-[#E6007E] md:leading-[22px] md:absolute md:left-auto md:right-[80px] md:top-[107px] md:text-[18px] md:origin-right ba-slide [--slide:28px]`}
      >
        <span>View all articles</span>
        <SmallArrow strokeWidth={1.8} className="btn-arrow md:hidden w-[12px] h-[10px]" />
        <ArrowUpRight className="btn-arrow hidden md:block w-[16px] h-[16px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>

      <div aria-hidden="true" className="hidden md:block h-px bg-[#C8C8C8] md:absolute md:left-[80px] md:top-[174px] md:w-[1280px]" />

      {/* Cards grid: 1280px wide on desktop (730px feature + 32px gap + 518px side stack) */}
      <div className="flex flex-col gap-4 md:grid md:grid-cols-[730px_1fr] md:gap-[32px] md:items-stretch md:absolute md:left-[80px] md:top-[189px] md:w-[1280px]">
        {/* Feature article card */}
        <article className="flex flex-col rounded-[12px] border border-[#C8C8C8] bg-white p-4 md:p-[24px] transition-colors hover:border-[#999999]">
          <Link
            href={FEATURE.href}
            className="block relative w-full aspect-[361/173.082] rounded-[8px] bg-[#E9E5E3] overflow-hidden md:aspect-auto md:h-[296px]"
          >
            <Image unoptimized src="/images/home-mobile/blog-on-the-move.svg" alt="" fill className="md:hidden object-cover" />
            <span className="hidden md:contents">
              <RingsArt />
              <span className="absolute left-[18px] bottom-[18px] md:left-[27px] md:bottom-[26px]">
                <Image
                  unoptimized
                  src="/images/home/blog-on-the.svg"
                  alt=""
                  width={226}
                  height={59}
                  className="block w-[136px] h-auto md:w-[225.84px] md:h-[58.8px]"
                />
                <Image
                  unoptimized
                  src="/images/home/blog-move.svg"
                  alt=""
                  width={204}
                  height={59}
                  className="block mt-[10px] w-[123px] h-auto md:mt-[6.8px] md:ml-[1.4px] md:w-[203.84px] md:h-[58.96px]"
                />
              </span>
            </span>
            <span className="sr-only">{FEATURE.title}</span>
          </Link>
          <div className="mt-4 md:mt-[20px] flex flex-col flex-1">
            <p className={`${INTER} m-0 text-[16px] leading-[20px] md:text-[16px] font-bold tracking-normal text-[#EC008C]`}>
              {FEATURE.eyebrow}
            </p>
            <h3 className={`${INTER} m-0 mt-[16px] text-[24px] leading-[30px] md:text-[26px] md:leading-[32px] font-bold text-[#111111]`}>
              <Link href={FEATURE.href} className="hover:text-[#E6007E] transition-colors">
                {FEATURE.title}
              </Link>
            </h3>
            <p className={`${INTER} m-0 mt-[8px] text-[15px] leading-[22px] md:text-[17px] md:leading-[22px] text-[#555555]`}>
              {FEATURE.excerpt}
            </p>
            <div className="mt-auto pt-[16px] flex items-center">
              <ReadMore href={FEATURE.href} title={FEATURE.title} size={17} />
            </div>
          </div>
        </article>

        {/* Side reads stack */}
        <div className="flex flex-col gap-4 md:gap-[24px] md:h-full">
          {SIDE_READS.map((read) => (
            <article
              key={read.label}
              className="flex flex-1 items-start gap-[14px] rounded-[12px] border border-[#C8C8C8] bg-white p-4 md:items-stretch md:gap-[20px] md:p-[20px] transition-colors hover:border-[#999999]"
            >
              <Link
                href={read.href}
                className={`relative shrink-0 block w-[130px] h-[95px] rounded-[8px] overflow-hidden md:w-[230px] md:h-[168px] md:self-center ${
                  read.art === "glass" ? "bg-[#E6007E]" : "bg-[#252525]"
                }`}
              >
                <Image unoptimized src={read.mobileArt} alt="" fill className="md:hidden object-cover" />
                <span className="hidden md:contents">{read.art === "glass" ? <GlassArt /> : <CircleArt />}</span>
                <span
                  aria-hidden="true"
                  className={`${ANTON} hidden md:block absolute left-[12px] bottom-[8px] text-[13px] leading-[20px] text-white md:left-[21px] md:top-[111.5px] md:bottom-auto md:text-[18px] md:leading-[27px] md:whitespace-nowrap`}
                >
                  {read.label}
                </span>
                <span className="sr-only">{read.lines.join(" ")}</span>
              </Link>
              {/* Desktop: the text column is the art's height plus the label's cap offset (4.2px) and Read more's
                  descent (3.5px), centred like the art, so the label's capitals start at the art's top edge
                  and Read more's baseline sits on its bottom edge. */}
              <div className="flex flex-1 min-w-0 flex-col justify-between py-[2px] md:py-0 md:self-center md:h-[175.7px]">
                <div className="flex flex-col gap-[16px]">
                  <p className={`${INTER} m-0 text-[16px] leading-[20px] md:text-[16px] md:leading-[20px] font-bold tracking-normal text-[#E6007E]`}>
                    {read.eyebrow}
                  </p>
                  <h3 className={`${INTER} m-0 text-[18px] leading-[23px] md:text-[20px] md:leading-[26px] font-bold text-[#111111]`}>
                    <Link href={read.href} className="hover:text-[#E6007E] transition-colors">
                      {read.lines.map((line) => (
                        <span key={line} className="md:block">
                          {line}{" "}
                        </span>
                      ))}
                    </Link>
                  </h3>
                </div>
                <div className="pt-[12px] flex items-center">
                  <ReadMore href={read.href} title={read.lines.join(" ")} size={15} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
