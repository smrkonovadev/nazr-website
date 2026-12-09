import Image from "next/image";
import type { ReactNode } from "react";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";
import { NAZR_360, ON_ME, SIP_CHECK, formatPrice } from "./products";

// Figma WebReDesign "04 Choose Your Safety Tool" (node 260:1038). The grey band runs from y 3373 to
// 3824 of the Figma page (1440 x 451). The table spans x 417 to 1385; its columns end at the two
// dividers (x 899 and 1141), so the product columns are centred on 786, 1020 and 1263.

const COLUMNS = [
  { product: ON_ME, thumb: "w-[26px] md:w-[37.91px]" },
  { product: SIP_CHECK, thumb: "w-[44px] md:w-[63.46px]" },
  { product: NAZR_360, thumb: "w-[51px] md:w-[74.12px]" },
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

export function ShopCompare() {
  return (
    <section className="relative w-full bg-[#F5F5F5] text-[#111111] px-5 pt-12 pb-14 md:p-0 md:h-[451px]">
      <h2 className={`${ANTON} m-0 uppercase text-[44px] leading-[48px] md:absolute md:left-[40px] md:top-[93.5px] md:text-[64px] md:leading-[65px] md:whitespace-nowrap`}>
        Choose your
        <br />
        safety tool.
      </h2>
      <p className={`${INTER} m-0 mt-4 text-[16px] leading-[23px] text-[#252525] md:mt-0 md:absolute md:left-[40px] md:top-[235.5px] md:text-[18px] md:leading-[25px] md:whitespace-nowrap`}>
        Compare the tools, explore their <br className="hidden md:block" />
        features and find what suits <br className="hidden md:block" />
        your everyday needs.
      </p>

      <span aria-hidden="true" className="hidden md:block absolute left-[899px] top-[20px] w-px h-[330px] bg-[#BDBDBD]/50" />
      <span aria-hidden="true" className="hidden md:block absolute left-[1141px] top-[32px] w-px h-[330px] bg-[#BDBDBD]/50" />

      <table className={`${INTER} mt-8 w-full table-fixed border-collapse text-[12px] leading-[16px] md:mt-0 md:absolute md:left-[417px] md:top-[36px] md:w-[968px] md:text-[15px] md:leading-[18px]`}>
        <colgroup>
          <col className="w-[34%] md:w-[256px]" />
          <col className="md:w-[226px]" />
          <col className="md:w-[242px]" />
          <col className="md:w-[244px]" />
        </colgroup>
        <thead>
          <tr>
            <td className="p-0" />
            {COLUMNS.map(({ product, thumb }) => (
              <th key={product.id} scope="col" className="p-0 pb-2 align-top text-center font-normal md:h-[116px] md:pb-0">
                <span className={`relative block mx-auto h-[50px] md:h-[72px] ${thumb}`}>
                  <Image src={product.image} alt="" fill sizes="75px" className="object-fill" />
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
            {COLUMNS.map(({ product }) => (
              <td key={product.id} className="p-0 pt-4 text-center md:pt-[20px]">
                <a
                  href={`#${product.id}`}
                  aria-label={`View ${product.name}`}
                  className="group inline-flex items-start gap-1 md:gap-[7px] text-[#EC008C] font-bold"
                >
                  <span className="border-b-[1.4px] border-[#EC008C] pb-[2px] text-[13px] md:text-[15px] whitespace-nowrap">
                    View<span className="hidden md:inline"> Product</span>
                  </span>
                  <SmallArrow className="mt-[2.5px] w-[11px] h-[9.4px] md:mt-[4.1px] md:w-[13.8px] md:h-[11.8px] transition-transform group-hover:translate-x-[2px]" />
                </a>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </section>
  );
}
