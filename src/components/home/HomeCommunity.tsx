import Image from "@/components/ui/ZoomImage";
import Link from "next/link";
import { ANTON, INTER } from "./shared";

// Figma WebReDesign "NAZR_Community_01_Editorial" (node 245:2000), 1440 x 850.
// Desktop values are row text positions are panel.
// Mobile follows "Community" heading, copy, the events photo and three thumbnails,
// each linking where its desktop row goes (if it has a link).

// Hidden for now: the "Explore community" button and the row arrows. Set to true to bring them back.
const SHOW_ACTIONS: boolean = false;

const ROWS = [
  {
    title: "COMMUNITY STORIES.",
    body: "Meet the women behind NAZR",
    mobileLabel: "Stories",
    // Not clickable for now. Set back to "/blog" to restore the link.
    href: null,
        image: "/images/home/community-image.png",
    imageAlt: "People talking together at a NAZR community event",
  },
  {
    title: "FIELD NOTES.",
    body: "Explore stories and perspectives",
    mobileLabel: "Field notes",
    href: "/resources",
        image: "/images/home/community3.png",
    // Decorative: the row title already says what the card is.
    imageAlt: "",
  },
  {
    title: "JOIN THE COMMUNITY.",
    body: "Be part of what comes next",
    mobileLabel: "Join us",
    href: "https://www.instagram.com/nazr_360/",
        image: "/images/community/Image Placeholder.png",
    // Decorative: the row title already says what the card is.
    imageAlt: "",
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

function RowLink({ href, className, children }: { href: string | null; className: string; children: React.ReactNode }) {
  if (!href) return <div className={className}>{children}</div>;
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
      className="relative w-full bg-[#111111] text-white px-4 py-12 md:p-0 md:h-[795px] scroll-mt-4"
    >
      <div className="md:absolute md:left-[72px] md:top-[72px] md:whitespace-nowrap">
        <p className="sec-eyebrow hidden md:block">THE NAZR ECOSYSTEM</p>
        <h2 className="sec-title">
          <span className="block md:inline text-white">MORE THAN TOOLS.</span>{" "}
          <span className="block md:inline text-[#E6007E] whitespace-nowrap">A COMMUNITY.</span>
        </h2>
        <p className="sec-sub text-[#BDBDBD]">
          NAZR is built with the women who use it. Come to an event, read their stories, or join us.
        </p>
      </div>

      {/* Featured: events (photo 72, 270, 720 x 390 + caption bar 720 x 116) */}
      <article className="group mt-[24.2px] flex flex-col md:mt-0 md:absolute md:left-[72px] md:top-[215px] md:w-[720px] md:h-[506px]">
        <div className="relative w-full h-[196px] rounded-[14px] overflow-hidden md:rounded-none md:h-[390px] bg-[#252525]">
          <Image
            src="/images/home/community-events.png"
            alt="Women's hands holding pink and silver On Me safety sprays at a NAZR community event"
            fill
            sizes="(max-width: 767px) 350px, 720px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
          <Link href="/events" aria-label="See upcoming events" className="md:hidden absolute inset-0" />
        </div>
        <div className="relative mt-3 flex justify-center md:mt-0 md:block md:bg-[#252525] md:h-[116px]">
          <div className="hidden md:block md:absolute md:left-[25px] md:top-[32px]">
            <p className={`translate-y-[0px] md:translate-y-[0px] ${INTER} m-0 text-[14px] leading-[20px] font-bold text-[#EC008C]`}>01 / EVENTS</p>
            <h3 className={`${ANTON} m-0 mt-[6px] text-[32px] leading-[44px] text-white md:text-[40px] md:leading-[46px] md:whitespace-nowrap`}>
              SHOW UP. CONNECT.
            </h3>
          </div>
          {SHOW_ACTIONS && (
            <Link
              href="/community"
              className={`${INTER} inline-flex h-[48px] w-full max-w-[230px] items-center justify-center gap-3 rounded-[4px] bg-[#E6007E] px-[18px] text-[16px] leading-[19px] font-semibold text-white transition-colors hover:bg-[#cc0070] md:absolute md:left-auto md:right-[24px] md:top-[51px] md:w-auto md:max-w-none`}
            >
              Explore community
              <LongArrow className="btn-arrow w-[24px] h-[18px] shrink-0" />
            </Link>
          )}
        </div>
      </article>

      {/* Rows: three equal rows filling the events card's height (270 to 776), so both columns end on one line. */}
      <ul className="list-none p-0 m-0 mt-3 grid grid-cols-3 gap-3 md:flex md:flex-col md:mt-0 md:absolute md:left-[816px] md:top-[215px] md:w-[552px] md:h-[506px] md:gap-[20px]">
        {ROWS.map((row) => (
          <li key={row.title} className="min-w-0 md:flex-1">
            <RowLink href={row.href} className={`${row.href ? "group " : ""}flex h-[84px] md:h-full`}>
              <h3 className="sr-only md:hidden">{row.title}</h3>
              <div className="relative shrink-0 w-full h-full rounded-[10px] overflow-hidden md:rounded-none md:w-[208px] bg-[#252525]">
                <Image src={row.image} alt={row.imageAlt} fill sizes="208px" className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08]" />
                <span className={`${INTER} absolute inset-x-0 bottom-0 bg-black/70 px-1 py-1 text-center text-[9px] font-semibold leading-3 text-white md:hidden`}>
                  {row.mobileLabel}{SHOW_ACTIONS && " →"}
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
                {SHOW_ACTIONS && (
                  <LongArrow className="absolute right-[16px] bottom-[14px] w-[24px] h-[18px] text-[#EC008C] transition-transform group-hover:translate-x-[3px] md:right-auto md:left-[299px] md:top-auto md:bottom-[20px]" />
                )}
              </div>
            </RowLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
