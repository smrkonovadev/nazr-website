import type { CSSProperties } from "react";
import Image from "next/image";
import { ANTON, INTER } from "@/components/home/shared";

// Figma WebReDesign "NAZR_Shop_Hero" (node 260:786), 1440 x 432. Mobile: "Shop Hero" (423:10768) of
// "ShopPage - mobile" (423:10752), 393 x 494.

type Photo = { src: string; alt: string; x: number; y: number; w: number; h: number; position: string };

/** Mobile collage photo: its unrotated box, centred on (cx, cy) in the 361 x 236 collage. */
type CollagePhoto = { src: string; alt: string; cx: number; cy: number; w: number; h: number; rotate: number; position: string };

// Back to front, as layered in the Figma "Lifestyle Collage" (423:10775).
const COLLAGE: CollagePhoto[] = [
  { src: "/shoppagehero/6.webp", alt: "Hands reaching for a cocktail sealed with a Sip Check cover", cx: 50.22, cy: 151.64, w: 78, h: 104, rotate: -6, position: "50% 30%" },
  { src: "/shoppagehero/4.webp", alt: "Drinks with Sip Check covers on a pink sofa", cx: 310.35, cy: 153.79, w: 78, h: 104, rotate: 6, position: "50% 50%" },
  { src: "/shoppagehero/1.webp", alt: "On Me spray held against a sneaker", cx: 106.6, cy: 133.55, w: 90, h: 140, rotate: -3, position: "35% 50%" },
  { src: "/shoppagehero/3.webp", alt: "Pink and white On Me sprays in a jeans pocket", cx: 254.27, cy: 134.26, w: 90, h: 140, rotate: 3, position: "50% 30%" },
  { src: "/shoppagehero/2.webp", alt: "Friends holding drinks covered with Sip Check", cx: 180, cy: 124, w: 104, h: 180, rotate: 0, position: "50% 20%" },
];

// The Figma crops are low-res slices of a collage; these are the full-res originals, framed to match.
const PHOTOS: Photo[] = [
  { src: "/shoppagehero/6.webp", alt: "Hands reaching for a cocktail sealed with a Sip Check cover", x: 463.62, y: 136.41, w: 204.33, h: 246.09, position: "50% 22%" },
  { src: "/shoppagehero/1.webp", alt: "On Me spray held against a sneaker", x: 632.72, y: 98.44, w: 195.88, h: 292.5, position: "30% 50%" },
  { src: "/shoppagehero/2.webp", alt: "Friends holding drinks covered with Sip Check", x: 794.78, y: 57.66, w: 201.51, h: 344.53, position: "50% 0%" },
  { src: "/shoppagehero/3.webp", alt: "Pink and white On Me sprays in a jeans pocket", x: 980.79, y: 102.66, w: 190.24, h: 288.28, position: "50% 25%" },
  { src: "/shoppagehero/4.webp", alt: "Drinks with Sip Check covers on a pink sofa", x: 1163.98, y: 150.47, w: 183.19, h: 233.44, position: "50% 55%" },
];

export function ShopHeroBanner() {
  return (
    <section className="relative w-full overflow-hidden bg-[linear-gradient(136.69deg,#FCE4EC_14.286%,#F8BBD0_85.714%)] text-[#111111] px-4 pt-8 pb-5 md:bg-[linear-gradient(90deg,#F4E8EB_0%,#D8A0B6_100%)] md:p-0 md:h-[432px]">
      <h1
        className={`${ANTON} m-0 uppercase text-[48px] leading-none md:absolute md:left-[76.16px] md:top-[43.96px] md:text-[80px] md:leading-[80px] md:tracking-[-1.6px] md:whitespace-nowrap`}
      >
        Your safety.
        <br />
        Your way.
      </h1>

      <p
        className={`${INTER} m-0 mt-4 text-[12px] leading-[1.45] text-[#252525] md:text-[#111111] md:mt-0 md:absolute md:left-[77.16px] md:top-[222.5px] md:text-[20px] md:leading-[25px] md:whitespace-nowrap`}
      >
        Explore everyday safety essentials <br className="hidden md:block" />
        designed to help you feel more <br className="hidden md:block" />
        confident and prepared.
      </p>

      <a
        href="#tools"
        className={`${INTER} relative mt-4 flex items-center gap-[10px] w-[200px] h-[28px] px-[22px] rounded-[4px] bg-[#111111] hover:bg-black text-white transition-colors md:block md:px-0 md:mt-0 md:absolute md:left-[77.16px] md:top-[322px] md:w-[262.55px] md:h-[54px] md:rounded-[15px] md:bg-[#E6007E] md:hover:bg-[#cc0070]`}
      >
        <span className="text-[16px] leading-[19px] font-bold whitespace-nowrap md:absolute md:left-[34.07px] md:top-[14px] md:text-[19px] md:leading-[23px]">
          Explore Products
        </span>
        <svg
          viewBox="0 0 18.45 15.42"
          fill="none"
          aria-hidden="true"
          className="shrink-0 w-[14px] h-[12px] md:absolute md:left-[209.44px] md:top-[19.29px] md:w-[18.45px] md:h-[15.42px]"
        >
          <path d="M0 7.71H17.04M10.02 14.71L17.04 7.71L10.02 0.71" stroke="currentColor" strokeWidth="2" />
        </svg>
      </a>

      <p
        className={`${ANTON} hidden md:block absolute left-[1260px] top-[42px] m-0 text-[40px] uppercase whitespace-nowrap`}
      >
        <span className="block leading-[31px]">Made in</span>
        <span className="block mt-[4.88px] leading-[40px]">India.</span>
      </p>

      {/* Mobile: the fanned "Lifestyle Collage", with "MADE IN INDIA." in its top right corner. */}
      <div className="relative mt-4 w-full h-[236px] md:hidden">
        {COLLAGE.map((photo) => (
          <div
            key={photo.src}
            style={{
              left: photo.cx - photo.w / 2,
              top: photo.cy - photo.h / 2,
              width: photo.w,
              height: photo.h,
              transform: photo.rotate ? `rotate(${photo.rotate}deg)` : undefined,
            }}
            className="absolute rounded-[10px] border-[2.5px] border-white bg-white overflow-hidden shadow-[0_6px_14px_0_#66003338]"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              priority={photo.rotate === 0}
              sizes="104px"
              className="object-cover"
              style={{ objectPosition: photo.position }}
            />
          </div>
        ))}
        <p className={`${ANTON} absolute right-[6px] top-[6px] m-0 text-right text-[28px] leading-[0.92] uppercase whitespace-nowrap`}>
          Made in
          <br />
          India.
        </p>
      </div>

      {/* Desktop: the fanned-out Figma layout. */}
      <div className="max-md:hidden md:contents">
        {PHOTOS.map((photo, i) => (
          <div
            key={photo.src}
            style={
              {
                "--x": `${photo.x}px`,
                "--y": `${photo.y}px`,
                "--w": `${photo.w}px`,
                "--h": `${photo.h}px`,
                // Fanned out from the middle: the centre photo sits on top.
                zIndex: 3 - Math.abs(i - 2),
              } as CSSProperties
            }
            className="relative shrink-0 w-[150px] h-[210px] md:absolute md:left-(--x) md:top-(--y) md:w-(--w) md:h-(--h)"
          >
            <span aria-hidden="true" className="absolute inset-0 translate-x-[3px] translate-y-[7px] rounded-[20px] bg-[#6C254C]/10" />
            <div className="absolute inset-0 rounded-[18px] overflow-hidden">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority={i === 2}
                loading={i === 2 ? undefined : "eager"}
                sizes="(max-width: 767px) 150px, 210px"
                className="object-cover"
                style={{ objectPosition: photo.position }}
              />
              <span aria-hidden="true" className="absolute inset-0 rounded-[18px] border-[1.5px] border-white/60" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
