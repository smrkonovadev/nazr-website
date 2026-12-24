import Image, { getImageProps, zoomSizes } from "@/components/ui/ZoomImage";
import Link from "next/link";
import { Header } from "@/components/ui/Header";
import { ANTON, INTER, NazrLabel, SHOP_LINKS, SmallArrow } from "./shared";
import { HeroIntroStart } from "./HeroIntroStart";

// Figma WebReDesign "01_Header_and_Hero" (node 245:1426). Desktop positions are Figma px on the
// 1440 canvas. The nav itself is the shared Header.
const HERO_IMAGE = "/images/home/hero-photo.png";
// Mobile ("Homepage - Mobile", node 168:312) uses its own crop: 361 x 400, rounded, above the copy.
const HERO_IMAGE_MOBILE = "/images/home-mobile/hero.png";
const HERO_ALT =
  "Woman holding a drink sealed with a Sip Check anti-spiking sticker, with an On Me safety spray clipped to her handbag";

const STROKE = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function ShieldCheckIcon({ className }: { className: string }) {
  return (
  <svg viewBox="0 0 29.6 33.6" className={className} aria-hidden="true">
    <path {...STROKE} strokeWidth={1.6} d="M0.8 6.8L14.8 0.8L28.8 6.8V16.8C28.8 26.8 14.8 32.8 14.8 32.8C14.8 32.8 0.8 26.8 0.8 16.8V6.8Z" />
    <path {...STROKE} strokeWidth={1.6} d="M8.8 16.8L13.8 21.8L21.8 12.8" />
  </svg>
  );
}

function LightningIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 21.6 37.6" className={className} aria-hidden="true">
      <path {...STROKE} strokeWidth={1.6} d="M12.8 0.8L0.8 20.8H10.8L6.8 36.8L20.8 14.8H10.8L12.8 0.8Z" />
    </svg>
  );
}

function HeartIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 45.6 37.6" className={className} aria-hidden="true">
      <path
        {...STROKE}
        strokeWidth={1.6}
        d="M22.8 36.8C8.8 26.8 0.8 18.8 0.8 10.8C0.8 4.8 5.8 0.8 10.8 0.8C15.8 0.8 18.8 3.8 22.8 7.8C26.8 3.8 29.8 0.8 34.8 0.8C39.8 0.8 44.8 4.8 44.8 10.8C44.8 18.8 36.8 26.8 22.8 36.8Z"
      />
    </svg>
  );
}

// Desktop boxes are the Figma icon/text lefts and tops (section px).
const TRUST_ITEMS = [
  {
    line1: "Be Safe",
    line2: "Anywhere",
    Icon: ShieldCheckIcon,
    icon: "md:left-[78.2px] md:top-[630.2px] md:w-[29.6px] md:h-[33.6px]",
    mobileIcon: { src: "/images/home-mobile/badge-shield.svg", w: 18, h: 21 },
    text: "md:left-[126px]",
  },
  {
    line1: "Carry with",
    line2: "Confidence",
    Icon: LightningIcon,
    icon: "md:left-[276.2px] md:top-[630.2px] md:w-[21.6px] md:h-[37.6px]",
    mobileIcon: { src: "/images/home-mobile/badge-bolt.svg", w: 13, h: 22 },
    text: "md:left-[322.1px]",
  },
  {
    line1: "Designed",
    line2: "for You",
    Icon: HeartIcon,
    icon: "md:left-[474.3px] md:top-[628.2px] md:w-[45.6px] md:h-[37.6px]",
    mobileIcon: { src: "/images/home-mobile/badge-heart.svg", w: 24, h: 20 },
    text: "md:left-[538.7px]",
  },
] as const;

function HeroPicture() {
  const { props: desktop } = getImageProps({ src: HERO_IMAGE, alt: HERO_ALT, fill: true, sizes: zoomSizes("680px"), quality: 85 });
  const {
    props: { srcSet: mobileSrcSet, ...img },
  } = getImageProps({ src: HERO_IMAGE_MOBILE, alt: HERO_ALT, fill: true, sizes: zoomSizes("(max-width: 767px) 100vw, 680px"), quality: 85 });
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes={desktop.sizes} />
      <img
        {...img}
        alt={HERO_ALT}
        srcSet={mobileSrcSet}
        loading="eager"
        fetchPriority="high"
        className="object-cover object-[38%_25%] md:object-[45%_20%]"
      />
    </picture>
  );
}

export function HomeHero() {
  return (
      <section className="hero-intro relative w-full bg-[#111111] text-white overflow-hidden md:h-[820px]">
        <HeroIntroStart />
        {/* Site-wide nav (shared Header), laid over the hero on desktop */}
        <Header overlay />

        {/* Mobile: one padded column (image, then copy). Desktop: the wrapper dissolves. */}
        <div className="flex flex-col gap-4 px-4 pt-6 pb-10 md:contents">
        {/* ---------- Photo (desktop: Figma Mask group 680 x 740 at 760, 91, with fades) ---------- */}
        <div className="relative w-full h-[400px] rounded-[12px] overflow-hidden md:rounded-none md:overflow-visible md:absolute md:left-[760px] md:top-[90px] md:w-[680px] md:h-[740px]">
          <HeroPicture />
          <div className="hidden md:block absolute inset-y-0 left-0 w-[90px] bg-[linear-gradient(90deg,#111111_0%,rgba(17,17,17,0.55)_35%,rgba(17,17,17,0)_100%)]" />
          <div className="hidden md:block absolute inset-x-0 top-0 h-[60px] bg-[linear-gradient(180deg,rgba(17,17,17,0.7)_0%,rgba(17,17,17,0)_100%)]" />
          <div className="hidden md:block absolute inset-x-0 bottom-0 h-[140px] bg-[linear-gradient(180deg,rgba(17,17,17,0)_0%,#111111_100%)]" />
        </div>

        {/* ---------- Copy (desktop: every child is placed at its Figma position) ---------- */}
        <div className="hero-centre relative z-10 flex flex-col gap-4 md:block md:absolute md:inset-0 md:pointer-events-none">
          <p
            className={`translate-y-[0px] md:translate-y-[1px] hero-rise [--d:0ms] ${INTER} m-0 text-center md:text-left text-[14px] font-bold leading-none tracking-normal text-white md:absolute md:left-[78px] md:top-[212px]`}
          >
            SHOP • STYLE • STAY SAFE
          </p>
          <h1
            className={`hero-thud [--d:930ms] ${ANTON} uppercase m-0 text-center md:text-left text-[48px] leading-[1.05] whitespace-nowrap md:absolute md:left-[73px] md:top-[243px] md:text-[90px] md:leading-[94px] md:whitespace-nowrap`}
          >
            <span className="hero-rise [--d:0ms] block text-white">The world stares.</span>
            {/* Stomps down in pink once the first line is in, and the headline jolts as it lands (globals.css). */}
            <span className="hero-stare [--d:600ms] block w-fit mx-auto text-[#E6007E] md:mx-0 md:ml-[1px]">Stare back.</span>
          </h1>
          <p
            className={`hero-rise [--d:0ms] ${INTER} m-0 text-center md:text-left text-[16px] leading-[21px] text-[#E5E5E5] md:text-white/85 md:absolute md:left-[78px] md:top-[460px] md:leading-[22px] md:whitespace-nowrap`}
          >
            India&apos;s first safety ecosystem for the modern woman.
            <br className="hidden md:block" /> Designed for your commute, your nights out, and every move in between.
          </p>

          <div className="hero-fade [--d:0ms] pt-2 flex flex-col items-center gap-3 md:p-0 md:block md:pointer-events-auto">
            <a
              href={SHOP_LINKS.bundle}
              className={`${INTER} relative flex w-full items-center justify-center gap-2 h-[54px] bg-[#E6007E] hover:bg-[#cc0070] text-white text-[16px] leading-[19px] font-bold rounded-[4px] transition-colors md:text-[15px] md:leading-[18px] md:absolute md:left-[77px] md:top-[535px] md:w-[260px] md:h-[56px] md:px-6`}
            >
              <NazrLabel text="Shop NAZR" pop={false} />
            </a>
            <Link
              href="/nazrapp"
              aria-label="Get the NAZR safety app"
              className={`${INTER} group inline-flex items-center h-[32px] gap-2 text-white text-[14px] leading-[17px] font-bold md:h-auto md:items-start md:gap-[8.5px] md:text-[15px] md:leading-[18px] md:absolute md:left-[364.6px] md:top-[555px]`}
            >
              <span className="md:pb-[3px] md:border-b-[1.3px] md:border-white/60 md:group-hover:border-white transition-colors">
                Get the app
              </span>
              <SmallArrow strokeWidth={1.6} className="btn-arrow w-[12px] h-[10px] md:w-[13.6px] md:h-[11.6px] md:mt-[3.3px]" />
            </Link>
          </div>

          {/* Trust row: mobile flows, desktop places each icon and label at its Figma position */}
          <ul className={`hero-fade [--d:0ms] ${INTER} list-none p-0 m-0 pt-2 flex items-center justify-between md:hidden`}>
            {TRUST_ITEMS.map(({ line1, line2, mobileIcon }) => (
              <li key={line1} className="flex items-center gap-2">
                <Image src={mobileIcon.src} alt="" width={mobileIcon.w} height={mobileIcon.h} className="shrink-0" />
                <span className="text-[12px] leading-[1.3] text-[#E5E5E5]">
                  {line1}
                  <br />
                  {line2}
                </span>
              </li>
            ))}
          </ul>
          <ul className={`hero-fade [--d:0ms] ${INTER} hidden md:block list-none p-0 m-0`}>
            {TRUST_ITEMS.map(({ line1, line2, Icon, icon, text }) => (
              <li key={line1}>
                <Icon className={`absolute ${icon} text-white`} />
                <span className={`absolute ${text} top-[629px] text-[14px] leading-[1.3] text-[#E5E5E5] whitespace-nowrap`}>
                  {line1}
                  <br />
                  {line2}
                </span>
              </li>
            ))}
            <li aria-hidden="true" className="absolute left-[237px] top-[625px] w-px h-[46px] bg-white/30" />
            <li aria-hidden="true" className="absolute left-[447px] top-[625px] w-px h-[46px] bg-white/30" />
          </ul>
        </div>
        </div>
      </section>
  );
}
