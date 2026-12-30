"use client";

import { useState, type CSSProperties } from "react";
import Image from "@/components/ui/ZoomImage";
import { ANTON, CartIcon, INTER, SmallArrow } from "@/components/home/shared";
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
  /** fill: a square photo stretched edge to edge over the card (above the tabs on desktop), no shade. */
  kind: "product" | "cutout" | "photo" | "fill";
  imagesByColour?: Record<string, ViewImage>;
  /** A "fill" view that runs behind the desktop tabs to the card's bottom edge, anchored there. */
  fullCard?: boolean;
  /** Not in the desktop Figma: the tab shows on phones only. */
  mobileOnly?: boolean;
};

interface ProductDetailConfig {
  product: ShopProduct;
  /** Product name for the buy buttons' hidden labels ("Add On Me safety spray to cart"). */
  cartName: string;
  /** Shown above the name and read with it as one heading. */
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
  /** Desktop nudge (px) that puts the name's first letter on the eyebrow's left edge, past Anton's side bearing. */
  titleNudge: number;
  /** The product cut-out's box inside the card (360-frame px). */
  imageBox: { x: number; y: number; w: number; h: number };
  /** Mobile classes: section padding, title and body size, the cut-out's box (centred) in the square card. */
  mobile: { padding: string; title: string; body: string; imageBox: string };
}

const ON_ME_DETAIL: ProductDetailConfig = {
  product: ON_ME,
  cartName: "On Me safety spray",
  eyebrow: "01 / PERSONAL SAFETY SPRAY",
  tagline: "Everyday safety, designed to go with you.",
  body: "A compact Safety Spray that clips onto your bag or keys.",
  chips: [
    { label: "45 ml", width: 105 },
    { label: "Clip-on access", width: 144 },
    { label: "Luminous Finish", width: 152 },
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
      src: "/images/shop-new/on-me-silver-pedestal.webp",
      // The view the section opens on, so it carries the spec's main-photo alt. Silver doesn't glow; Pink does.
      alt: "NAZR On Me silver safety spray, a pepper spray bag charm",
      imagesByColour: {
        pink: {
          src: "/images/shop-new/on-me-pink-pedestal-v3.webp",
          alt: "NAZR On Me pink safety spray, a pepper spray bag charm that glows in the dark",
        },
      },
    },
    {
      label: "In hand",
      kind: "photo",
      src: "/onme/on-me-silver-in-hand-v2.webp",
      alt: "Hand holding the silver On Me safety spray",
      position: "50% 40%",
      imagesByColour: {
        pink: {
          src: "/onme/on-me-pink-in-hand-v2.webp",
          alt: "Hand holding the pink On Me safety spray",
          position: "50% 40%",
        },
      },
    },
    {
      label: "On a bag",
      kind: "photo",
      src: "/onme/on-me-silver-on-tote.webp",
      alt: "Silver On Me safety spray clipped to a black tote bag as a bag charm",
      imagesByColour: {
        pink: {
          src: "/onme/on-me-pink-on-tote.webp",
          alt: "Pink On Me safety spray clipped to a black tote bag as a bag charm",
        },
      },
    },
    {
      label: "Details",
      kind: "fill",
      fullCard: true,
      src: "/onme/on-me-silver-features-v4.webp",
      alt: "Silver On Me safety spray key features: clip-on access, 11 ft range and a precision spray nozzle",
      imagesByColour: {
        pink: {
          src: "/onme/on-me-pink-features-v4.webp",
          alt: "Pink On Me safety spray key features: clip-on access, 11 ft range and a precision spray nozzle",
        },
      },
    },
  ],
  cardClass: "bg-[#F3CEDC]",
  ringClass: "md:border-white/[0.89]",
  frame: { dx: -8, s: 1448 / 1440 },
  titleNudge: -0.5,
  imageBox: { x: 118, y: -4.4, w: 416, h: 633 },
  mobile: { padding: "pt-8 pb-7", title: "text-[42px]", body: "text-[12px]", imageBox: "top-[6.5%] w-[53%] h-[87%]" },
};

const SIP_CHECK_DETAIL: ProductDetailConfig = {
  product: SIP_CHECK,
  cartName: "Sip Check",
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
    { label: "Pack", kind: "product", src: SIP_CHECK.image, alt: "NAZR Sip Check anti-spiking drink sticker, a drink cover for your glass" },
    // The spec's "On a glass" and "In hand" alts don't fit these photos (no straw in the first; the second
    // shows drinks being held, not a sticker), so these use the spec's words for what is actually shown.
    { label: "On a glass", kind: "fill", src: "/SIPCHECK/glasses-with-sip-check.png", alt: "Sip Check stickers sealing four glasses" },
    {
      label: "In hand",
      mobileOnly: true,
      kind: "photo",
      src: "/shoppagehero/2.webp",
      alt: "Hands holding drinks sealed with Sip Check stickers, with straws through the slot",
      position: "50% 30%",
    },
    { label: "Pack of 11", kind: "cutout", src: "/SIPCHECK/sip-check-pack.webp", alt: "Pack of 11 Sip Check anti-spiking drink stickers" },
  ],
  cardClass: "bg-[#EEDDFF]",
  ringClass: "md:border-white/[0.77]",
  frame: { dx: -8, s: 1443 / 1440 },
  titleNudge: -0.5,
  imageBox: { x: 124.64, y: 156, w: 386.2, h: 433 },
  mobile: { padding: "py-7", title: "text-[44px]", body: "text-[12px]", imageBox: "top-[36px] w-[214px] h-[240px]" },
};

const NAZR_360_DETAIL: ProductDetailConfig = {
  product: NAZR_360,
  cartName: "NAZR 360° bundle",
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
      src: "/product360/bundle-kit-silver.webp",
      alt: "NAZR 360° bundle: silver On Me safety spray and a pack of 11 Sip Check anti-spiking drink stickers",
      imagesByColour: {
        pink: {
          src: "/product360/bundle-kit-pink-v2.webp",
          alt: "NAZR 360° bundle: pink On Me safety spray and a pack of 11 Sip Check anti-spiking drink stickers",
        },
      },
    },
    {
      label: "In a bag",
      kind: "photo",
      src: "/onme/on-me-silver-on-handbag.webp",
      alt: "Silver On Me safety spray clipped to a handbag as a bag charm",
      position: "50% 45%",
      imagesByColour: {
        pink: {
          src: "/onme/on-me-pink-on-handbag.webp",
          alt: "Pink On Me safety spray clipped to a handbag as a bag charm",
          position: "50% 45%",
        },
      },
    },
    { label: "Night out", kind: "photo", src: "/product360/night-out.webp", alt: "Hands raising four drinks sealed with pink and purple Sip Check anti-spiking drink stickers", position: "50% 50%" },
  ],
  cardClass: "bg-[#111111]",
  ringClass: "md:border-white/[0.28]",
  frame: { dx: -5, s: 1 },
  titleNudge: -1.5,
  // The Figma stretches its kit art slightly; this box puts our copy of it in the same place.
  imageBox: { x: 84.6, y: 119.1, w: 488.9, h: 461.1 },
  mobile: { padding: "py-7", title: "text-[42px]", body: "text-[14px]", imageBox: "top-[8px] w-[300px] h-[300px]" },
};

function ProductDetail({ config }: { config: ProductDetailConfig }) {
  const { product, frame, mobile } = config;
  const [viewIndex, setViewIndex] = useState(0);
  const [colourId, setColourId] = useState(config.colours?.options[0].id ?? "");

  const view = config.views[viewIndex];
  const active = view.imagesByColour?.[colourId] ?? view;
  // Every colour's image for this view stays mounted and loaded, so picking a colour swaps instantly in
  // either direction instead of waiting on (and briefly showing the wrong) download. Keyed by src, so a
  // tab change mounts fresh images rather than leaving the previous photo up while the next one loads.
  const colourIds = config.colours?.options.map((c) => c.id) ?? [colourId];
  const layers = [
    ...new Map(colourIds.map((id) => {
      const img = view.imagesByColour?.[id] ?? view;
      return [img.src, img] as const;
    })).values(),
  ];
  const imageStack = (sizes: string, className: string) =>
    layers.map((img) => {
      const on = img.src === active.src;
      return (
        <Image
          key={img.src}
          src={img.src}
          alt={on ? img.alt : ""}
          aria-hidden={on ? undefined : true}
          fill
          sizes={sizes}
          // A faded-out layer still answers taps, which handed the mobile zoom the wrong colour: only the
          // layer on screen takes pointer events.
          className={`${className} transition-[opacity,scale] duration-500 ease-out motion-reduce:transition-none md:group-hover/img:scale-[1.05] ${on ? "opacity-100" : "opacity-0 pointer-events-none"}`}
          style={img.position ? { objectPosition: img.position } : undefined}
        />
      );
    });
  const colour = config.colours?.options.find((c) => c.id === colourId);
  const zoomTitle = product.zoomTitle
    .replace("{colour}", (colour?.label ?? "").toUpperCase())
    .replace(/ {2,}/g, " ");
  const variantId = colour?.variantId ?? config.variantId!;

  const { s } = frame;
  const vars = {
    "--s": s,
    "--dx": `${frame.dx}px`,
    "--tx": `${config.titleNudge}px`,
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

  const label = `${INTER} m-0 text-[12px] font-bold leading-[15px] tracking-[0.04em] text-[#E6007E] md:text-[14px] md:leading-[17px] md:tracking-normal`;
  const headingId = `${product.id}-heading`;

  return (
    <section
      id={product.id}
      aria-labelledby={headingId}
      style={vars}
      className={`relative w-full bg-[#FAF7F5] text-[#111111] overflow-hidden px-4 md:bg-[#F5F5F5] md:p-0 md:h-[820px] ${mobile.padding}`}
    >
      <div className="md:absolute md:top-0 md:left-(--dx) md:w-[calc(1440px*var(--s))] md:h-[820px]">
        {/* ---------- Image card ---------- */}
        <div
          data-zoom-title={zoomTitle}
          className={`group/img relative w-full aspect-square rounded-[12px] overflow-hidden md:aspect-auto md:absolute md:left-[calc(48px*var(--s))] md:top-[48px] md:w-[calc(650px*var(--s))] md:h-[724px] md:rounded-[24px] ${config.cardClass}`}
        >
          {view.kind === "photo" && (
            <>
              {imageStack("(max-width: 767px) 360px, 654px", "object-cover")}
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
                {imageStack("(max-width: 767px) 250px, 490px", "object-contain max-md:scale-90 md:object-fill")}
              </div>
            </>
          )}

          {view.kind === "fill" && (
            <div className={`absolute inset-0 ${view.fullCard ? "" : "md:bottom-[92px]"}`}>
              {imageStack("(max-width: 767px) 360px, 654px", view.fullCard ? "object-cover md:object-bottom" : "object-cover")}
            </div>
          )}

          {view.kind === "cutout" && (
            <div className="absolute left-4 right-4 top-10 bottom-[64px] md:inset-auto md:left-[calc(40px*var(--s))] md:top-[60px] md:w-[calc(570px*var(--s))] md:h-[560px]">
              {imageStack("(max-width: 767px) 330px, 574px", "object-contain")}
            </div>
          )}

          <div
            role="tablist"
            aria-label={`${product.name} images`}
            // On mobile these tabs keep their own 14px bold type: the site-wide button rule would otherwise
            // retag an inactive tab as soon as its hover background appeared, changing size and weight mid-hover.
            data-no-btn="mobile"
            style={
              {
                "--tabs": config.views.length,
                "--tabs-desktop": config.views.filter((v) => !v.mobileOnly).length,
              } as CSSProperties
            }
            className="grid-cols-[repeat(var(--tabs),minmax(0,1fr))] md:grid-cols-[repeat(var(--tabs-desktop),minmax(0,1fr))] absolute left-3 right-3 bottom-3 h-[44px] grid gap-[2px] p-1 rounded-[10px] bg-white md:left-[calc(30px*var(--s))] md:right-auto md:bottom-auto md:top-[632px] md:w-[calc(590px*var(--s))] md:h-[62px] md:gap-[7px] md:p-[8px] md:rounded-[12px]"
          >
            {config.views.map((v, i) => (
              <button
                key={v.label}
                type="button"
                role="tab"
                aria-selected={i === viewIndex}
                onClick={() => setViewIndex(i)}
                className={`${INTER} rounded-[4px] text-[14px] leading-[17px] font-bold whitespace-nowrap transition-colors md:text-[15px] md:leading-[18px] ${v.mobileOnly ? "md:hidden" : ""} ${
                  i === viewIndex ? "bg-[#111111] text-white" : "text-[#111111] hover:bg-black/[0.05]"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {/* ---------- Details ----------
            Desktop rows are packed so everything, including "View details", fits beside the 724px image card:
            about 20 to 24px between groups, 12px between the two button rows, 18px to the pair box. */}
        <div className="mt-[18px] flex flex-col gap-3 md:mt-0 md:block md:absolute md:left-[calc(758px*var(--s))] md:top-0 md:w-[calc(634px*var(--s))] md:h-[820px]">
          {/* One heading holds the label and the name (as the specs ask), without moving either: the h2 is
              display:contents, so on mobile its two spans sit in this grid (label across the top, then the
              name and price at either end, as the old column + row did) and on desktop they stay absolute. */}
          <div className="grid grid-cols-[auto_auto] items-end justify-between gap-3 md:contents">
            <h2 id={headingId} className="contents">
              <span
                className={`translate-y-[-4px] md:translate-y-[14px] ${INTER} col-span-2 m-0 text-[14px] font-bold leading-[15px] tracking-[0.04em] text-[#E6007E] md:leading-none md:tracking-normal md:absolute md:left-0 md:top-[44px] md:whitespace-nowrap`}
              >
                {config.eyebrow}
              </span>{" "}
              <span
                className={`${ANTON} m-0 leading-none whitespace-nowrap md:absolute md:left-(--tx) md:top-[84px] md:text-[64px] md:leading-[64px] ${mobile.title}`}
              >
                {product.name}
              </span>
            </h2>
            {/* Price and the was-price share a baseline, the was-price 24px after the price on every product. */}
            <p className={`${INTER} m-0 flex flex-row-reverse items-baseline gap-2 md:absolute md:left-0 md:top-[224px] md:flex-row md:gap-[24px]`}>
              <span className="text-[28px] leading-none font-bold md:text-[54px] md:leading-[65px]">
                {formatPrice(product.price)}
              </span>
              <span className="relative inline-block w-fit text-[15px] leading-[18px] text-[#777777] md:text-[24px] md:leading-[29px] after:absolute after:left-0 after:top-[9px] after:w-full after:h-px after:bg-[#777777] md:after:top-[14px] md:after:h-[2px]">
                <span className="sr-only">Was </span>
                {formatPrice(product.originalPrice)}
              </span>
            </p>
          </div>

          <div className="flex flex-col gap-1 md:contents">
            {/* 22px leading, 3px lower than the 28px line it replaces, so the text sits where it did. */}
            <p className={`${INTER} m-0 text-[16px] leading-[22px] font-bold md:absolute md:left-0 md:top-[166px] md:text-[18px] md:whitespace-nowrap`}>

              {config.tagline}
            </p>
            <p className={`${INTER} m-0 leading-[1.4] text-[#555555] md:absolute md:left-0 md:top-[196px] md:text-[16px] md:leading-[22px] md:whitespace-nowrap ${mobile.body}`}>
              {config.body}
            </p>
          </div>

          <span aria-hidden="true" className="block h-px bg-[#E0E0E0] md:bg-[#D8D8D8] md:absolute md:left-0 md:top-[300px] md:w-full" />

          <h3 className={`${label} md:absolute md:left-0 md:top-[320px]`}>THE DETAILS</h3>
          <ul className="list-none m-0 p-0 flex flex-wrap gap-2 md:absolute md:left-0 md:top-[346px] md:flex-nowrap md:gap-[calc(10px*var(--s))]">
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
              <h3 className={`${label} uppercase md:absolute md:left-0 md:top-[406px]`}>{config.colours.label}</h3>
              <div
                role="group"
                aria-label={config.colours.label}
                className="flex gap-2 md:absolute md:left-0 md:top-[432px] md:gap-[calc(10px*var(--s))]"
              >
                {config.colours.options.map((c) => {
                  const selected = c.id === colourId;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      aria-label={c.label}
                      aria-pressed={selected}
                      onClick={() => setColourId(c.id)}
                      // Selected swatch picks up the brand pink edge plus a soft outward glow, as on the spec's dark cards.
                      style={
                        selected
                          ? { boxShadow: "0 0 0 1px rgba(230,0,126,0.55), 0 0 6px rgba(230,0,126,0.55), 0 0 16px rgba(230,0,126,0.35)" }
                          : undefined
                      }
                      className={`${INTER} relative flex items-center gap-2 h-[40px] px-[14px] rounded-[4px] bg-white text-left transition-[color,background-color,border-color,box-shadow] duration-200 md:block md:px-0 md:w-[calc(112px*var(--s))] md:h-[44px] md:border ${
                        selected ? "border-[1.5px] border-[#E6007E]" : "border border-[#E0E0E0] md:border-[#D0D0D0] hover:border-[#888888]"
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
              <h3 className={`${label} md:absolute md:left-0 md:top-[406px]`}>HOW IT WORKS</h3>
              <ol className="list-none m-0 p-0 flex gap-2 md:absolute md:left-0 md:top-[432px] md:gap-[calc(11px*var(--s))]">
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
              aria-label={`Add ${config.cartName} to cart`}
              onClick={track}
              className={`${INTER} flex flex-1 items-center justify-center gap-[10px] h-[52px] px-5 rounded-[4px] bg-[#E6007E] hover:bg-[#cc0070] text-white text-[16px] leading-[19px] font-bold transition-colors md:absolute md:left-0 md:top-[500px] md:w-[calc(394px*var(--s))] md:h-[58px] md:pb-[2px] md:text-[20px] md:leading-[24px]`}
            >
              {/* Same as the home page: the cart pops in before the label on hover (global .btn-arrow rule). */}
              <span className="btn-arrow md:mt-[2.8px]">
                <CartIcon />
              </span>
              Add to cart
            </a>
            <a
              href={buyNowUrl(variantId)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Buy ${config.cartName} now`}
              onClick={track}
              className={`${INTER} flex flex-1 items-center justify-center gap-[10px] h-[52px] px-5 rounded-[4px] bg-[#111111] hover:bg-black text-white text-[16px] leading-[19px] font-bold transition-colors md:absolute md:left-[calc(408px*var(--s))] md:top-[500px] md:w-[calc(226px*var(--s))] md:h-[58px] md:pb-[2px] md:text-[20px] md:leading-[24px]`}
            >
              Buy now
              <SmallArrow className="btn-arrow w-[13px] h-[11px] md:w-[14px] md:h-[12px]" />
            </a>
          </div>

          <a
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View details of ${config.cartName}`}
            onClick={track}
            className={`${INTER} flex items-center justify-center h-[52px] px-5 rounded-[4px] border-[1.5px] border-[#111111] bg-white hover:bg-[#111111] text-[#111111] hover:text-white text-[16px] leading-[19px] font-bold transition-colors md:absolute md:left-0 md:top-[570px] md:w-full md:h-[58px] md:text-[20px] md:leading-[24px]`}
          >
            {/* One span, so ButtonArrows doesn't hide this arrow until hover: it is always shown here. */}
            <span className="inline-flex items-center gap-[10px]">
              View details
              <SmallArrow className="w-[13px] h-[11px] md:w-[14px] md:h-[12px]" />
            </span>
          </a>

          <PairBox pair={config.pair} />

          <p className={`${INTER} m-0 text-[12px] leading-[15px] text-[#666666] md:absolute md:left-0 md:top-[738px] md:text-[14px] md:leading-[17px]`}>
            {config.footnote}
          </p>
        </div>
      </div>
    </section>
  );
}

function PairBox({ pair }: { pair: ProductDetailConfig["pair"] }) {
  const className =
    "relative flex items-center justify-between gap-3 px-4 py-[14px] rounded-[10px] border border-[#E0E0E0] bg-white md:block md:p-0 md:h-[78px] md:rounded-[12px] md:absolute md:left-0 md:top-[646px] md:w-full";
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
      {pair.href && <SmallArrow className="btn-arrow shrink-0 w-[14px] h-[12px] text-[#E6007E] md:hidden" />}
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
