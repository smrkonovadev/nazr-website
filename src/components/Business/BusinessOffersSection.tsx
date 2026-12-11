import Image from "next/image";
import Link from "next/link";
import { ANTON, INTER } from "@/components/home/shared";
import { MOBILE_ASSETS, MobileButton, MobileSectionHeader } from "./BusinessMobile";

interface IncludeItem {
  lead?: string;
  text: string;
}

interface OfferCardData {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  includes: IncludeItem[];
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  imageBgClass?: string;
  imageObjectClass?: string;
}

const TOP_CARDS: OfferCardData[] = [
  {
    number: "01",
    title: "SAFETY PRODUCTS",
    subtitle: "Safety, designed to be carried, gifted and loved.",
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
    ctaLabel: "Enquire About Products",
    ctaHref: "/support",
    image: "/images/Business/Image Placeholder1.png",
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
    ctaLabel: "Enquire About the App",
    ctaHref: "/support",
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
  subtitle: "See your community's safety, and act on it.",
  description:
    "Know when someone in your care needs help, reach everyone in seconds, and pick up on concerns early, all from one dashboard.",
  bullets: [
    "Your own branded space in the NAZR App, with verified logins for your people.",
    "SOS alerts sent to your on-site team, as well as to the person's own contacts.",
    "Broadcasts, no-go zones, and anonymous concern and hazard reports, managed in one place.",
  ],
  ctaLabel: "Book a Demo",
  ctaHref: "/support",
  image: "/images/Business/Image Placeholder2.png",
  imageAlt: "NAZR Partner Dashboard on a laptop and companion mobile alert screen",
};

const BOTTOM_CARDS: OfferCardData[] = [
  {
    number: "04",
    title: "SAFETY PROGRAMMES",
    subtitle: "One partner for every layer of safety.",
    description:
      "Products, technology and education working together, so safety becomes part of your culture instead of a one-off event. We set it up, run it with you and review it with you.",
    includes: [
      { text: "The app, the dashboard, workshops and a programme review in one package." },
      { text: "Start with a pilot, then roll out in phases." },
      { text: "Parent sessions and a Safety Partner Certificate in annual programmes." },
    ],
    ctaLabel: "Enquire About Programmes",
    ctaHref: "/support",
    image: "/images/Business/Image Placeholder3.png",
    imageAlt: "Woman holding a phone running the NAZR SOS interface in a crowded venue",
    imageBgClass: "bg-[#111111]",
    imageObjectClass: "object-cover",
  },
  {
    number: "05",
    title: "WORKSHOPS AND SESSIONS",
    subtitle: "Confidence that lasts longer than the session.",
    description:
      "Interactive, game-based sessions, not lectures, that turn awareness into instinct. They're designed with psychologists and legal experts, and led by NAZR's own team.",
    includes: [
      { text: "Safety awareness workshops for students and teams." },
      { text: "Self-defence sessions with our partner coaches." },
      { text: "Sessions for parents and staff." },
    ],
    ctaLabel: "Enquire About Workshops",
    ctaHref: "/support",
    image: "/images/Business/Image Placeholder4.png",
    imageAlt: "Participants engaging in an on-ground NAZR self-defence and safety workshop",
    imageBgClass: "bg-[#111111]",
    imageObjectClass: "object-cover",
  },
];

function PinkCtaButton({
  href,
  label,
  minWidth = true,
}: {
  href: string;
  label: string;
  minWidth?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`${INTER} inline-flex items-center justify-center gap-[10px] ${
        minWidth ? "md:min-w-[251px]" : ""
      } h-[50px] pt-[16px] pr-[24px] pb-[16px] pl-[28px] rounded-[999px] bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold text-[15px] leading-[1.2] tracking-[0] transition-colors opacity-100 whitespace-nowrap`}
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
      className={`bg-white rounded-[20px] opacity-100 overflow-hidden flex flex-col w-full md:w-[588px] ${desktopHeightClass}`}
    >
      {/* Top Media */}
      <div
        className={`relative w-full h-[210px] md:w-[588px] md:h-[240px] shrink-0 overflow-hidden ${
          card.imageBgClass ?? "bg-white"
        }`}
      >
        <Image
          src={card.image}
          alt={card.imageAlt}
          fill
          sizes="(max-width: 767px) 100vw, 588px"
          className={card.imageObjectClass ?? "object-cover"}
        />
      </div>

      {/* Card Content */}
      <div className="flex-1 flex flex-col p-6 md:px-[36px] md:pt-[28px] md:pb-[32px]">
        <span
          className={`${INTER} font-semibold text-[15px] leading-[1.2] tracking-[0] text-[#EC008C]`}
        >
          {card.number}
        </span>

        <h3
          className={`${ANTON} m-0 mt-2 font-normal text-[24px] leading-[1] tracking-[0] uppercase text-[#111111]`}
        >
          {card.title}
        </h3>

        <p
          className={`${INTER} m-0 mt-2 font-semibold text-[18px] leading-[1.4] tracking-[0] text-[#EC008C]`}
        >
          {card.subtitle}
        </p>

        <p
          className={`${INTER} m-0 mt-3 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#4A4A4A]`}
        >
          {card.description}
        </p>

        <p
          className={`${INTER} m-0 mt-5 font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#111111]`}
        >
          INCLUDES
        </p>

        <ul
          className={`${INTER} list-disc pl-5 m-0 mt-2.5 space-y-2 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#333333]`}
        >
          {card.includes.map((item, idx) => (
            <li key={idx}>
              {item.lead ? (
                <>
                  <strong className="font-semibold text-[#111111]">{item.lead}</strong>{" "}
                  {item.text}
                </>
              ) : (
                item.text
              )}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <PinkCtaButton href={card.ctaHref} label={card.ctaLabel} />
        </div>
      </div>
    </article>
  );
}

// ---------- Mobile (Figma "02 Solutions", node 426:15851) ----------

interface MobileOfferCard {
  number: string;
  title: string;
  subtitle: string;
  bullets: string[];
  ctaLabel: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

const MOBILE_OFFER_CARDS: MobileOfferCard[] = [
  {
    number: "01",
    title: "Safety Products",
    subtitle: "Carried, gifted and loved.",
    bullets: [
      "On Me spray that glows in the dark",
      "Sip Check anti-spiking drink seals",
      "Co-branded gifting kits",
    ],
    ctaLabel: "Enquire About Products",
    image: `${MOBILE_ASSETS}/offer-products.png`,
    imageAlt: "Sip Check drink seals and the On Me safety spray",
  },
  {
    number: "02",
    title: "The NAZR App",
    subtitle: "Help, always one tap away.",
    bullets: [
      "SOS with live location and audio",
      "Shield Mode journey check-ins",
      "A Trusted Circle of up to five",
    ],
    ctaLabel: "Enquire About the App",
    image: `${MOBILE_ASSETS}/offer-app.png`,
    imageAlt: "Hand holding a phone running the NAZR App",
  },
  {
    number: "03",
    title: "Institutional Dashboard",
    subtitle: "See your community's safety, and act on it.",
    bullets: [
      "Branded app space, verified logins",
      "SOS alerts to your on-site team",
      "Broadcasts, zones, anonymous reports",
    ],
    ctaLabel: "Book a Demo",
    image: `${MOBILE_ASSETS}/offer-dashboard.png`,
    imageAlt: "NAZR Partner Dashboard on a laptop with the companion phone app",
    featured: true,
  },
  {
    number: "04",
    title: "Safety Programmes",
    subtitle: "One partner for every layer of safety.",
    bullets: ["App, dashboard, workshops and review", "Pilot first, then a phased roll-out"],
    ctaLabel: "Enquire About Programmes",
    image: `${MOBILE_ASSETS}/offer-programmes.png`,
    imageAlt: "Woman holding a phone running the NAZR SOS screen in a crowded venue",
  },
  {
    number: "05",
    title: "Workplace & Venue Workshops",
    subtitle: "Confidence that outlasts the session.",
    bullets: [
      "Game-based awareness workshops",
      "Self-defence with partner coaches",
      "Sessions for parents and staff",
    ],
    ctaLabel: "Enquire About Workshops",
    image: `${MOBILE_ASSETS}/offer-workshops.png`,
    imageAlt: "Participants at an on-ground NAZR self-defence session",
  },
];

function OffersMobile() {
  return (
    <div className="md:hidden flex flex-col gap-6">
      <MobileSectionHeader
        eyebrow="What We Offer"
        title="Everything we build for organisations."
        intro="Made to order. Pick one piece, combine a few, or plug in the whole ecosystem."
      />

      <div className="flex flex-col gap-3">
        {MOBILE_OFFER_CARDS.map((card) => (
          <article
            key={card.number}
            className={`flex flex-col overflow-hidden rounded-[16px] ${
              card.featured ? "bg-[#111111] border-2 border-[#E6007E]" : "bg-white"
            }`}
          >
            <div className="relative w-full h-[180px] shrink-0">
              <Image src={card.image} alt={card.imageAlt} fill sizes="358px" className="object-cover" />
            </div>

            <div className={`${INTER} flex flex-col items-start gap-2 p-5`}>
              <div className="flex items-center gap-3">
                <span className="font-semibold text-[15px] leading-[1.2] text-[#E6007E]">{card.number}</span>
                {card.featured && (
                  <span className="rounded-[999px] border border-[#E6007E] px-3 py-1.5 font-medium text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] whitespace-nowrap">
                    Pilots open
                  </span>
                )}
              </div>
              <h3
                className={`${ANTON} m-0 w-full text-[24px] leading-[1.1] uppercase ${
                  card.featured ? "text-white" : "text-[#111111]"
                }`}
              >
                {card.title}
              </h3>
              <p className="m-0 w-full font-semibold text-[14px] leading-[1.4] text-[#E6007E]">{card.subtitle}</p>
              <ul
                className={`list-none m-0 p-0 w-full text-[14px] leading-[1.55] ${
                  card.featured ? "text-white/88" : "text-[#111111]/80"
                }`}
              >
                {card.bullets.map((bullet) => (
                  <li key={bullet} className="whitespace-pre-wrap">{`•  ${bullet}`}</li>
                ))}
              </ul>
              <span aria-hidden="true" className="block h-1" />
              <MobileButton href="/support" size="md" fullWidth={false}>
                {card.ctaLabel}
              </MobileButton>
            </div>
          </article>
        ))}
      </div>

      <div className="flex flex-col gap-3 rounded-[14px] bg-white p-5">
        <p className={`${INTER} m-0 font-semibold text-[16px] leading-[1.4] text-[#111111]`}>
          Not sure where to start? We&apos;ll recommend the right mix.
        </p>
        <MobileButton href="/support" size="md">
          Book a Demo
        </MobileButton>
      </div>
    </div>
  );
}

export function BusinessOffersSection() {
  return (
    <section
      id="what-we-offer"
      aria-labelledby="what-we-offer-heading"
      className="w-full bg-[#F5F5F5] text-[#111111] opacity-100 px-4 py-12 flex flex-col gap-10 md:w-[1440px] md:min-h-[2604px] md:p-[120px] md:gap-[56px]"
    >
      <OffersMobile />

      {/* ---------- Row 1: Section Header & Right Intro Copy ---------- */}
      <div className="max-md:hidden flex flex-col gap-5 md:w-[1200px] md:h-[178px] md:flex-row md:items-start md:justify-between md:gap-[64px]">
        <div className="flex flex-col items-start md:flex-1">
          <p
            className={`${INTER} m-0 mb-3 flex items-center gap-3 font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
          >
            <span aria-hidden="true" className="block w-7 h-[2px] bg-[#EC008C]" />
            WHAT WE OFFER
          </p>

          <h2
            id="what-we-offer-heading"
            className={`${ANTON} m-0 font-normal text-[40px] leading-[1.1] tracking-[0] uppercase text-[#111111] md:text-[64px] md:leading-[72px]`}
          >
            EVERYTHING WE BUILD FOR
            <br />
            ORGANISATIONS.
          </h2>
        </div>

        <p
          className={`${INTER} m-0 font-normal text-[15px] md:text-[16px] leading-[1.6] tracking-[0] text-[#4A4A4A] md:w-[440px] md:shrink-0 md:pt-[28px]`}
        >
          Every NAZR partnership is made to order. Pick the pieces that fit, combine a
          few, or plug in the whole ecosystem. We shape each plan around your people,
          your space and your budget.
        </p>
      </div>

      {/* ---------- Row 2: Cards 01 & 02 ---------- */}
      <div className="max-md:hidden grid grid-cols-1 gap-6 md:w-[1200px] md:h-[742px] md:grid-cols-2 md:gap-[24px]">
        {TOP_CARDS.map((card) => (
          <OfferCard key={card.number} card={card} desktopHeightClass="md:h-[742px]" />
        ))}
      </div>

      {/* ---------- Row 3: Card 03 (Featured Institution Layer) ---------- */}
      <article className="max-md:hidden w-full rounded-[24px] border-2 border-[#EC008C] bg-[#161616] text-white opacity-100 overflow-hidden flex flex-col md:w-[1200px] md:h-[464px] md:flex-row">
        {/* Left Image (560 x 460 inside 2px border) */}
        <div className="relative w-full h-[250px] md:w-[560px] md:h-[460px] shrink-0 overflow-hidden bg-[#111111]">
          <Image
            src={FEATURED_CARD.image}
            alt={FEATURED_CARD.imageAlt}
            fill
            sizes="(max-width: 767px) 100vw, 560px"
            className="object-cover"
          />
        </div>

        {/* Right Details (636 x 425) */}
        <div className="flex-1 flex flex-col justify-center p-6 gap-[14px] md:w-[636px] md:h-[425px] md:my-auto md:py-[44px] md:px-[48px] opacity-100">
          <div className="flex items-center gap-3">
            <span
              className={`${INTER} font-semibold text-[15px] leading-[1.2] tracking-[0] text-[#EC008C]`}
            >
              {FEATURED_CARD.number}
            </span>
            <span
              className={`${INTER} inline-flex items-center justify-center w-[122px] h-[28px] py-[6px] px-[12px] rounded-[999px] border border-[#EC008C]/70 bg-[#EC008C]/10 opacity-100 font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C] whitespace-nowrap`}
            >
              {FEATURED_CARD.badge}
            </span>
          </div>

          <h3
            className={`${ANTON} m-0 font-normal text-[28px] md:text-[32px] leading-[1] tracking-[0] uppercase text-white`}
          >
            {FEATURED_CARD.title}
          </h3>

          <p
            className={`${INTER} m-0 font-semibold text-[18px] leading-[1.4] tracking-[0] text-[#EC008C]`}
          >
            {FEATURED_CARD.subtitle}
          </p>

          <p
            className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#D4D4D4]`}
          >
            {FEATURED_CARD.description}
          </p>

          <ul
            className={`${INTER} list-disc pl-5 m-0 space-y-1.5 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#E5E5E5]`}
          >
            {FEATURED_CARD.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>

          <div className="pt-2">
            <PinkCtaButton
              href={FEATURED_CARD.ctaHref}
              label={FEATURED_CARD.ctaLabel}
              minWidth={false}
            />
          </div>
        </div>
      </article>

      {/* ---------- Row 4: Cards 04 & 05 ---------- */}
      <div className="max-md:hidden grid grid-cols-1 gap-6 md:w-[1200px] md:grid-cols-2 md:gap-[24px]">
        {BOTTOM_CARDS.map((card) => (
          <OfferCard key={card.number} card={card} desktopHeightClass="md:min-h-[670px]" />
        ))}
      </div>

      {/* ---------- Bottom Prompt & CTA ---------- */}
      <div className="max-md:hidden flex flex-col items-center justify-center gap-4 pt-2 md:w-[1200px] md:flex-row md:gap-6">
        <p
          className={`${INTER} m-0 font-semibold text-[16px] md:text-[18px] leading-[1.4] tracking-[0] text-[#111111] text-center`}
        >
          Not sure where to start? Tell us about your organisation and we&apos;ll recommend
          the right mix.
        </p>
        <PinkCtaButton href="/support" label="Book a Demo" minWidth={false} />
      </div>
    </section>
  );
}
