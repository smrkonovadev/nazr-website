import Image from "@/components/ui/ZoomImage";
import type { ReactNode } from "react";
import { ANTON, INTER } from "@/components/home/shared";

// Figma WebReDesign "05 Why NAZR" (node 260:1094), 1440 x 265.

const STROKE = { fill: "none", stroke: "white", strokeWidth: 1.7, strokeLinejoin: "round" as const };

function BagIcon() {
  return (
    <svg viewBox="0 0 23.68 27.7" className="w-[23.68px] h-[27.7px]" aria-hidden="true">
      <path
        {...STROKE}
        d="M6.85 8.85V5.85C6.85 4.52 7.37 3.25 8.31 2.31C9.25 1.38 10.52 0.85 11.84 0.85C13.17 0.85 14.44 1.38 15.38 2.31C16.31 3.25 16.84 4.52 16.84 5.85V8.85M0.85 8.85H22.83L20.84 26.85H2.85L0.85 8.85Z"
      />
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg viewBox="0 0 23.68 23.2" className="w-[23.68px] h-[23.2px]" aria-hidden="true">
      <path {...STROKE} d="M0.85 11.85L11.84 17.35L22.83 11.85M0.85 16.85L11.84 22.35L22.83 16.85M11.84 0.85L22.83 6.35L11.84 11.85L0.85 6.35L11.84 0.85Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 17.69 27.7" className="w-[17.69px] h-[27.7px]" aria-hidden="true">
      <path
        {...STROKE}
        strokeLinejoin="miter"
        d="M3.85 0.85H13.84C15.5 0.85 16.84 2.19 16.84 3.85V23.85C16.84 25.51 15.5 26.85 13.84 26.85H3.85C2.19 26.85 0.85 25.51 0.85 23.85V3.85C0.85 2.19 2.19 0.85 3.85 0.85Z"
      />
      <circle cx="8.85" cy="21.85" r="1.3" fill="white" />
    </svg>
  );
}

type Point = { title: string; text: string; icon: ReactNode; iconBox: string; top: string };

// Icon boxes are the Figma vectors grown by half their 1.7px stroke.
const POINTS: Point[] = [
  { title: "Everyday carry", text: "Compact, easy and discreet.", icon: <BagIcon />, iconBox: "md:left-[997.45px] md:top-[41.15px]", top: "md:top-[33px]" },
  { title: "Thoughtful product design", text: "Built for real situations.", icon: <LayersIcon />, iconBox: "md:left-[997.45px] md:top-[123.15px]", top: "md:top-[111px]" },
  { title: "Physical tools + technology", text: "Work together for your safety.", icon: <PhoneIcon />, iconBox: "md:left-[1000.45px] md:top-[198.15px]", top: "md:top-[189px]" },
];

export function ShopWhyNazr() {
  return (
    <section className="relative w-full bg-[#111111] text-white pb-12 md:p-0 md:h-[265px]">
      <div className="group relative w-full h-[220px] md:absolute md:left-0 md:top-0 md:w-[533px] md:h-[265px] overflow-hidden">
        <span aria-hidden="true" className="hidden md:block absolute left-0 top-0 w-[519.64px] h-[264px] bg-[linear-gradient(153deg,rgba(236,0,140,0.75),rgba(236,0,140,0.25))]" />
        <div className="absolute inset-0 md:inset-auto md:left-0 md:top-[1px] md:w-[533px] md:h-[264px]">
          <Image
            src="/images/shop-new/why-nazr.jpg"
            alt="Woman in sunglasses against a pink background"
            fill
            sizes="(max-width: 767px) 100vw, 533px"
            className="object-cover object-[50%_30%] transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
        </div>
      </div>

      <h2 className={`${ANTON} m-0 mt-8 px-5 uppercase text-[64px] leading-[80px] md:mt-0 md:p-0 md:absolute md:left-[539.63px] md:top-[80px] md:text-[88px] md:leading-[132px] md:whitespace-nowrap`}>
        Why NAZR?
      </h2>

      <ul className={`${INTER} list-none m-0 mt-4 px-5 md:mt-0 md:p-0`}>
        {POINTS.map((point, i) => (
          <li key={point.title} className="relative flex items-start gap-4 py-4 border-t border-white/[0.18] first:border-t-0 md:static md:block md:p-0 md:border-0">
            <span className={`shrink-0 mt-[2px] md:mt-0 md:absolute ${point.iconBox}`}>{point.icon}</span>
            <div className="md:contents">
              <h3 className={`block text-[18px] leading-[23px] font-bold md:absolute md:left-[1047.27px] md:text-[19px] md:whitespace-nowrap ${point.top}`}>
                {point.title}
              </h3>
              <span
                className={`block mt-1 text-[15px] leading-[18px] text-[#BDBDBD] md:mt-0 md:absolute md:left-[1047.27px] md:whitespace-nowrap ${
                  ["md:top-[60px]", "md:top-[138px]", "md:top-[216px]"][i]
                }`}
              >
                {point.text}
              </span>
            </div>
            {i > 0 && (
              <span aria-hidden="true" className={`hidden md:block absolute left-[959.33px] w-[405.72px] h-px bg-white/[0.18] ${i === 1 ? "top-[96px]" : "top-[174px]"}`} />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
