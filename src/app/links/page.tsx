import type { Metadata } from "next";
import Image from "next/image";
import "./linktree-fonts.css";
import { AppStoreLink } from "@/components/linktree/AppStoreLink";
import { ShareButton } from "@/components/linktree/ShareButton";

/*
 * Link-in-bio page (Figma "Mobile / Link in bio 5A").
 *
 * This is the destination for the single link in the Instagram / LinkedIn / WhatsApp bios, so it is
 * designed at 390px and stays that width on desktop rather than stretching: the product tiles place
 * their renders inside a fixed 174px card, and the whole point of the page is the phone view.
 *
 * Every <Image> here is `unoptimized` on purpose. Vercel's image optimizer is over its quota on
 * this project: /_next/image answers 402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED, which broke
 * every raster image on this page in production while the raw files in /public served fine. Older
 * pages still look right only because their optimized variants were cached before the limit hit.
 * `unoptimized` serves the file straight from /public and keeps the page working regardless.
 * Drop it once image optimization is paid for or the quota resets -- but check /links in
 * production after you do, not just locally, where the optimizer always works.
 */

const TITLE = "NAZR — Prepared, not paranoid.";
const DESCRIPTION =
  "India's first safety ecosystem for the modern woman. A safety spray, a drink sticker and an app, made to go with you.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/links" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.nazrco.in/links",
    siteName: "NAZR",
    locale: "en_IN",
    type: "website",
  },
};

const BLACK = "#111111";
const PINK = "#E6007E";
const CHARCOAL = "#252525";
const PALE_PINK = "#F3CFDD";
const LILAC = "#EEDDFF";

/**
 * Secondary link tile: Anton label on charcoal, with the arrow on the right.
 * `label` takes a node so a tile can force its line break the way the design does.
 */
function LinkTile({ href, label }: { href: string; label: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-[68px] min-w-0 flex-1 items-center justify-between rounded-[12px] px-[14px] transition-transform duration-200 active:scale-[0.98] md:hover:scale-[1.02]"
      style={{ backgroundColor: CHARCOAL }}
    >
      <span className="min-w-0 flex-1 text-left font-anton font-normal text-[20px] leading-[23px] break-words text-white uppercase">
        {label}
      </span>
      <Arrow />
    </a>
  );
}

/** The arrow glyph is a flat two-stroke SVG exported from the design; it is never recoloured. */
function Arrow() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/linktree/arrow.svg" alt="" aria-hidden="true" width={20} height={20} className="block shrink-0" />
  );
}

/** Name + price on one row, with a one-line description under it. */
function ProductCaption({
  name,
  price,
  description,
  dark,
}: {
  name: string;
  price: string;
  description: string;
  dark?: boolean;
}) {
  return (
    <div
      className="flex w-full shrink-0 flex-col items-start px-[14px] pb-[12px] text-left whitespace-nowrap"
      style={{ color: dark ? "#FFFFFF" : BLACK }}
    >
      <div className="flex w-full shrink-0 items-center justify-between">
        <p className="shrink-0 font-anton font-normal text-[20px] leading-[30px] uppercase">{name}</p>
        <p className="shrink-0 font-inter-linktree text-[16px] leading-[24px] font-bold">{price}</p>
      </div>
      <p className="shrink-0 font-inter-linktree text-[13px] leading-[18px] font-normal">{description}</p>
    </div>
  );
}

const PRODUCT_CARD =
  "flex h-[206px] min-w-0 flex-1 flex-col items-start justify-between overflow-clip rounded-[12px] transition-transform duration-200 active:scale-[0.98] md:hover:scale-[1.02]";

const SOCIALS = [
  { href: "https://www.instagram.com/nazr_360/", icon: "/linktree/instagram.svg", label: "Instagram" },
  { href: "https://www.linkedin.com/company/nazrco/", icon: "/linktree/linkedin.svg", label: "LinkedIn" },
  { href: "https://wa.me/917208940212", icon: "/linktree/whatsapp.svg", label: "WhatsApp" },
];

export default function LinksPage() {
  return (
    // data-no-btn opts this whole page out of the site-wide button typography that ButtonArrows
    // applies (globals.css "Buttons, site-wide"): it tags any filled 28-80px link whose label fits
    // on one line with data-btn, which restyles the label to Inter 16px/19px medium. That hit the
    // "Contact us" tile and the "Share" button -- the only two here short enough not to wrap -- and
    // overrode the Anton 20/23 and Inter SemiBold 14/20 this design calls for.
    <main data-no-btn className="flex min-h-screen w-full justify-center" style={{ backgroundColor: BLACK }}>
      <div className="flex w-full max-w-[390px] flex-col items-start" style={{ backgroundColor: BLACK }}>
        {/* ---------------- Header ---------------- */}
        <header className="flex w-full shrink-0 flex-col items-start overflow-clip">
          <div className="flex w-full shrink-0 items-center justify-between px-[16px] pt-[20px] pb-[16px]">
            <div className="relative h-[40px] w-[132px] shrink-0">
              <Image
                src="/linktree/nazr-logo.png"
                alt="NAZR"
                fill
                unoptimized
                priority
                sizes="132px"
                className="object-cover"
              />
            </div>
            <ShareButton />
          </div>

          <div className="flex w-full shrink-0 flex-col items-start gap-[8px] px-[16px] pb-[20px] text-white">
            <h1 className="w-full shrink-0 font-anton font-normal text-[34px] leading-[40px] break-words uppercase">
              <span>Prepared, </span>
              <span style={{ color: PINK }}>not paranoid.</span>
            </h1>
            <p className="w-full shrink-0 font-inter-linktree text-[15px] leading-[22px] font-normal break-words">
              {DESCRIPTION}
            </p>
          </div>
        </header>

        {/* ---------------- Tiles ---------------- */}
        <div className="flex w-full shrink-0 flex-col items-start gap-[10px] px-[16px] pb-[8px]">
          {/* Campaign banner. Hide this block to switch the campaign off. */}
          <a
            href="https://shop.nazrco.in/products/on-me-spray"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-[148px] w-full shrink-0 items-start overflow-clip rounded-[12px] transition-transform duration-200 active:scale-[0.98] md:hover:scale-[1.01]"
            style={{ backgroundColor: PINK }}
          >
            <div className="flex h-full min-w-0 flex-1 flex-col items-start justify-between overflow-clip px-[16px] py-[14px]">
              <div className="shrink-0 text-left font-anton font-normal text-[36px] whitespace-nowrap text-white uppercase">
                <p className="mb-0 leading-[42px]">Now in</p>
                <p className="leading-[42px]">silver.</p>
              </div>
              <div className="flex shrink-0 items-center gap-[8px] overflow-clip">
                <p className="shrink-0 font-inter-linktree text-[15px] leading-[22px] font-semibold whitespace-nowrap text-white">
                  Shop ON ME
                </p>
                <Arrow />
              </div>
            </div>
            <div className="relative h-[148px] w-[193px] shrink-0">
              <Image
                src="/linktree/campaign-photo.jpg"
                alt="ON ME sprays in pink and silver clipped to a jeans pocket"
                fill
                unoptimized
                priority
                sizes="193px"
                className="object-cover"
              />
            </div>
          </a>

          {/* Products, row 1 */}
          <div className="flex w-full shrink-0 items-start gap-[10px]">
            <a
              href="https://shop.nazrco.in/products/on-me-spray"
              target="_blank"
              rel="noopener noreferrer"
              className={PRODUCT_CARD}
              style={{ backgroundColor: PALE_PINK }}
            >
              <div className="flex h-[126px] w-full shrink-0 items-start gap-[2px] overflow-clip px-[2px]">
                <div className="relative h-[126px] min-w-0 flex-1">
                  <Image
                    src="/linktree/on-me-pink.jpg"
                    alt="ON ME safety spray in pink"
                    fill
                    unoptimized
                    sizes="86px"
                    className="object-cover"
                  />
                </div>
                <div className="relative h-[126px] min-w-0 flex-1">
                  <Image
                    src="/linktree/on-me-silver.jpg"
                    alt="ON ME safety spray in silver"
                    fill
                    unoptimized
                    sizes="86px"
                    className="object-cover"
                  />
                </div>
              </div>
              <ProductCaption name="ON ME" price="₹777" description="Everyday safety spray" />
            </a>

            <a
              href="https://shop.nazrco.in/products/sip-check"
              target="_blank"
              rel="noopener noreferrer"
              className={PRODUCT_CARD}
              style={{ backgroundColor: LILAC }}
            >
              <div className="relative h-[126px] w-full shrink-0 overflow-clip">
                <div className="absolute top-[10px] left-1/2 h-[116px] w-[104px] -translate-x-1/2">
                  <Image
                    src="/linktree/sip-check.jpg"
                    alt="SIP CHECK anti-spiking drink sticker"
                    fill
                    unoptimized
                    sizes="104px"
                    className="object-cover"
                  />
                </div>
              </div>
              <ProductCaption name="SIP CHECK" price="₹444" description="Anti-spiking sticker" />
            </a>
          </div>

          {/* Products, row 2 */}
          <div className="flex w-full shrink-0 items-start gap-[10px]">
            <a
              href="https://shop.nazrco.in/products/bundle"
              target="_blank"
              rel="noopener noreferrer"
              className={PRODUCT_CARD}
              style={{ backgroundColor: "#FFFFFF" }}
            >
              <div className="relative h-[126px] w-full shrink-0 overflow-clip">
                {/* The bundle render sits on its own dark panel, inset by 1px inside the card radius. */}
                <div
                  className="absolute top-px right-px left-px h-[119px] rounded-t-[11px]"
                  style={{ backgroundColor: BLACK }}
                />
                <div className="absolute top-[4px] left-1/2 h-[114px] w-[121px] -translate-x-1/2">
                  <Image
                    src="/linktree/nazr-360-bundle.jpg"
                    alt="NAZR 360° bundle: ON ME spray and SIP CHECK stickers"
                    fill
                    unoptimized
                    sizes="121px"
                    className="object-cover"
                  />
                </div>
              </div>
              <ProductCaption name="NAZR 360°" price="₹999" description="Both, in one bundle" />
            </a>

            <AppStoreLink
              className={PRODUCT_CARD}
              style={{ backgroundColor: PINK }}
            >
              <div className="relative h-[126px] w-full shrink-0 overflow-clip">
                <div className="absolute top-[12px] left-1/2 h-[114px] w-[112px] -translate-x-1/2">
                  <Image
                    src="/linktree/nazr-app-screen.png"
                    alt="The NAZR app showing the SOS shield screen"
                    fill
                    unoptimized
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
              </div>
              <ProductCaption name="NAZR APP" price="Free" description="On iOS and Android" dark />
            </AppStoreLink>
          </div>

          {/* Secondary links */}
          <div className="flex w-full shrink-0 items-start gap-[10px]">
            <LinkTile href="https://www.nazrco.in/community" label="Events & Community" />
            <LinkTile href="https://www.nazrco.in/business" label="Partner with NAZR" />
          </div>
          <div className="flex w-full shrink-0 items-start gap-[10px]">
            {/* The design hard-breaks this one onto two lines rather than letting it wrap. */}
            <LinkTile
              href="https://www.nazrco.in/"
              label={
                <>
                  Visit our
                  <br />
                  website
                </>
              }
            />
            <LinkTile href="https://www.nazrco.in/help#contact" label="Contact us" />
          </div>
        </div>

        {/* ---------------- Footer ---------------- */}
        <footer className="flex w-full shrink-0 items-center justify-between overflow-clip p-[20px]">
          <p className="shrink-0 font-inter-linktree text-[14px] leading-[20px] font-normal whitespace-nowrap text-white">
            © 2026 NAZR
          </p>
          <div className="flex shrink-0 items-start gap-[8px] overflow-clip">
            {SOCIALS.map(({ href, icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex size-[44px] shrink-0 items-center justify-center overflow-clip opacity-100 transition-opacity duration-200 hover:opacity-70"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={icon} alt="" aria-hidden="true" width={24} height={24} className="block shrink-0" />
              </a>
            ))}
          </div>
        </footer>
      </div>
    </main>
  );
}
