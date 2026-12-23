import Image from "@/components/ui/ZoomImage";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";
import { NAZR_360, ON_ME, SIP_CHECK, formatPrice, type ShopProduct } from "./products";
import { MobileToolCarousel } from "./MobileToolCarousel";

// Figma WebReDesign shop page, "EXPLORE THE THREE TOOLS." and cards 260:814 / 260:832 / 260:851.
// The section runs from y 496 to 913 of the Figma page (1440 x 417).

type Card = {
  product: ShopProduct;
  /** Alt text for the card photo (SEO spec). */
  alt: string;
  /** Accessible name of the "Shop Now" button (SEO spec). */
  shopLabel: string;
  lines: [string, string];
  note?: string;
  /** Card x on the 1440 canvas. */
  left: string;
  panel: string;
  /** Desktop box of the product art inside the 226 x 282 image panel. */
  imageBox: string;
  /** Card art when it differs from the shared product image. */
  image?: string;
};

const CARDS: Card[] = [
  {
    product: ON_ME,
    alt: "NAZR On Me silver safety spray, a pepper spray bag charm",
    shopLabel: "Shop On Me safety spray",
    lines: ["Your everyday", "safety spray."],
    left: "md:left-[71px]",
    panel: "bg-[#EBD2DB]",
    imageBox: "md:left-[26px] md:top-[37px] md:w-[174px] md:h-[232px]",
  },
  {
    product: SIP_CHECK,
    alt: "NAZR Sip Check anti-spiking drink sticker, a drink cover for your glass",
    shopLabel: "Shop Sip Check anti-spiking drink sticker",
    lines: ["Anti-spiking", "drink sticker."],
    note: "Pack of 11",
    left: "md:left-[519px]",
    panel: "bg-[#EEDDFF]",
    imageBox: "md:left-[18px] md:top-[48.42px] md:w-[190px] md:h-[215.58px]",
  },
  {
    product: NAZR_360,
    alt: "NAZR 360° safety gift set with silver On Me safety spray and Sip Check stickers",
    shopLabel: "Shop the NAZR 360° safety gift set",
    lines: ["Two safety tools.", "One bundle."],
    left: "md:left-[967px]",
    panel: "bg-[#111111]",
    imageBox: "md:left-[15.8px] md:top-[64.6px] md:w-[196.6px] md:h-[184px]",
    image: "/product360/bundle-kit-silver.webp",
  },
];

function Star({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 16.8 16" className={className} aria-hidden="true">
      <path d="M8.4 0L11 5.3L16.8 6.1L12.6 10.2L13.6 16L8.4 13.3L3.2 16L4.2 10.2L0 6.1L5.8 5.3L8.4 0Z" fill="#EC008C" />
    </svg>
  );
}

function ToolCard({ card }: { card: Card }) {
  const { product } = card;
  return (
    <article
      className={`group relative flex w-full h-[230px] rounded-[16px] bg-[#F5F5F5] md:block md:absolute md:top-[97px] md:w-[424px] md:h-[282px] ${card.left}`}
    >
      <div className={`relative shrink-0 w-[140px] h-full rounded-[16px] overflow-hidden md:absolute md:left-0 md:top-0 md:w-[226px] md:h-[282px] ${card.panel}`}>
        <div className={`absolute inset-3 md:inset-auto ${card.imageBox}`}>
          <Image src={card.image ?? product.image} alt={card.alt} fill sizes="200px" className="object-fill transition-[scale] duration-500 ease-out group-hover:scale-[1.06]" />
        </div>
      </div>

      <div className="flex flex-col justify-center min-w-0 py-4 pl-4 pr-3 md:contents">
        <h3 className={`${ANTON} m-0 text-[30px] leading-[40px] text-[#111111] md:absolute md:left-[248px] md:top-[20px] md:text-[36px] md:leading-[54px] md:whitespace-nowrap`}>
          <a href={`#${product.id}`}>{product.name}</a>
        </h3>
        <p className={`${INTER} m-0 text-[16px] leading-[22px] text-[#252525] md:absolute md:left-[248px] md:top-[71.5px] md:leading-[22px] md:whitespace-nowrap`}>
          {card.lines[0]} <br className="hidden md:block" />
          {card.lines[1]}
        </p>

        <p className={`${INTER} m-0 mt-2 flex items-start gap-[6px] md:mt-0 md:gap-[7.6px] md:absolute md:left-[247.6px] md:top-[137px]`}>
          <Star className="mt-[2px] w-[14px] h-[13.3px] md:mt-[1px] md:w-[16.8px] md:h-[16px]" />
          <span className="text-[14px] leading-[18px] font-bold text-[#111111] md:text-[17px] md:leading-[21px]">
            <span className="sr-only">Rated </span>
            {product.rating}
          </span>
          <span className="text-[13px] leading-[18px] text-[#6B6B6B] md:mt-[1px] md:text-[16px] md:leading-[19px] md:whitespace-nowrap">
            ({product.reviewCount} reviews)
          </span>
        </p>

        <p className={`${INTER} m-0 mt-1 flex items-baseline gap-[7.5px] md:mt-0 md:absolute md:left-[248px] md:top-[174px]`}>
          <span className="text-[24px] leading-[30px] font-bold text-[#111111] md:text-[32px] md:leading-[39px]">
            {formatPrice(product.price)}
          </span>
          {card.note && (
            <span className="text-[12px] leading-[15px] text-[#6B6B6B] md:-translate-y-[1.5px] md:text-[14px] md:leading-[17px] md:whitespace-nowrap">
              {card.note}
            </span>
          )}
        </p>

        {/* 158 x 46, label centred; the arrow pops in on hover like every other button. */}
        <a
          href={`#${product.id}`}
          aria-label={card.shopLabel}
          className="relative flex items-center justify-center gap-[7px] mt-3 w-[158px] h-[46px] px-4 shrink-0 rounded-[4px] bg-[#111111] hover:bg-black text-white transition-colors md:mt-0 md:absolute md:left-[248px] md:top-[222px]"
        >
          <span className={`${INTER} text-[17px] leading-none font-bold whitespace-nowrap`}>Shop Now</span>
          <SmallArrow className="btn-arrow shrink-0 w-[13.8px] h-[11.8px]" />
        </a>
      </div>
    </article>
  );
}

export function ShopToolCards() {
  return (
    // One anchor for both layouts: the hero's "Explore Products" button (and the reviews and final CTA
    // buttons) link to #products.
    <div id="products">
      <MobileToolCarousel />
      <ToolCardsDesktop />
    </div>
  );
}

function ToolCardsDesktop() {
  return (
    <section className="relative w-full bg-white max-md:hidden md:h-[417px]">
      <h2 className={`${ANTON} m-0 uppercase text-[36px] leading-[44px] text-[#111111] md:absolute md:left-[73px] md:top-[25px] md:text-[44px] md:leading-[66px] md:whitespace-nowrap`}>
        Explore the three tools.
      </h2>
      <div className="mt-6 flex flex-col gap-4 md:mt-0 md:block">
        {CARDS.map((card) => (
          <ToolCard key={card.product.id} card={card} />
        ))}
      </div>
    </section>
  );
}
