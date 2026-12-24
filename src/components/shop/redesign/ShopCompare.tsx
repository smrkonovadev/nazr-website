import Image from "@/components/ui/ZoomImage";
import type { ReactNode } from "react";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";
import { NAZR_360, ON_ME, SIP_CHECK, formatPrice } from "./products";

// Figma WebReDesign "04 Choose Your Safety Tool" (node 260:1038). The grey band runs from y 3373 to
// 3824 of the Figma page (1440 x 451). The table spans x 417 to 1385; its columns end at the two
// dividers (x 899 and 1141), so the product columns are centred on 786, 1020 and 1263. The heading,
// copy and table are desktop only; mobile has its own block below.

// viewLabel: accessible name of each "View Product" link (SEO spec).
const COLUMNS = [
  { product: ON_ME, image: "/images/shop-new/on-me-pink-cutout.webp", thumb: "w-[26px] md:w-[37.91px]", viewLabel: "View On Me safety spray" },
  { product: SIP_CHECK, image: SIP_CHECK.image, thumb: "w-[44px] md:w-[63.46px]", viewLabel: "View Sip Check" },
  { product: NAZR_360, image: "/images/shop-new/nazr-360-compare.webp", thumb: "w-[51px] md:w-[74.12px]", viewLabel: "View NAZR 360° bundle" },
];

const ICON = { fill: "none", stroke: "#E6007E", strokeWidth: 1.6, strokeLinejoin: "round" as const };

function ShieldIcon() {
  return (
    <svg viewBox="0 0 15.6 17.6" className="w-[15.6px] h-[17.6px] md:ml-[16.2px]" aria-hidden="true">
      <path {...ICON} d="M7.8 0.8L14.8 3.3V8.3C14.8 13.3 7.8 16.8 7.8 16.8C7.8 16.8 0.8 13.3 0.8 8.3V3.3L7.8 0.8Z" />
    </svg>
  );
}

function CupIcon() {
  return (
    <svg viewBox="0 0 13.6 16.6" className="w-[13.6px] h-[16.6px] ml-[1px] md:ml-[17.2px]" aria-hidden="true">
      <path {...ICON} d="M0.3 4.8H13.3M0.8 0.8H12.8L11.3 15.8H2.3L0.8 0.8Z" />
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg viewBox="0 0 17.6 17.1" className="w-[17.6px] h-[17.1px] -ml-[1px] md:ml-[15.2px]" aria-hidden="true">
      <path {...ICON} d="M0.8 8.8L8.8 12.8L16.8 8.8M0.8 12.3L8.8 16.3L16.8 12.3M8.8 0.8L16.8 4.8L8.8 8.8L0.8 4.8L8.8 0.8Z" />
    </svg>
  );
}

function TagIcon() {
  return (
    <svg viewBox="0 0 15.6 15.6" className="w-[15.6px] h-[15.6px] md:ml-[16.2px]" aria-hidden="true">
      <path {...ICON} fill="#EC008C" fillOpacity={0.25} d="M0.8 0.8H7.8L14.8 7.8L7.8 14.8L0.8 7.8V0.8Z" />
    </svg>
  );
}

function Yes() {
  return (
    <svg viewBox="0 0 18 18" className="inline-block align-middle w-[18px] h-[18px]" role="img" aria-label="Yes">
      <circle cx="9" cy="9" r="9" fill="#E6007E" />
      <path d="M5 9L8 12L13 6" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function No() {
  return (
    <span role="img" aria-label="No" className="inline-block align-middle w-[12px] h-[1.4px] bg-[#252525]" />
  );
}

type Row = { label: string; icon: ReactNode; height: string; cells: ReactNode[] };

const ROWS: Row[] = [
  { label: "Personal safety spray", icon: <ShieldIcon />, height: "md:h-[40px]", cells: [<Yes key="a" />, <No key="b" />, <Yes key="c" />] },
  { label: "Anti-spiking drink sticker", icon: <CupIcon />, height: "md:h-[40px]", cells: [<No key="a" />, <Yes key="b" />, <Yes key="c" />] },
  {
    label: "What it's best for",
    icon: <LayersIcon />,
    height: "md:h-[56px]",
    cells: [
      "On-the-go safety",
      <>
        Drink safety on <br />
        nights out
      </>,
      <>
        Both tools, <br />
        together
      </>,
    ],
  },
  {
    label: "Price",
    icon: <TagIcon />,
    height: "md:h-[40px]",
    cells: COLUMNS.map(({ product }) => (
      <span key={product.id} className="text-[14px] md:text-[16px] leading-[19px] font-bold">
        {formatPrice(product.price)}
      </span>
    )),
  },
];

// Mobile: "Compare" (423:11006) of "ShopPage - mobile". Three price cards, then each row as a white bar
// whose three cells sit under the cards.
// shopLabel: accessible name of each "Shop now" link, as on the tool cards (SEO spec).
const CARDS = [
  { product: ON_ME, tag: "01", image: "top-[7px] w-[49.4px] h-[94px]", best: false, shopLabel: "Shop On Me safety spray" },
  { product: SIP_CHECK, tag: "02", image: "top-[7px] w-[82.9px] h-[94px]", best: false, shopLabel: "Shop Sip Check anti-spiking drink sticker" },
  { product: NAZR_360, tag: "BEST VALUE", image: "top-[9.8px] w-[91px] h-[88.4px]", best: true, shopLabel: "Shop the NAZR 360° safety gift set" },
];

const COLS = "grid grid-cols-3 gap-[10.5px] px-[2px]";

function Check({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 20 20" className="w-5 h-5" role="img" aria-label={`${name}: yes`}>
      <circle cx="10" cy="10" r="10" fill="#E6007E" />
      <path d="M5.5 10.2L8.5 13L14.5 7" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Dash({ name }: { name: string }) {
  return <span role="img" aria-label={`${name}: no`} className="block w-[14px] h-[2px] rounded-full bg-[#BDBDBD]" />;
}

const SPRAY = [true, false, true];
const STICKER = [false, true, true];
const BEST_FOR: ReactNode[] = [
  <>On-the-go<br />safety</>,
  <>Drink safety<br />on nights out</>,
  <>Both tools,<br />together</>,
];

/** Each bar: its label, height, top margins of label and bar, and the cell for column i. */
const BARS: { label: string; height: string; gaps: [string, string]; cell: (i: number, name: string) => ReactNode }[] = [
  {
    label: "Personal safety spray",
    height: "h-[43px]",
    gaps: ["mt-4", "mt-1"],
    cell: (i, name) => (SPRAY[i] ? <Check name={name} /> : <Dash name={name} />),
  },
  {
    label: "Anti-spiking drink sticker",
    height: "h-[43px]",
    gaps: ["mt-[7px]", "mt-2"],
    cell: (i, name) => (STICKER[i] ? <Check name={name} /> : <Dash name={name} />),
  },
  {
    label: "Best for",
    height: "h-[44px]",
    gaps: ["mt-3", "mt-[2px]"],
    cell: (i, name) => (
      <>
        <span className="sr-only">{name}: </span>
        {BEST_FOR[i]}
      </>
    ),
  },
];

function CompareMobile() {
  return (
    <div className="px-4 pt-[18px] pb-[26px] md:hidden">
      <p className={`translate-y-[-10px] md:translate-y-[0px] ${INTER} m-0 flex items-center justify-center gap-2 text-[14px] font-bold tracking-normal leading-[13px] text-[#E6007E]`}>
        <span aria-hidden="true" className="w-[22px] h-[3px] bg-[#E6007E]" />
        COMPARE THE TOOLS
      </p>
      <h2 className={`${ANTON} m-0 mt-[6px] text-center uppercase text-[36px] leading-[43px]`}>
        Choose your
        <br />
        safety tool.
      </h2>
      <p className={`${INTER} m-0 mt-[10px] text-center text-[16px] leading-[18px] text-[#5C5C5C]`}>
        Compare the tools, explore their features and
        <br />
        find what suits your everyday needs.
      </p>

      <ul className={`list-none m-0 mt-[22px] ${COLS}`}>
        {CARDS.map(({ product, tag, image, best }) => (
          <li
            key={product.id}
            className={`group flex flex-col items-center h-[225px] rounded-[14px] border ${best ? "bg-[#FDEAF4] border-[#E6007E]" : "bg-white border-[#E4E4E4]"}`}
          >
            <p className={`${INTER} m-0 mt-[10px] text-[16px] leading-[16px] font-bold ${best ? "text-[#E6007E]" : "text-[#5C5C5C]"}`}>{tag}</p>
            <div className={`relative mt-[5px] self-stretch mx-[5px] h-[108px] rounded-[10px] overflow-hidden ${best ? "bg-white" : "bg-[#F5F5F5]"}`}>
              <div className={`absolute left-1/2 -translate-x-1/2 ${image}`}>
                <Image src={product.image} alt="" fill sizes="92px" className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.08]" />
              </div>
            </div>
            <h3 className={`${ANTON} m-0 mt-[5px] text-[20px] leading-[30px] whitespace-nowrap`}>{product.name}</h3>
            <p className={`${INTER} m-0 flex flex-col items-center`}>
              <span className="text-[11px] leading-[13px] text-[#9A9A9A] line-through decoration-[#9A9A9A]">
                <span className="sr-only">Was </span>
                {formatPrice(product.originalPrice)}
              </span>
              <span className="mt-[2px] text-[22px] leading-[27px] font-bold">{formatPrice(product.price)}</span>
            </p>
          </li>
        ))}
      </ul>

      {BARS.map((bar) => (
        <div key={bar.label}>
          <p className={`${INTER} m-0 px-[2px] text-[12px] leading-[15px] font-bold ${bar.gaps[0]}`}>{bar.label}</p>
          <ul className={`list-none m-0 rounded-[10px] bg-white ${bar.height} ${COLS} ${bar.gaps[1]}`}>
            {CARDS.map(({ product }, i) => (
              <li
                key={product.id}
                className={`${INTER} relative flex items-center justify-center text-center text-[12px] leading-[15px] text-[#333333] ${
                  i < 2 ? "after:absolute after:right-[-5.75px] after:top-1/2 after:-translate-y-1/2 after:w-px after:h-[25px] after:bg-[#E4E4E4]" : ""
                }`}
              >
                {bar.cell(i, product.name)}
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className={`mt-[22px] ${COLS}`}>
        {CARDS.map(({ product, best, shopLabel }) => (
          <a
            key={product.id}
            href={`#${product.id}`}
            aria-label={shopLabel}
            className={`${INTER} flex items-center justify-center h-[42px] rounded-[4px] text-white text-[12px] leading-[15px] font-bold transition-colors ${
              best ? "bg-[#E6007E] hover:bg-[#cc0070]" : "bg-[#111111] hover:bg-black"
            }`}
          >
            Shop now
          </a>
        ))}
      </div>
    </div>
  );
}

export function ShopCompare() {
  return (
    <section id="compare" className="relative w-full bg-[#F5F5F5] text-[#111111] md:h-[451px]">
      <CompareMobile />

      <h2 className={`${ANTON} m-0 uppercase text-[44px] leading-[48px] max-md:hidden md:absolute md:left-[40px] md:top-[93.5px] md:text-[64px] md:leading-[65px] md:whitespace-nowrap`}>
        Choose your
        <br />
        safety tool.
      </h2>
      <p className={`${INTER} m-0 mt-4 text-[16px] leading-[23px] text-[#252525] max-md:hidden md:mt-0 md:absolute md:left-[40px] md:top-[235.5px] md:leading-[22px] md:whitespace-nowrap`}>
        Compare the tools, explore their <br className="hidden md:block" />
        features and find what suits <br className="hidden md:block" />
        your everyday needs.
      </p>

      <span aria-hidden="true" className="hidden md:block absolute left-[899px] top-[20px] w-px h-[330px] bg-[#BDBDBD]/50" />
      <span aria-hidden="true" className="hidden md:block absolute left-[1141px] top-[32px] w-px h-[330px] bg-[#BDBDBD]/50" />

      <table className={`${INTER} mt-8 w-full max-md:hidden table-fixed border-collapse text-[12px] leading-[16px] md:mt-0 md:absolute md:left-[417px] md:top-[36px] md:w-[968px] md:text-[15px] md:leading-[18px]`}>
        <colgroup>
          <col className="w-[34%] md:w-[256px]" />
          <col className="md:w-[225px]" />
          <col className="md:w-[242px]" />
          <col className="md:w-[245px]" />
        </colgroup>
        <thead>
          <tr>
            <td className="p-0" />
            {COLUMNS.map(({ product, image, thumb }) => (
              <th key={product.id} scope="col" className="group p-0 pb-2 align-top text-center font-normal md:h-[116px] md:pb-0">
                <span className={`relative block mx-auto h-[50px] md:h-[72px] ${thumb}`}>
                  <Image src={image} alt="" fill sizes="75px" className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08]" />
                </span>
                <span className={`${ANTON} block mt-[6px] text-[15px] leading-[22px] whitespace-nowrap md:mt-[8px] md:text-[22px] md:leading-[33px]`}>
                  {product.name}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row) => (
            <tr key={row.label} className="border-y border-[#BDBDBD]/60">
              <th scope="row" className={`p-0 py-2 text-left font-normal md:py-0 ${row.height}`}>
                <span className="flex items-center gap-2 md:gap-0">
                  <span className="flex shrink-0 w-[18px] md:w-[52px]">{row.icon}</span>
                  <span className="md:whitespace-nowrap">{row.label}</span>
                </span>
              </th>
              {row.cells.map((cell, i) => (
                <td key={i} className="p-0 py-2 text-center md:py-0">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
          <tr>
            <td className="p-0" />
            {COLUMNS.map(({ product, viewLabel }) => (
              <td key={product.id} className="p-0 pt-4 text-center md:pt-[20px]">
                <a
                  href={`#${product.id}`}
                  aria-label={viewLabel}
                  // ba-slide: on desktop the hidden arrow gives back its 20.8px (13.8 + 7 gap), so the label alone
                  // is centred in the column; on hover the arrow slides in and label + arrow centre together.
                  className="group ba-slide [--slide:20.8px] inline-flex items-start gap-1 md:gap-[7px] text-[#EC008C] hover:text-[#EC008C] font-bold"
                >
                  <span className="border-b-[1.4px] border-[#EC008C] pb-[2px] text-[13px] md:text-[15px] whitespace-nowrap">
                    View<span className="hidden md:inline"> Product</span>
                  </span>
                  <SmallArrow className="btn-arrow mt-[2.5px] w-[11px] h-[9.4px] md:mt-[4.1px] md:w-[13.8px] md:h-[11.8px]" />
                </a>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </section>
  );
}
