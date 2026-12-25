import Image from "@/components/ui/ZoomImage";
import type { ReactNode } from "react";
import { INTER } from "@/components/home/shared";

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
  { title: "Everyday carry", text: "Compact, easy and discreet.", icon: <BagIcon />, iconBox: "left-[997.45px] top-[41.15px]", top: "top-[33px]" },
  { title: "Thoughtful product design", text: "Built for real situations.", icon: <LayersIcon />, iconBox: "left-[997.45px] top-[123.15px]", top: "top-[111px]" },
  { title: "Physical tools + technology", text: "Work together for your safety.", icon: <PhoneIcon />, iconBox: "left-[1000.45px] top-[198.15px]", top: "top-[189px]" },
];

export function ShopWhyNazr() {
  return (
    <section className="relative w-full bg-[#111111] text-white overflow-hidden md:h-[265px]">
      {/* One layout at both sizes, as the Figma mobile frame "Why_NAZR_393px" asks: the 1440 x 265 band is drawn
          as it is on desktop and, below 768px, zoomed down to the 390px phone canvas (390 / 1440). Desktop is
          inside the page's 1440 canvas already, so there it stays at zoom 1. */}
      <div className="relative w-full h-[265px] max-md:w-[1440px] max-md:[zoom:calc(390/1440)]">
        <div className="group absolute left-0 top-0 w-[533px] h-[265px] overflow-hidden">
          <span aria-hidden="true" className="block absolute left-0 top-0 w-[519.64px] h-[264px] bg-[linear-gradient(153deg,rgba(236,0,140,0.75),rgba(236,0,140,0.25))]" />
          <div className="absolute left-0 top-[1px] w-[533px] h-[264px]">
            <Image
              src="/images/shop-new/why-nazr.jpg"
              alt="Woman in sunglasses against a pink background"
              fill
              sizes="(max-width: 767px) 150px, 533px"
              className="object-cover object-[50%_30%] transition-transform duration-500 ease-out group-hover:scale-[1.06]"
            />
          </div>
        </div>

        <h2 className="sec-title absolute left-[539.63px] top-[80px] whitespace-nowrap max-md:text-[88px] max-md:leading-[132px] md:left-[620px] md:top-[100px]">
          Why NAZR?
        </h2>

        <ul className={`${INTER} list-none m-0 p-0`}>
          {POINTS.map((point, i) => (
            <li key={point.title} className="static block p-0 border-0">
              <span className={`absolute ${point.iconBox}`}>{point.icon}</span>
              <h3 className={`block absolute left-[1047.27px] text-[19px] leading-[23px] font-bold whitespace-nowrap ${point.top}`}>
                {point.title}
              </h3>
              <span
                className={`block absolute left-[1047.27px] text-[15px] leading-[18px] text-[#BDBDBD] whitespace-nowrap ${
                  ["top-[60px]", "top-[138px]", "top-[216px]"][i]
                }`}
              >
                {point.text}
              </span>
              {i > 0 && (
                <span aria-hidden="true" className={`block absolute left-[959.33px] w-[405.72px] h-px bg-white/[0.18] ${i === 1 ? "top-[96px]" : "top-[174px]"}`} />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
