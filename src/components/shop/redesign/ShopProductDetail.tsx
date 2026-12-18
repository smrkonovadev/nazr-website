"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";
import { trackMetaViewContent } from "@/components/MetaPixel";
import { NAZR_360, ON_ME, SIP_CHECK, addToCartUrl, buyNowUrl, formatPrice, type ShopProduct } from "./products";

// Figma WebReDesign product sections: "NAZR_PDP_On_Me" (260:870), "NAZR_PDP_Sip_Check" (260:913) and
// "NAZR_PDP_360" (260:962), 820px tall each. They share one layout; the On Me and Sip Check frames are
// that layout stretched to 1448 and 1443px wide and shifted left, so desktop x values are written in
// the 1440px NAZR 360 frame's coordinates and multiplied by --s (the stretch), inside a box at --dx.
// Mobile follows "ShopPage - mobile" (423:10844 / 423:10898 / 423:10954): a square card, then the details
// in one column with 12px between rows.

type Colour = { id: string; label: string; dot: string; variantId: number };

type ViewImage = {
  src: string;
  alt: string;
  position?: string;
};

type View = ViewImage & {
  label: string;
  /** product: the cut-out in its Figma box, with the rings. cutout: a contained image. photo: fills the card. */
  kind: "product" | "cutout" | "photo";
  imagesByColour?: Record<string, ViewImage>;
};

interface ProductDetailConfig {
  product: ShopProduct;
  index: string;
  eyebrow: string;
  tagline: string;
  body: string;
  /** Chip widths are fixed in the Figma (360-frame px). */
  chips: { label: string; width: number }[];
  colours?: { label: string; options: Colour[] };
  steps?: string[];
  /** For products without a colour choice. */
  variantId?: number;
  pair: { title: string; text: string; href?: string };
  footnote: string;
  views: View[];
  cardClass: string;
  ringClass: string;
  frame: { dx: number; s: number };
  titleX: number;
  was: { x: number; y: number };
  /** The product cut-out's box inside the card (360-frame px). */
  imageBox: { x: number; y: number; w: number; h: number };
  /** Mobile classes: section padding, title and body size, the cut-out's box (centred) in the square card. */
  mobile: { padding: string; title: string; body: string; imageBox: string };
}

const ON_ME_DETAIL: ProductDetailConfig = {
  product: ON_ME,
  index: "01",
  eyebrow: "01 / PERSONAL SAFETY SPRAY",
  tagline: "Everyday safety, designed to go with you.",
  body: "A compact safety spray that clips onto your bag or keys.",
  chips: [
    { label: "45 ml", width: 105 },
    { label: "Clip-on access", width: 144 },
    { label: "Silver / Pink", width: 136 },
  ],
  colours: {
    label: "Colour",
    options: [
      { id: "silver", label: "Silver", dot: "#BFC0C4", variantId: 50179967910125 },
      { id: "pink", label: "Pink", dot: "#E6007E", variantId: 50179967877357 },
    ],
  },
  pair: { title: "Pair it with SIP CHECK.", text: "NAZR 360° bundle · ₹999", href: "#nazr-360" },
  footnote: "For personal self-defence only.",
  views: [
    {
      label: "Product",
      kind: "product",
      src: "/images/shop-new/on-me-silver-with-platform.webp",
      alt: "Silver On Me safety spray on a white pedestal",
      imagesByColour: {
        pink: {
          src: "/images/shop-new/on-me-pink-with-platform.webp",
          alt: "Pink On Me safety spray on a white pedestal",
        },
      },
    },
    {
      label: "In hand",
      kind: "photo",
      src: "/images/shop-new/on-me-silver-in-hand.webp",
      alt: "Hand holding the silver On Me safety spray",
      position: "50% top",
      imagesByColour: {
        pink: {
          src: "/images/shop-new/on-me-pink-in-hand.webp",
          alt: "Hand picking up the pink On Me spray beside the silver spray in a jeans pocket",
          position: "50% 40%",
        },
      },
    },
    {
      label: "On a bag",
      kind: "photo",
      src: "/images/shop-new/on-me-silver-on-bag.webp",
      alt: "Silver On Me safety spray clipped onto a black tote bag",
      imagesByColour: {
        pink: {
          src: "/shoppagehero/5.webp",
          alt: "Pink On Me safety spray clipped onto a handbag",
          position: "50% 45%",
        },
      },
    },
    {
      label: "Details",
      kind: "cutout",
      src: "/images/shop-new/on-me-on-bag.jpg",
      alt: "Silver On Me clipped to a bag, with feature callouts for the clip and nozzle",
      imagesByColour: {
        pink: {
          src: "/onme/pinkimageforp.png",
          alt: "Pink On Me physical features: bag clip loop, owl head cap, side handle and nozzle",
        },
      },
    },
  ],
  cardClass: "bg-[#F3CEDC]",
  ringClass: "md:border-white/[0.89]",
  frame: { dx: -8, s: 1448 / 1440 },
  titleX: 762.15,
  was: { x: 945, y: 307 },
  imageBox: { x: 167, y: 87, w: 316, h: 524 },
  mobile: { padding: "pt-8 pb-7", title: "text-[42px]", body: "text-[12px]", imageBox: "top-[34px] w-[146px] h-[240px]" },
};

const SIP_CHECK_DETAIL: ProductDetailConfig = {
  product: SIP_CHECK,
  index: "02",
  eyebrow: "02 / TAMPER-EVIDENT DRINK COVER",
  tagline: "A peel-and-stick cover for your drink.",
  body: "Designed for social settings, with a slot for your straw.",
  chips: [
    { label: "11 seals per pack", width: 168 },
    { label: "Single use", width: 112 },
    { label: "Straw slot", width: 112 },
  ],
  steps: ["01 Peel", "02 Stick", "03 Sip", "04 Discard"],
  variantId: 49830937460973,
  pair: { title: "Pair it with ON ME.", text: "NAZR 360° bundle · ₹999", href: "#nazr-360" },
  footnote: "Does not detect substances.",
  views: [
    { label: "Pack", kind: "product", src: SIP_CHECK.image, alt: "Sip Check drink cover" },
    { label: "On a glass", kind: "cutout", src: "/SIPCHECK/glasses-with-sip-check.png", alt: "Four drinks sealed with pink and purple Sip Check covers" },
    { label: "In hand", kind: "photo", src: "/shoppagehero/2.webp", alt: "Friends holding drinks covered with Sip Check", position: "50% 30%" },
    { label: "Pack of 11", kind: "cutout", src: "/SIPCHECK/dsf.png", alt: "Sip Check pack with its covers" },
  ],
  cardClass: "bg-[#EEDDFF]",
  ringClass: "md:border-white/[0.77]",
  frame: { dx: -8, s: 1443 / 1440 },
  titleX: 760.9,
  was: { x: 945, y: 307 },
  imageBox: { x: 124.64, y: 156, w: 386.2, h: 433 },
  mobile: { padding: "py-7", title: "text-[44px]", body: "text-[12px]", imageBox: "top-[36px] w-[214px] h-[240px]" },
};

const NAZR_360_DETAIL: ProductDetailConfig = {
  product: NAZR_360,
  index: "03",
  eyebrow: "03 / THE BUNDLE",
  tagline: "Two safety tools. One bundle.",
  body: "ON ME and SIP CHECK, together for your everyday.",
  chips: [
    { label: "ON ME safety spray", width: 176 },
    { label: "SIP CHECK · 11 seals", width: 192 },
  ],
  colours: {
    label: "ON ME colour",
    options: [
      { id: "silver", label: "Silver", dot: "#BFC0C4", variantId: 50482477170925 },
      { id: "pink", label: "Pink", dot: "#E6007E", variantId: 50482477138157 },
    ],
  },
  pair: { title: "Made for your everyday.", text: "Two tools, one easy choice.", href: "#compare" },
  footnote: "SIP CHECK does not detect substances.",
  views: [
    {
      label: "Kit",
      kind: "product",
      src: "/images/shop-new/nazr-360-transparent.png",
      alt: "NAZR 360° kit with silver ON ME and SIP CHECK on a white pedestal",
      imagesByColour: {
        pink: { src: "/product360/secondbundle.png", alt: "NAZR 360° bundle" },
      },
    },
    {
      label: "Unboxed",
      kind: "cutout",
      src: "/images/shop-new/nazr-360-unboxed-silver.webp",
      alt: "Silver ON ME spray next to loose SIP CHECK covers",
      imagesByColour: {
        pink: {
          src: "/images/shop-new/nazr-360-unboxed-pink.webp",
          alt: "Pink ON ME spray next to loose SIP CHECK covers",
        },
      },
    },
    { label: "In a bag", kind: "photo", src: "/shoppagehero/5.webp", alt: "On Me spray clipped to a handbag", position: "50% 45%" },
    { label: "Night out", kind: "photo", src: "/shoppagehero/4.webp", alt: "Drinks with Sip Check covers on a pink sofa", position: "50% 55%" },
  ],
  cardClass: "bg-[#111111]",
  ringClass: "md:border-white/[0.28]",
  frame: { dx: -5, s: 1 },
  titleX: 764.27,
  was: { x: 933, y: 311 },
  imageBox: { x: 117, y: 135, w: 433, h: 436 },
  mobile: { padding: "py-7", title: "text-[42px]", body: "text-[14px]", imageBox: "top-[30px] w-[246px] h-[248px]" },
};

function ProductDetail({ config }: { config: ProductDetailConfig }) {
  const { product, frame, mobile } = config;
  const [viewIndex, setViewIndex] = useState(0);
  const [colourId, setColourId] = useState(config.colours?.options[0].id ?? "");

  const view = config.views[viewIndex];
  const { src, alt, position } = view.imagesByColour?.[colourId] ?? view;
  const colour = config.colours?.options.find((c) => c.id === colourId);
  const variantId = colour?.variantId ?? config.variantId!;

  const { s } = frame;
  const vars = {
    "--s": s,
    "--dx": `${frame.dx}px`,
    "--tx": `${(config.titleX - 758) * s}px`,
    "--wx": `${(config.was.x - 758) * s}px`,
    "--wy": `${config.was.y}px`,
    "--ix": `${config.imageBox.x * s}px`,
    "--iy": `${config.imageBox.y}px`,
    "--iw": `${config.imageBox.w * s}px`,
    "--ih": `${config.imageBox.h}px`,
  } as CSSProperties;

  const track = () =>
    trackMetaViewContent({
      content_name: product.pixelName,
      content_ids: [product.id],
      content_type: "product",
      value: product.price,
      currency: "INR",
    });

  const label = `${INTER} m-0 text-[12px] leading-[15px] tracking-[0.48px] font-bold text-[#E6007E] md:text-[14px] md:leading-[17px] md:tracking-normal`;

  return (
    <section
      id={product.id}
      style={vars}
      className={`relative w-full bg-[#F5F5F5] text-[#111111] overflow-hidden px-4 md:p-0 md:h-[820px] ${mobile.padding}`}
    >
      <div className="md:absolute md:top-0 md:left-(--dx) md:w-[calc(1440px*var(--s))] md:h-[820px]">
        {/* ---------- Image card ---------- */}
        <div
          className={`relative w-full aspect-square rounded-[12px] overflow-hidden md:aspect-auto md:absolute md:left-[calc(48px*var(--s))] md:top-[48px] md:w-[calc(650px*var(--s))] md:h-[724px] md:rounded-[24px] ${config.cardClass}`}
        >
          {view.kind === "photo" && (
            <>
              <Image src={src} alt={alt} fill sizes="(max-width: 767px) 360px, 654px" className="object-cover" style={{ objectPosition: position }} />
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/40 to-transparent" />
            </>
          )}

          {view.kind === "product" && (
            <>
              <span
                aria-hidden="true"
                className={`absolute left-1/2 -translate-x-1/2 top-[43px] w-[230px] h-[230px] rounded-[50%] border border-white/75 md:translate-x-0 md:left-[calc(145px*var(--s))] md:top-[206px] md:w-[calc(360px*var(--s))] md:h-[360px] ${config.ringClass}`}
              />
              <span
                aria-hidden="true"
                className={`absolute left-1/2 -translate-x-1/2 top-[13px] w-[290px] h-[290px] rounded-[50%] border border-white/55 md:translate-x-0 md:left-[calc(100px*var(--s))] md:top-[161px] md:w-[calc(450px*var(--s))] md:h-[450px] ${config.ringClass}`}
              />
              <div
                className={`absolute left-1/2 -translate-x-1/2 md:translate-x-0 md:left-(--ix) md:top-(--iy) md:w-(--iw) md:h-(--ih) ${mobile.imageBox}`}
              >
                <Image src={src} alt={alt} fill sizes="(max-width: 767px) 250px, 440px" className="object-contain scale-90" />
              </div>
            </>
          )}

          {view.kind === "cutout" && (
            <div className="absolute left-4 right-4 top-10 bottom-[64px] md:inset-auto md:left-[calc(40px*var(--s))] md:top-[60px] md:w-[calc(570px*var(--s))] md:h-[560px]">
              <Image src={src} alt={alt} fill sizes="(max-width: 767px) 330px, 574px" className="object-contain" />
            </div>
          )}

          <p
            className={`${INTER} absolute left-4 top-4 m-0 text-[11px] leading-[13px] tracking-[0.44px] font-bold text-white md:left-[calc(30px*var(--s))] md:top-[29px] md:text-[14px] md:leading-[17px] md:tracking-normal`}
          >
            {config.index} / THE NAZR COLLECTION
          </p>

          <div
            role="tablist"
            aria-label={`${product.name} images`}
            className="absolute left-3 right-3 bottom-3 h-[44px] grid grid-cols-4 gap-[2px] p-1 rounded-[10px] bg-white md:left-[calc(30px*var(--s))] md:right-auto md:bottom-auto md:top-[632px] md:w-[calc(590px*var(--s))] md:h-[62px] md:gap-[7px] md:p-[8px] md:rounded-[12px]"
          >
            {config.views.map((v, i) => (
              <button
                key={v.label}
                type="button"
                role="tab"
                aria-selected={i === viewIndex}
                onClick={() => setViewIndex(i)}
                className={`${INTER} rounded-[7px] text-[14px] leading-[17px] font-bold whitespace-nowrap transition-colors md:rounded-[8px] md:text-[15px] md:leading-[18px] ${
                  i === viewIndex ? "bg-[#111111] text-white" : "text-[#111111] hover:bg-black/[0.05]"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {/* ---------- Details ---------- */}
        <div className="mt-[18px] flex flex-col gap-3 md:mt-0 md:block md:absolute md:left-[calc(758px*var(--s))] md:top-0 md:w-[calc(634px*var(--s))] md:h-[820px]">
          <p
            className={`${INTER} m-0 text-[12px] leading-[15px] tracking-[0.48px] font-bold text-[#E6007E] md:absolute md:left-0 md:top-[74px] md:text-[16px] md:leading-[19px] md:tracking-normal md:whitespace-nowrap`}
          >
            {config.eyebrow}
          </p>

          <div className="flex items-end justify-between gap-3 md:contents">
            <h2
              className={`${ANTON} m-0 leading-none whitespace-nowrap md:absolute md:left-(--tx) md:top-[108.9px] md:text-[64px] md:leading-[82px] ${mobile.title}`}
            >
              {product.name}
            </h2>
            <p className={`${INTER} m-0 flex flex-row-reverse items-center gap-2 md:block`}>
              <span className="text-[28px] leading-none font-bold md:absolute md:left-0 md:top-[283px] md:text-[54px] md:leading-[65px]">
                {formatPrice(product.price)}
              </span>
              <span className="relative inline-block w-fit text-[15px] leading-[18px] text-[#777777] md:absolute md:left-(--wx) md:top-(--wy) md:text-[24px] md:leading-[29px] after:absolute after:left-0 after:top-[9px] after:w-full after:h-px after:bg-[#777777] md:after:top-[14px] md:after:h-[2px]">
                <span className="sr-only">Was </span>
                {formatPrice(product.originalPrice)}
              </span>
            </p>
          </div>

          <div className="flex flex-col gap-1 md:contents">
            <p className={`${INTER} m-0 text-[16px] leading-[1.3] font-bold md:absolute md:left-0 md:top-[209px] md:text-[23px] md:leading-[28px] md:whitespace-nowrap`}>
              {config.tagline}
            </p>
            <p className={`${INTER} m-0 leading-[1.4] text-[#555555] md:absolute md:left-0 md:top-[248px] md:text-[18px] md:leading-[22px] md:whitespace-nowrap ${mobile.body}`}>
              {config.body}
            </p>
          </div>

          <span aria-hidden="true" className="block h-px bg-[#E0E0E0] md:bg-[#D8D8D8] md:absolute md:left-0 md:top-[362px] md:w-full" />

          <p className={`${label} md:absolute md:left-0 md:top-[384px]`}>THE DETAILS</p>
          <ul className="list-none m-0 p-0 flex flex-wrap gap-2 md:absolute md:left-0 md:top-[414px] md:flex-nowrap md:gap-[calc(10px*var(--s))]">
            {config.chips.map((chip) => (
              <li
                key={chip.label}
                style={{ "--cw": `${chip.width}px` } as CSSProperties}
                className={`${INTER} flex items-center h-[34px] px-3 rounded-[8px] border border-[#E0E0E0] bg-white text-[13px] leading-[16px] font-bold whitespace-nowrap md:block md:h-[40px] md:pl-[13px] md:pr-0 md:pt-[9px] md:border-[#DDDDDD] md:text-[15px] md:leading-[18px] md:w-[calc(var(--cw)*var(--s))]`}
              >
                {chip.label}
              </li>
            ))}
          </ul>

          {config.colours && (
            <>
              <p className={`${INTER} m-0 text-[14px] leading-[17px] font-bold md:absolute md:left-0 md:top-[477px] md:text-[16px] md:leading-[19px]`}>
                {config.colours.label}
              </p>
              <div
                role="radiogroup"
                aria-label={config.colours.label}
                className="flex gap-2 md:absolute md:left-0 md:top-[507px] md:gap-[calc(10px*var(--s))]"
              >
                {config.colours.options.map((c) => {
                  const selected = c.id === colourId;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setColourId(c.id)}
                      className={`${INTER} relative flex items-center gap-2 h-[40px] px-[14px] rounded-[8px] bg-white text-left transition-colors md:block md:px-0 md:w-[calc(112px*var(--s))] md:h-[44px] md:border ${
                        selected ? "border-[1.5px] border-[#111111]" : "border border-[#E0E0E0] md:border-[#D0D0D0] hover:border-[#888888]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="shrink-0 w-3 h-3 rounded-full md:absolute md:left-[11px] md:top-[13px] md:w-4 md:h-4"
                        style={{ backgroundColor: c.dot }}
                      />
                      <span className="text-[14px] leading-[17px] font-bold md:absolute md:left-[35px] md:top-[11px] md:text-[16px] md:leading-[19px]">{c.label}</span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {config.steps && (
            <>
              <p className={`${label} md:absolute md:left-0 md:top-[479px]`}>HOW IT WORKS</p>
              <ol className="list-none m-0 p-0 flex gap-2 md:absolute md:left-0 md:top-[507px] md:gap-[calc(11px*var(--s))]">
                {config.steps.map((step) => (
                  <li
                    key={step}
                    className={`${INTER} flex flex-1 items-center justify-center h-[38px] rounded-[8px] border border-[#E0E0E0] bg-white text-[12px] leading-[15px] font-bold whitespace-nowrap md:block md:flex-none md:h-[44px] md:border-0 md:pl-[12px] md:pt-[12px] md:text-[16px] md:leading-[19px] md:w-[calc(146px*var(--s))]`}
                  >
                    {step}
                  </li>
                ))}
              </ol>
            </>
          )}

          <div className="flex gap-[10px] md:contents">
            <a
              href={addToCartUrl(variantId)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={track}
              className={`${INTER} flex flex-1 items-center justify-center h-[52px] rounded-[4px] bg-[#E6007E] hover:bg-[#cc0070] text-white text-[16px] leading-[19px] font-bold transition-colors md:absolute md:left-0 md:top-[579px] md:w-[calc(394px*var(--s))] md:h-[58px] md:pb-[2px] md:text-[20px] md:leading-[24px]`}
            >
              Add to cart
            </a>
            <a
              href={buyNowUrl(variantId)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={track}
              className={`${INTER} flex flex-1 items-center justify-center h-[52px] rounded-[4px] bg-[#111111] hover:bg-black text-white text-[16px] leading-[19px] font-bold transition-colors md:absolute md:left-[calc(408px*var(--s))] md:top-[579px] md:w-[calc(226px*var(--s))] md:h-[58px] md:pb-[2px] md:text-[20px] md:leading-[24px]`}
            >
              Buy now
            </a>
          </div>

          <PairBox pair={config.pair} />

          <p className={`${INTER} m-0 text-[12px] leading-[15px] text-[#666666] md:absolute md:left-0 md:top-[751px] md:text-[14px] md:leading-[17px]`}>
            {config.footnote}
          </p>
        </div>
      </div>
    </section>
  );
}

function PairBox({ pair }: { pair: ProductDetailConfig["pair"] }) {
  const className =
    "relative flex items-center justify-between gap-3 px-4 py-[14px] rounded-[10px] border border-[#E0E0E0] bg-white md:block md:p-0 md:h-[78px] md:rounded-[12px] md:absolute md:left-0 md:top-[655px] md:w-full";
  const content = (
    <>
      <span className="flex flex-col gap-[3px] min-w-0 md:contents">
        <span className={`${INTER} text-[16px] leading-[20px] font-bold text-[#111111] whitespace-nowrap md:absolute md:left-[19px] md:top-[11px] md:text-[19px] md:leading-[23px]`}>
          {pair.title}
        </span>
        <span className={`${INTER} text-[14px] leading-[17px] text-[#555555] whitespace-nowrap md:absolute md:left-[19px] md:top-[41px] md:text-[16px] md:leading-[19px]`}>
          {pair.text}
        </span>
      </span>
      {pair.href && <SmallArrow className="shrink-0 w-[14px] h-[12px] text-[#E6007E] md:hidden" />}
    </>
  );
  return pair.href ? (
    <a href={pair.href} className={`${className} hover:border-[#E6007E] transition-colors`}>
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  );
}

export function ShopOnMeDetail() {
  return <ProductDetail config={ON_ME_DETAIL} />;
}

export function ShopSipCheckDetail() {
  return <ProductDetail config={SIP_CHECK_DETAIL} />;
}

export function ShopNazr360Detail() {
  return <ProductDetail config={NAZR_360_DETAIL} />;
}
