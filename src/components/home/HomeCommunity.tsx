import Image from "next/image";
import Link from "next/link";
import { ANTON, INTER } from "./shared";

// Figma WebReDesign "NAZR_Community_01_Editorial" (node 245:2000), 1440 x 850.
// Desktop values are Figma px; row text positions are relative to each row's 344 x 150 panel.
// Mobile follows "Community" (node 168:816): heading, copy, the events photo and three thumbnails,
// each still linking where its desktop row goes.

const ROWS = [
  {
    title: "COMMUNITY STORIES.",
    body: "Meet the women behind NAZR",
    mobileLabel: "Stories",
    href: "/blog",
        image: "/images/home/community2.png",
    imageAlt: "Four women from the NAZR community sitting together",
  },
  {
    title: "FIELD NOTES.",
    body: "Explore stories and perspectives",
    mobileLabel: "Field notes",
    href: "/blog",
        image: "/images/home/community3.png",
    imageAlt: "Hands typing field notes on a red typewriter",
  },
  {
    title: "JOIN THE COMMUNITY.",
    body: "Be part of what comes next",
    mobileLabel: "Join us",
    href: "https://www.instagram.com/nazr.360/",
        image: "/images/home/community4.png",
    imageAlt: "NAZR flyers and notes spread across a table",
  },
];

// The Figma 22 x 16 arrow (2px round stroke).
function LongArrow({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 18" fill="none" className={className} aria-hidden="true">
      <path d="M1 9H23M15 1L23 9L15 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function RowLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return href.startsWith("http") ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function HomeCommunity() {
  return (
    <section
      id="community"
      className="relative w-full bg-[#111111] text-white px-4 py-12 md:p-0 md:h-[850px] scroll-mt-4"
    >
      <p className={`${INTER} hidden md:block m-0 text-[13px] leading-[16px] font-bold text-[#EC008C] md:absolute md:left-[72px] md:top-[72px]`}>
        THE NAZR ECOSYSTEM
      </p>
      <h2
        className={`${ANTON} m-0 text-[36px] leading-[1.05] md:absolute md:left-[72px] md:top-[88px] md:text-[70px] md:leading-[105px] md:whitespace-nowrap`}
      >
        <span className="block md:inline text-white">MORE THAN TOOLS.</span>
        <span className="md:hidden"> </span>
        <span className="block md:inline text-[#E6007E] whitespace-nowrap md:ml-[9px]">A COMMUNITY.</span>
      </h2>
      <p
        className={`${INTER} m-0 mt-4 text-[16px] leading-[24px] text-[#BDBDBD] md:mt-0 md:absolute md:left-[72px] md:top-[207.6px] md:text-[18px] md:whitespace-nowrap`}
      >
        NAZR is built with the women who use it. Come to an event, read their stories, or join us.
      </p>

      {/* Featured: events (photo 72, 270, 720 x 390 + caption bar 720 x 116) */}
      <article className="mt-4 flex flex-col md:mt-0 md:absolute md:left-[72px] md:top-[270px] md:w-[720px] md:h-[506px]">
        <div className="relative w-full h-[196px] rounded-[14px] overflow-hidden md:rounded-none md:h-[390px] bg-[#252525]">
          <Image
            src="/images/home/community-events.png"
            alt="Hands holding pink and silver On Me sprays on a table with party accessories"
            fill
            sizes="(max-width: 767px) 350px, 720px"
            className="object-cover"
          />
          <Link href="/events" aria-label="See upcoming events" className="md:hidden absolute inset-0" />
        </div>
        <div className="mt-3 flex w-full flex-wrap items-center justify-center gap-2 md:hidden">
          <Link href="/events" className={`${INTER} inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] bg-[#E6007E] px-4 text-center text-[13px] font-semibold text-white transition-colors hover:bg-[#cc0070]`}>
            See upcoming events
            <LongArrow className="h-3 w-4 shrink-0" />
          </Link>
          <Link href="/community" className={`${INTER} inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] border border-white/70 px-4 text-center text-[13px] font-semibold text-white transition-colors hover:bg-white hover:text-[#111111]`}>
            Explore community
            <LongArrow className="h-3 w-4 shrink-0" />
          </Link>
        </div>
        <div className="hidden md:block relative bg-[#252525] md:h-[116px]">
          <div className="md:absolute md:left-[25px] md:top-[16px]">
            <p className={`${INTER} m-0 text-[14px] leading-[17px] font-bold text-[#EC008C]`}>01 / EVENTS</p>
            <h3 className={`${ANTON} m-0 mt-1 text-[32px] leading-[44px] text-white md:mt-[10px] md:text-[40px] md:leading-[60px] md:whitespace-nowrap`}>
              SHOW UP. CONNECT.
            </h3>
          </div>
          <Link
            href="/events"
            className={`${INTER} relative self-start inline-flex items-center gap-[12px] h-[48px] px-[18px] rounded-[4px] bg-[#E6007E] hover:bg-[#cc0070] text-white text-[16px] leading-[19px] font-semibold transition-colors md:absolute md:left-[466px] md:top-[35px] md:w-[230px] md:items-start md:pt-[13.5px]`}
          >
            See upcoming events
            <LongArrow className="w-[24px] h-[18px] md:absolute md:left-[189px] md:top-[15px]" />
          </Link>
        </div>
      </article>

      {/* Rows: three equal rows filling the events card's height (270 to 776), so both columns end on one line. */}
      <ul className="list-none p-0 m-0 mt-4 grid grid-cols-3 gap-2 md:flex md:flex-col md:mt-0 md:absolute md:left-[816px] md:top-[270px] md:w-[552px] md:h-[506px] md:gap-[20px]">
        {ROWS.map((row) => (
          <li key={row.title} className="min-w-0 md:flex-1">
            <RowLink href={row.href} className="group flex h-[84px] md:h-full">
              <span className="sr-only md:hidden">{row.title}</span>
              <div className="relative shrink-0 w-full h-full rounded-[10px] overflow-hidden md:rounded-none md:w-[208px] bg-[#252525]">
                <Image src={row.image} alt={row.imageAlt} fill sizes="208px" className="object-cover" />
                <span className={`${INTER} absolute inset-x-0 bottom-0 bg-black/70 px-1 py-1 text-center text-[9px] font-semibold leading-3 text-white md:hidden`}>
                  {row.mobileLabel} →
                </span>
              </div>
              <div className="hidden md:block relative flex-1 bg-[#252525] md:w-[344px]">
                <h3
                  className={`${ANTON} m-0 text-[22px] leading-[30px] text-white md:absolute md:text-[32px] md:leading-[48px] md:whitespace-nowrap md:left-[21px] md:top-[38px]`}
                >
                  {row.title}
                </h3>
                <p className={`${INTER} m-0 mt-1 text-[14px] leading-[19px] text-[#BDBDBD] md:mt-0 md:absolute md:left-[21px] md:text-[16px] md:whitespace-nowrap md:top-[94px]`}>
                  {row.body}
                </p>
                <LongArrow className="absolute right-[16px] bottom-[14px] w-[24px] h-[18px] text-[#EC008C] transition-transform group-hover:translate-x-[3px] md:right-auto md:left-[299px] md:top-auto md:bottom-[20px]" />
              </div>
            </RowLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
