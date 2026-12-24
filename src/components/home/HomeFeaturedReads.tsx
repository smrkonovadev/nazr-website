import Image from "@/components/ui/ZoomImage";
import Link from "next/link";
import { ANTON, INTER, SmallArrow } from "./shared";

// Figma WebReDesign "NAZR_Blog_01_Magazine" (node 245:2032), 1440 x 790.
// Desktop values are Figma px; mobile follows "Blog" (node 168:824). Each card shows its article's
// photo (/images/home/featured-*.webp), cropped to the art box with object-cover.

const FEATURE = {
  eyebrow: "01 / WOMEN'S SAFETY",
  title: "Women Pretend to Be on the Phone When Walking Alone: The Psychology Behind the Habit",
  excerpt: "Millions of women do it without thinking. Here's why, and what it says about everyday preparedness.",
  href: "/blog/why-women-pretend-to-be-on-the-phone-walking-alone",
  image: "/images/home/featured-women-phone.webp",
};

const SIDE_READS = [
  {
    eyebrow: "DRINK SAFETY",
    lines: ["India's Drink-Spiking", "Conversation Is Changing"],
    href: "/blog/drink-spiking",
    image: "/images/home/featured-drink-spiking.webp",
  },
  {
    eyebrow: "PERSONAL SAFETY",
    lines: ["“Share Your Location” Replaced", "“Text Me When You're Home”"],
    href: "/blog/share-your-location",
    image: "/images/home/featured-share-location.webp",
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

export function HomeFeaturedReads() {
  return (
    <section className="relative w-full bg-[#F5F5F5] text-[#111111] flex flex-col gap-4 px-4 py-12 md:block md:p-0 md:h-[789px]">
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
            <Image
              src={FEATURE.image}
              alt=""
              fill
              sizes="(min-width: 768px) 682px, 100vw"
              className="object-cover"
            />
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
              key={read.href}
              className="flex flex-1 items-start gap-[14px] rounded-[12px] border border-[#C8C8C8] bg-white p-4 md:items-stretch md:gap-[20px] md:p-[20px] transition-colors hover:border-[#999999]"
            >
              <Link
                href={read.href}
                className={`relative shrink-0 block w-[130px] h-[95px] rounded-[8px] overflow-hidden md:w-[230px] md:h-[168px] md:self-center bg-[#252525]`}
              >
                <Image src={read.image} alt="" fill sizes="(min-width: 768px) 230px, 130px" className="object-cover" />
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
