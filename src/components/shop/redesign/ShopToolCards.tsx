import Image from "next/image";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";
import { NAZR_360, ON_ME, SIP_CHECK, formatPrice, type ShopProduct } from "./products";

// Figma WebReDesign shop page, "EXPLORE THE THREE TOOLS." and cards 260:814 / 260:832 / 260:851.
// The section runs from y 496 to 913 of the Figma page (1440 x 417).

type Card = {
  product: ShopProduct;
  lines: [string, string];
  note?: string;
  /** Card x on the 1440 canvas. */
  left: string;
  panel: string;
  /** Desktop box of the product art inside the 226 x 282 image panel. */
  imageBox: string;
};

const CARDS: Card[] = [
  {
    product: ON_ME,
    lines: ["Your everyday", "safety spray."],
    left: "md:left-[71px]",
    panel: "bg-[#EBD2DB]",
    imageBox: "md:left-[49.82px] md:top-[24px] md:w-[126.37px] md:h-[240px]",
  },
  {
    product: SIP_CHECK,
    lines: ["Anti-spiking", "drink sticker."],
    note: "Pack of 11",
    left: "md:left-[519px]",
    panel: "bg-[#EEDDFF]",
    imageBox: "md:left-[18px] md:top-[48.42px] md:w-[190px] md:h-[215.58px]",
  },
  {
    product: NAZR_360,
    lines: ["Two safety tools.", "One bundle."],
    left: "md:left-[967px]",
    panel: "bg-[#111111]",
    imageBox: "md:left-[18px] md:top-[79.43px] md:w-[190px] md:h-[184.57px]",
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
      className={`relative flex w-full h-[230px] rounded-[16px] bg-[#F5F5F5] md:block md:absolute md:top-[97px] md:w-[424px] md:h-[282px] ${card.left}`}
    >
      <div className={`relative shrink-0 w-[140px] h-full rounded-[16px] overflow-hidden md:absolute md:left-0 md:top-0 md:w-[226px] md:h-[282px] ${card.panel}`}>
        <div className={`absolute inset-3 md:inset-auto ${card.imageBox}`}>
          <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 767px) 120px, 190px" className="object-contain md:object-fill" />
        </div>
      </div>

      <div className="flex flex-col justify-center min-w-0 py-4 pl-4 pr-3 md:contents">
        <h3 className={`${ANTON} m-0 text-[30px] leading-[40px] text-[#111111] md:absolute md:left-[248px] md:top-[20px] md:text-[36px] md:leading-[54px] md:whitespace-nowrap`}>
          {product.name}
        </h3>
        <p className={`${INTER} m-0 text-[14px] leading-[19px] text-[#252525] md:absolute md:left-[248px] md:top-[71.5px] md:text-[17px] md:leading-[24px] md:whitespace-nowrap`}>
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

        <a
          href={`#${product.id}`}
          aria-label={`Shop ${product.name}`}
          className="relative block mt-3 w-[158px] h-[46px] shrink-0 rounded-[7px] bg-[#111111] hover:bg-black text-white transition-colors md:mt-0 md:absolute md:left-[248px] md:top-[222px]"
        >
          <span className={`${ANTON} absolute left-[35.5px] top-[12.1px] text-[17px] leading-[26px] whitespace-nowrap`}>Shop Now</span>
          <SmallArrow className="absolute left-[119.3px] top-[17.1px] w-[13.8px] h-[11.8px]" />
        </a>
      </div>
    </article>
  );
}

// Mobile: "Frame 1073716686" (423:10783) of "ShopPage - mobile", a dark 393 x 354 strip of three small
// cards. The Figma card art stretches each product to its box; here they keep their proportions.
const STRIP: { product: ShopProduct; imageBox: string }[] = [
  { product: ON_ME, imageBox: "left-[23px] top-[4px] w-[72px] h-[104px]" },
  { product: SIP_CHECK, imageBox: "left-[8px] top-[8px] w-[99px] h-[104px]" },
  { product: NAZR_360, imageBox: "left-[8px] top-[8px] w-[99px] h-[104px]" },
];

function MobileToolStrip() {
  return (
    <section aria-label="The three tools" className="relative w-full bg-[#111111] px-4 pt-[66px] pb-[30px] md:hidden">
      <span aria-hidden="true" className="block h-px bg-[#252525]" />
      <ul className="list-none m-0 p-0 mt-[15px] grid grid-cols-3 gap-2">
        {STRIP.map(({ product, imageBox }) => (
          <li key={product.id} className="relative h-[242px] rounded-[10px] bg-[#252525]">
            <div className="absolute left-px top-px right-px h-[119px] rounded-[9px] bg-[#1B1B1B]">
              <div className={`absolute ${imageBox}`}>
                <Image src={product.image} alt={product.imageAlt} fill sizes="100px" className="object-contain" />
              </div>
            </div>
            <span aria-hidden="true" className="absolute left-[8px] top-[4px] w-1 h-1 rounded-full bg-[#E6007E]" />
            <span aria-hidden="true" className="absolute left-[9px] right-[9px] top-[119px] h-[2px] rounded-full bg-[#E6007E]" />

            <h3 className={`${ANTON} absolute left-[8px] top-[126px] m-0 text-[20px] leading-[26px] text-white whitespace-nowrap`}>
              {product.name}
            </h3>
            <p className={`${INTER} absolute left-[9px] top-[152px] m-0 flex items-center gap-[5px] text-[12px] leading-[15px] text-[#BDBDBD]`}>
              <Star className="w-[10.4px] h-[9.9px]" />
              <span>
                <span className="sr-only">Rated </span>
                {product.rating}
              </span>
            </p>
            <p className={`${INTER} absolute left-[8px] top-[171px] m-0 text-[16px] leading-[19px] font-bold text-white`}>
              {formatPrice(product.price)}
            </p>
            <a
              href={`#${product.id}`}
              aria-label={`Shop ${product.name}`}
              className={`${INTER} absolute left-[7px] right-[7px] top-[199px] h-[30px] flex items-center justify-center gap-[5px] rounded-[7px] bg-[#1B1B1B] hover:bg-black text-[#E6007E] text-[12px] leading-[15px] font-bold transition-colors`}
            >
              Shop Now
              <SmallArrow className="ml-px w-[11px] h-[9.4px]" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ShopToolCards() {
  return (
    // One anchor for both layouts: the hero's "Explore Products" button links to #tools.
    <div id="tools">
      <MobileToolStrip />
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
