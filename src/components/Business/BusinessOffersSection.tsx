import Image from "@/components/ui/ZoomImage";
import Link from "next/link";
import { ANTON, INTER } from "@/components/home/shared";

interface IncludeItem {
  lead?: string;
  text: string;
}

interface OfferCardData {
  number: string;
  title: string;
  mobileTitle?: string;
  /** Desktop title size: 24px on cards 01/02, 32px on cards 04/05 (Figma 986:45844 / 986:45884). */
  desktopTitleClass?: string;
  subtitle: string;
  mobileSubtitle?: string;
  description: string;
  includes: IncludeItem[];
  mobileBullets: string[];
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  imageBgClass?: string;
  imageObjectClass?: string;
  /** Taller source for the phone crop, where the desktop banner would show the product too small. */
  mobileImage?: string;
}

const TOP_CARDS: OfferCardData[] = [
  {
    number: "01",
    title: "SAFETY PRODUCTS",
    subtitle: "Safety, designed to be carried, gifted and loved.",
    mobileSubtitle: "Carried, gifted and loved.",
    description:
      "Compact, good-looking tools designed around how people really move through their day, so they live on the bag, not in a drawer. A gift your people actually use, and remember you by.",
    includes: [
      {
        lead: "On Me:",
        text: "a safety spray that clips onto a bag, ready in a second and easy to find at night as it glows in the dark.",
      },
      {
        lead: "Sip Check:",
        text: "seals that cover the glass to help prevent drink spiking. Guest packs or rolls for venues, with your branding.",
      },
      {
        lead: "Co-branded kits:",
        text: "for welcome packs, festive and corporate gifting, guest amenities and event giveaways.",
      },
    ],
    mobileBullets: [
      "On Me spray that glows in the dark",
      "Sip Check anti-spiking drink seals",
      "Co-branded gifting kits",
    ],
    ctaLabel: "Enquire About Products",
    ctaHref: "#book-a-demo",
    image: "/images/Business/Image Placeholder1.png",
    mobileImage: "/images/Business/mobile/offer-products.png",
    imageAlt: "On Me safety spray and Sip Check drink covers displayed on a white pedestal",
    imageBgClass: "bg-white",
    imageObjectClass: "object-contain",
  },
  {
    number: "02",
    title: "THE NAZR APP",
    subtitle: "Help, always one tap away.",
    description:
      "When a moment goes beyond what a tool can handle, or no one knows what to do next, the NAZR App steps in. It brings in the right people quickly, with everything they need to act.",
    includes: [
      {
        lead: "SOS:",
        text: "one tap sends a person's chosen contacts their live location and audio, and shows them the nearest help.",
      },
      {
        lead: "Shield Mode:",
        text: "watches over journeys and alerts their contacts if a check-in is missed.",
      },
      {
        lead: "Trusted Circle:",
        text: "up to five people who can follow along and step in, without needing the app.",
      },
    ],
    mobileBullets: [
      "SOS with live location and audio",
      "Shield Mode journey check-ins",
      "A Trusted Circle of up to five",
    ],
    ctaLabel: "Enquire About the App",
    ctaHref: "#book-a-demo",
    image: "/images/Business/Image Placeholder.png",
    imageAlt: "Hand holding a smartphone displaying Shield Mode and SOS controls in the NAZR App",
    imageBgClass: "bg-[#111111]",
    imageObjectClass: "object-cover",
  },
];

const FEATURED_CARD = {
  number: "03",
  badge: "PILOTS OPEN",
  title: "INSTITUTION LAYER AND PARTNER DASHBOARD",
  mobileTitle: "INSTITUTIONAL DASHBOARD",
  subtitle: "See your community's safety, and act on it.",
  description:
    "Know when someone in your care needs help, reach everyone in seconds, and pick up on concerns early, all from one dashboard.",
  bullets: [
    "Your own branded space in the NAZR App, with verified logins for your people.",
    "SOS alerts sent to your on-site team, as well as to the person's own contacts.",
    "Broadcasts, no-go zones, and anonymous concern and hazard reports, managed in one place.",
  ],
  mobileBullets: [
    "Branded app space, verified logins",
    "SOS alerts to your on-site team",
    "Broadcasts, zones, anonymous reports",
  ],
  ctaLabel: "Book a Demo",
  ctaHref: "#book-a-demo",
  image: "/images/Business/Image Placeholder2.png",
  imageAlt: "NAZR Partner Dashboard on a laptop and companion mobile alert screen",
};

const BOTTOM_CARDS: OfferCardData[] = [
  {
    number: "04",
    title: "SAFETY PROGRAMMES",
    desktopTitleClass: "md:text-[32px]",
    subtitle: "One partner for every layer of safety.",
    description:
      "Products, technology and education working together, so safety becomes part of your culture instead of a one-off event. We set it up, run it with you and review it with you.",
    includes: [
      { text: "The app, the dashboard, workshops and a programme review in one package." },
      { text: "Start with a pilot, then roll out in phases." },
      { text: "Parent sessions and a Safety Partner Certificate in annual programmes." },
    ],
    mobileBullets: [
      "App, dashboard, workshops and review",
      "Pilot first, then a phased roll-out",
    ],
    ctaLabel: "Enquire About Programmes",
    ctaHref: "#book-a-demo",
    image: "/images/Business/Image Placeholder3.png",
    imageAlt: "Woman holding a phone running the NAZR SOS interface in a crowded venue",
    imageBgClass: "bg-[#111111]",
    imageObjectClass: "object-cover",
  },
  {
    number: "05",
    title: "WORKSHOPS AND SESSIONS",
    mobileTitle: "WORKPLACE & VENUE WORKSHOPS",
    desktopTitleClass: "md:text-[32px]",
    subtitle: "Confidence that lasts longer than the session.",
    mobileSubtitle: "Confidence that outlasts the session.",
    description:
      "Interactive, game-based sessions, not lectures, that turn awareness into instinct. They're designed with psychologists and legal experts, and led by NAZR's own team.",
    includes: [
      { text: "Safety awareness workshops for students and teams." },
      { text: "Self-defence sessions with our partner coaches." },
      { text: "Sessions for parents and staff." },
    ],
    mobileBullets: [
      "Game-based awareness workshops",
      "Self-defence with partner coaches",
      "Sessions for parents and staff",
    ],
    ctaLabel: "Enquire About Workshops",
    ctaHref: "#book-a-demo",
    image: "/images/Business/Image Placeholder4.png",
    imageAlt: "Participants engaging in an on-ground NAZR self-defence and safety workshop",
    imageBgClass: "bg-[#111111]",
    imageObjectClass: "object-cover",
  },
];

function PinkCtaButton({
  href,
  label,
  minWidth = false,
  fullWidthMobile = false,
}: {
  href: string;
  label: string;
  minWidth?: boolean;
  fullWidthMobile?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`${INTER} inline-flex items-center justify-center gap-[6px] md:gap-[10px] ${
        fullWidthMobile ? "w-full md:w-auto" : "w-fit"
      } ${
        minWidth ? "md:min-w-[251px]" : ""
      } h-[46px] py-[14px] px-[20px] rounded-[4px] bg-[#E6007E] md:h-[50px] md:pt-[16px] md:pr-[24px] md:pb-[16px] md:pl-[28px] md:bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold text-[15px] leading-[1.2] tracking-[0] transition-colors opacity-100 whitespace-nowrap`}
    >
      <span>{label}</span>
      <Image
        src="/images/Business/ArrowRight.svg"
        alt=""
        width={16}
        height={16}
        className="w-[16px] h-[16px] shrink-0"
      />
    </Link>
  );
}

function OfferCard({
  card,
  desktopHeightClass,
}: {
  card: OfferCardData;
  desktopHeightClass: string;
}) {
  return (
    <article
      className={`group bg-white rounded-[16px] md:rounded-[20px] opacity-100 overflow-hidden flex flex-col w-full md:w-[588px] ${desktopHeightClass}`}
    >
      {/* Top Media */}
      <div
        className={`relative w-full h-[180px] md:w-[588px] md:h-[240px] shrink-0 overflow-hidden ${
          card.imageBgClass ?? "bg-white"
        }`}
      >
        <Image
          src={card.image}
          alt={card.imageAlt}
          fill
          sizes="(max-width: 767px) 100vw, 588px"
          className={`${card.imageObjectClass ?? "object-cover"} transition-transform duration-500 ease-out group-hover:scale-[1.06] ${card.mobileImage ? "max-md:hidden" : ""}`}
        />
        {card.mobileImage && (
          <Image src={card.mobileImage} alt={card.imageAlt} fill sizes="100vw" className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06] md:hidden" />
        )}
      </div>

      {/* Card Content */}
      <div className="flex-1 flex flex-col p-[20px] gap-[8px] md:gap-[12px] md:px-[32px] md:pt-[28px] md:pb-[32px]">
        <span
          className={`${INTER} text-[15px] font-semibold leading-[1.2] tracking-normal text-[#E6007E] md:text-[#EC008C]`}
        >
          {card.number}
        </span>

        <h3
          className={`${ANTON} m-0 font-normal text-[24px] ${card.desktopTitleClass ?? ""} leading-[1.1] md:leading-[1] tracking-[0] uppercase text-[#111111]`}
        >
          {card.mobileTitle ? (
            <>
              <span className="md:hidden">{card.mobileTitle}</span>
              <span className="hidden md:inline">{card.title}</span>
            </>
          ) : (
            card.title
          )}
        </h3>

        <p
          className={`${INTER} m-0 font-semibold text-[16px] leading-[1.4] tracking-[0] text-[#E6007E] md:text-[#EC008C]`}
        >
          {card.mobileSubtitle ? (
            <>
              <span className="md:hidden">{card.mobileSubtitle}</span>
              <span className="hidden md:inline">{card.subtitle}</span>
            </>
          ) : (
            card.subtitle
          )}
        </p>

        {/* Mobile Bullet List */}
        <ul
          className={`${INTER} md:hidden list-disc pl-4 m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#111111CC]`}
        >
          {card.mobileBullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        {/* Desktop Copy & Full Includes */}
        <p
          className={`${INTER} hidden md:block m-0 font-normal text-[16px] leading-[1.55] md:leading-[22px] tracking-[0] text-[#5C5C5C]`}
        >
          {card.description}
        </p>

        <span aria-hidden="true" className="hidden md:block w-full h-px bg-[#E2E2E2]" />

        <p
          className={`${INTER} hidden md:block m-0 font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#111111]`}
        >
          INCLUDES
        </p>

        <ul
          className={`${INTER} hidden md:block list-none p-0 m-0 md:-mr-[8px] space-y-[6px] font-normal text-[14px] leading-[1.55] tracking-[0] text-[#111111]`}
        >
          {card.includes.map((item, idx) => (
            <li key={idx} className="before:content-['•'] before:mr-[8px]">
              {item.lead ? (
                <>
                  <strong className="font-normal">{item.lead}</strong>{" "}
                  {item.text}
                </>
              ) : (
                item.text
              )}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-3 md:mt-0 md:pt-4">
          <PinkCtaButton href={card.ctaHref} label={card.ctaLabel} />
        </div>
      </div>
    </article>
  );
}

export function BusinessOffersSection() {
  return (
    <section
      aria-labelledby="what-we-offer-heading"
      className="w-full bg-[#F5F5F5] text-[#111111] opacity-100 px-[16px] py-12 flex flex-col gap-6 md:w-[1440px] md:p-[120px] md:gap-[56px]"
    >
      {/* ---------- Row 1: Section Header & Right Intro Copy (Figma 986:45832 desktop / 986:45012 mobile) ---------- */}
      <div className="flex flex-col items-center text-center gap-[16px] md:w-[1200px] md:h-[178px] md:text-left md:flex-row md:items-end md:justify-between md:gap-[64px]">
        <div className="flex flex-col items-center gap-[16px] md:items-start md:gap-[20px] md:flex-1">
          <p
            className={`translate-y-[0px] md:translate-y-[4px] ${INTER} m-0 flex items-center gap-[12px] text-[14px] font-medium md:font-semibold leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] md:text-[#EC008C]`}
          >
            <span aria-hidden="true" className="block w-7 h-[2px] bg-[#E6007E] md:bg-[#EC008C]" />
            WHAT WE OFFER
          </p>

          <h2
            id="what-we-offer-heading"
            className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] tracking-[0] uppercase text-[#111111] md:text-[64px] md:leading-[72px]`}
          >
            EVERYTHING WE BUILD FOR{" "}
            <br className="hidden md:block" />
            ORGANISATIONS.
          </h2>
        </div>

        <p
          className={`${INTER} md:hidden m-0 font-normal text-[16px] leading-[22px] md:leading-[1.55] tracking-[0] text-[#111111A3]`}
        >
          Made to order. Pick one piece, combine a few, or plug in the whole ecosystem.
        </p>

        <p
          className={`${INTER} hidden md:block m-0 font-normal text-[16px] leading-[1.6] md:leading-[22px] tracking-[0] text-[#5C5C5C] md:w-[460px] md:shrink-0`}
        >
          Every NAZR partnership is made to order. Pick the pieces that fit, combine a
          few, or plug in the whole ecosystem. We shape each plan around your people,
          your space and your budget.
        </p>
      </div>

      {/* ---------- Row 2: Cards 01 & 02 (Figma 986:45837) ---------- */}
      <div className="grid grid-cols-1 gap-[12px] md:gap-[24px] md:w-[1200px] md:min-h-[751px] md:grid-cols-2">
        {TOP_CARDS.map((card) => (
          <OfferCard key={card.number} card={card} desktopHeightClass="md:min-h-[751px]" />
        ))}
      </div>

      {/* ---------- Row 3: Card 03 (Featured Institution Layer, Figma 986:45866 / mobile 986:45041) ---------- */}
      <article className="group -mt-3 md:mt-0 w-full min-h-[454px] md:min-h-0 rounded-[16px] md:rounded-[24px] border-2 border-[#E6007E] md:border-[#EC008C] bg-[#111111] text-white opacity-100 overflow-hidden flex flex-col md:w-[1200px] md:h-[464px] md:flex-row">
        {/* Left Image (560 x 460 inside 2px border) */}
        <div className="relative w-full h-[180px] md:w-[560px] md:h-[460px] shrink-0 overflow-hidden bg-[#111111]">
          <Image
            src={FEATURED_CARD.image}
            alt={FEATURED_CARD.imageAlt}
            fill
            sizes="(max-width: 767px) 100vw, 560px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
        </div>

        {/* Right Details (636 x 431, top-aligned) */}
        <div className="flex-1 flex flex-col justify-center p-[20px] gap-[8px] md:w-[636px] md:justify-start md:py-[44px] md:px-[48px] md:gap-[14px] opacity-100">
          <div className="flex items-center gap-[12px]">
            <span
              className={`${INTER} text-[15px] font-semibold leading-[1.2] tracking-normal text-[#E6007E] md:text-[#EC008C]`}
            >
              {FEATURED_CARD.number}
            </span>
            <span
              className={`${INTER} inline-flex items-center justify-center w-fit md:w-[122px] h-[28px] py-[6px] px-[12px] rounded-[999px] border border-[#E6007E] md:border-[#EC008C] opacity-100 font-medium md:font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] md:text-[#EC008C] whitespace-nowrap`}
            >
              {FEATURED_CARD.badge}
            </span>
          </div>

          <h3
            className={`${ANTON} m-0 font-normal text-[24px] md:text-[32px] leading-[1.1] md:leading-[1] tracking-[0] uppercase text-white`}
          >
            <span className="md:hidden">{FEATURED_CARD.mobileTitle}</span>
            <span className="hidden md:inline">{FEATURED_CARD.title}</span>
          </h3>

          <p
            className={`${INTER} m-0 font-semibold text-[16px] leading-[1.4] tracking-[0] text-[#E6007E] md:text-[#EC008C]`}
          >
            {FEATURED_CARD.subtitle}
          </p>

          <ul
            className={`${INTER} md:hidden list-disc pl-4 m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#FFFFFFE0]`}
          >
            {FEATURED_CARD.mobileBullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>

          <p
            className={`${INTER} hidden md:block m-0 font-normal text-[16px] leading-[1.55] md:leading-[22px] tracking-[0] text-[#BDBDBD]`}
          >
            {FEATURED_CARD.description}
          </p>

          <ul
            className={`${INTER} hidden md:block list-none p-0 m-0 md:-mr-[16px] font-normal text-[14px] leading-[1.55] tracking-[0] text-white`}
          >
            {FEATURED_CARD.bullets.map((bullet) => (
              <li key={bullet} className="before:content-['•'] before:mr-[8px]">{bullet}</li>
            ))}
          </ul>

          <div className="mt-auto pt-3 md:mt-0 md:pt-0">
            <PinkCtaButton
              href={FEATURED_CARD.ctaHref}
              label={FEATURED_CARD.ctaLabel}
              minWidth={false}
            />
          </div>
        </div>
      </article>

      {/* ---------- Row 4: Cards 04 & 05 (Figma 986:45877) ---------- */}
      <div className="-mt-3 md:mt-0 grid grid-cols-1 gap-[12px] md:gap-[24px] md:w-[1200px] md:grid-cols-2">
        {BOTTOM_CARDS.map((card) => (
          <OfferCard key={card.number} card={card} desktopHeightClass="md:min-h-[715px]" />
        ))}
      </div>

      {/* ---------- Bottom Prompt & CTA (Figma 986:45906 / mobile 986:45076) ---------- */}
      <div className="w-full rounded-[14px] bg-white p-[20px] flex flex-col items-stretch gap-3 md:w-[1200px] md:rounded-none md:bg-transparent md:p-0 md:flex-row md:items-center md:justify-center md:gap-6">
        <p
          className={`${INTER} md:hidden m-0 font-semibold text-[16px] leading-[1.4] tracking-[0] text-[#111111] text-center`}
        >
          Not sure where to start? We&apos;ll <br className="block md:hidden"/>recommend the right mix.
        </p>
        <p
          className={`${INTER} hidden md:block m-0 font-semibold text-[18px] leading-[1.4] md:leading-[22px] tracking-[0] text-[#111111] text-center`}
        >
          Not sure where to start? Tell us about your organisation and we&apos;ll recommend
          the right mix.
        </p>
        <PinkCtaButton
          href="#book-a-demo"
          label="Book a Demo"
          minWidth={false}
          fullWidthMobile
        />
      </div>
    </section>
  );
}
