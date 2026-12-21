"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ANTON, INTER } from "@/components/home/shared";

// Figma WebReDesign "NAZR_Shop_Hero" (node 260:786), 1440 x 432. Mobile: "Shop Hero" (423:10768) of
// "ShopPage - mobile" (423:10752), 393 x 494.

type Photo = { src: string; alt: string; x: number; y: number; w: number; h: number; position: string };

/** Mobile collage photo: its unrotated box, centred on (cx, cy) in the 361 x 236 collage. */
type CollagePhoto = { src: string; alt: string; cx: number; cy: number; w: number; h: number; rotate: number; position: string };

// Back to front, as layered in the Figma "Lifestyle Collage" (423:10775).
const COLLAGE: CollagePhoto[] = [
    { src: "/shoppagehero/6.webp", alt: "Hands passing a cocktail sealed with a Sip Check anti-spiking sticker", cx: 50.22, cy: 151.64, w: 78, h: 104, rotate: -6, position: "50% 30%" },
    { src: "/shoppagehero/4.webp", alt: "Two drinks sealed with Sip Check stickers on a pink table", cx: 310.35, cy: 153.79, w: 78, h: 104, rotate: 6, position: "50% 50%" },
    { src: "/shoppagehero/1.webp", alt: "On Me safety spray held next to a white sneaker", cx: 106.6, cy: 133.55, w: 90, h: 140, rotate: -3, position: "35% 50%" },
    { src: "/shoppagehero/pocket-silver-pink.webp", alt: "Silver and pink On Me safety sprays in a back jeans pocket", cx: 254.27, cy: 134.26, w: 90, h: 140, rotate: 3, position: "50% 30%" },
    { src: "/shoppagehero/2.webp", alt: "Friends holding drinks sealed with purple Sip Check stickers", cx: 180, cy: 124, w: 104, h: 180, rotate: 0, position: "50% 20%" },
];

// Left to right across the mobile collage (COLLAGE is ordered back to front).
const MOBILE_CYCLE = [0, 2, 4, 3, 1];
const MOBILE_CYCLE_MS = 2200;

// The Figma crops are low-res slices of a collage; these are the full-res originals, framed to match.
const PHOTOS: Photo[] = [
    { src: "/shoppagehero/6.webp", alt: "Hands passing a cocktail sealed with a Sip Check anti-spiking sticker", x: 463.62, y: 136.41, w: 204.33, h: 246.09, position: "50% 22%" },
    { src: "/shoppagehero/1.webp", alt: "On Me safety spray held next to a white sneaker", x: 632.72, y: 98.44, w: 195.88, h: 292.5, position: "30% 50%" },
    { src: "/shoppagehero/2.webp", alt: "Friends holding drinks sealed with purple Sip Check stickers", x: 794.78, y: 57.66, w: 201.51, h: 344.53, position: "50% 0%" },
    { src: "/shoppagehero/pocket-silver-pink.webp", alt: "Silver and pink On Me safety sprays in a back jeans pocket", x: 980.79, y: 102.66, w: 190.24, h: 288.28, position: "50% 25%" },
    { src: "/shoppagehero/4.webp", alt: "Two drinks sealed with Sip Check stickers on a pink table", x: 1163.98, y: 150.47, w: 183.19, h: 233.44, position: "50% 55%" },
];

// "Made in India." in the flag's colours: saffron, the Ashoka Chakra's navy, green. White would vanish
// on the pink banner, so the chakra navy stands in for the white band.
function MadeInIndia() {
    return (
        <>
            <span className="text-[#FF671F]">Made</span> <span className="text-[#06038D]">in</span>{" "}
            <span className="text-[#046A38] md:-ml-[3px]">India.</span>
        </>
    );
}

export function ShopHeroBanner() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [activeMobileIndex, setActiveMobileIndex] = useState<number | null>(null);
    // Phones cannot hover, so on mobile the desktop hover effect steps through the photos on its own
    // (while the collage is on screen) until the visitor taps one; from then on taps choose.
    const [userPicked, setUserPicked] = useState(false);
    const collageRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = collageRef.current;
        if (!el || userPicked) return;
        if (!window.matchMedia("(max-width: 767px)").matches) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let step = 0;
        let timer: ReturnType<typeof setInterval> | undefined;
        const observer = new IntersectionObserver(([entry]) => {
            clearInterval(timer);
            if (!entry.isIntersecting) return setActiveMobileIndex(null);
            timer = setInterval(() => {
                setActiveMobileIndex(MOBILE_CYCLE[step % MOBILE_CYCLE.length]);
                step += 1;
            }, MOBILE_CYCLE_MS);
        });
        observer.observe(el);
        return () => {
            clearInterval(timer);
            observer.disconnect();
        };
    }, [userPicked]);
    const pickMobile = (i: number) => {
        setUserPicked(true);
        setActiveMobileIndex((prev) => (prev === i ? null : i));
    };

    return (
        <section className="relative w-full overflow-hidden bg-[linear-gradient(136.69deg,#FCE4EC_14.286%,#F8BBD0_85.714%)] text-[#111111] px-4 pt-8 pb-5 md:bg-[linear-gradient(90deg,#F4E8EB_0%,#D8A0B6_100%)] md:p-0 md:h-[432px]">
            <style>{`
        @keyframes shop-collage-in {
          from {
            opacity: 0;
            transform: translateY(18px) scale(0.94);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .shop-collage-enter {
            animation: none !important;
          }
        }
      `}</style>
            <h1
                className={`${ANTON} m-0 uppercase text-[48px] leading-none md:absolute md:left-[76.16px] md:top-[43.96px] md:text-[80px] md:leading-[80px] md:tracking-[-1.6px] md:whitespace-nowrap`}
            >
                Your safety.
                <br />
                Your way.
            </h1>

            <p
                className={`${INTER} m-0 mt-4 w-[266px] text-[16px] leading-[1.45] text-[#252525] md:w-auto md:text-[#111111] md:mt-0 md:absolute md:left-[77.16px] md:top-[222.5px] md:text-[20px] md:leading-[25px] md:whitespace-nowrap`}
            >
                Explore everyday safety essentials <br className="hidden md:block" />
                designed to help you feel more <br className="hidden md:block" />
                confident and prepared.
            </p>

            <a
                href="#products"
                aria-label="Explore NAZR safety products"
                className={`${INTER} mt-4 inline-flex items-center justify-start gap-[10px] w-[200px] px-[22px] py-3 rounded-[8px] bg-[#111111] hover:bg-black text-white text-[16px] font-normal transition-colors whitespace-nowrap md:mt-0 md:absolute md:left-[77.16px] md:top-[322px] md:w-[262.5px] md:gap-0 md:pl-[34.2px] md:pr-0 md:pt-0 md:pb-[2px] md:h-[54px] md:rounded-[14px] md:bg-[#E6007E] md:hover:bg-[#cc0070] md:text-[19px] md:font-bold`}
            >
                <span>Explore Products</span>
                <svg
                    viewBox="0 0 18.45 15.42"
                    fill="none"
                    aria-hidden="true"
                    className="btn-arrow btn-arrow-desktop-on shrink-0 w-[16px] h-[14px] md:absolute md:left-[209px] md:top-[19.3px] md:w-[18.45px] md:h-[15.42px]"
                >
                    <path
                        d="M0 7.71H17.04M10.02 14.71L17.04 7.71L10.02 0.71"
                        stroke="currentColor"
                        strokeWidth="2"
                    />
                </svg>
            </a>

            <p
                className={`${ANTON} hidden md:block absolute left-[1139px] top-[42px] m-0 text-[40px] leading-[40px] uppercase whitespace-nowrap`}
            >
                <MadeInIndia />
            </p>

            {/* Mobile: the fanned "Lifestyle Collage", with "MADE IN INDIA." in its top right corner. */}
            <div ref={collageRef} className="relative mt-4 w-full h-[236px] md:hidden">
                {COLLAGE.map((photo, i) => {
                    // Center-out cascade: center tall card (0deg) -> inner (±3deg) -> outer (±6deg).
                    const delayMs = (Math.abs(photo.rotate) / 3) * 110;
                    const isMobileActive = activeMobileIndex === i;
                    const isMobileDimmed = activeMobileIndex !== null && !isMobileActive;

                    return (
                        <div
                            key={photo.src}
                            style={{
                                left: photo.cx - photo.w / 2,
                                top: photo.cy - photo.h / 2,
                                width: photo.w,
                                height: photo.h,
                                zIndex: isMobileActive ? 10 : undefined,
                            }}
                            className={`absolute transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                                isMobileDimmed ? "opacity-95" : "opacity-100"
                            }`}
                        >
                            <div
                                style={{
                                    animation: `shop-collage-in 650ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms both`,
                                }}
                                className="shop-collage-enter w-full h-full"
                            >
                                <div
                                    role="button"
                                    tabIndex={0}
                                    aria-pressed={isMobileActive}
                                    onClick={() => pickMobile(i)}
                                    onBlur={() => setActiveMobileIndex((prev) => (prev === i ? null : prev))}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            e.preventDefault();
                                            pickMobile(i);
                                        }
                                    }}
                                    style={{
                                        transform: `rotate(${photo.rotate}deg)`,
                                    }}
                                    className={`relative w-full h-full rounded-[10px] border-[2.5px] bg-transparent cursor-pointer focus-visible:outline-none transition-[translate,scale,border-color,box-shadow] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                                        isMobileActive
                                            ? "motion-safe:-translate-y-2 motion-safe:scale-[1.025] border-white shadow-[0_0_14px_3px_rgba(230,0,126,0.48),0_0_32px_6px_rgba(230,0,126,0.22),0_16px_30px_-10px_rgba(17,17,17,0.24)]"
                                            : "border-transparent shadow-[0_6px_14px_0_#66003338]"
                                    }`}
                                >
                                    <div className="relative w-full h-full rounded-[7.5px] overflow-hidden">
                                        <Image
                                            src={photo.src}
                                            alt={photo.alt}
                                            fill
                                            priority={photo.rotate === 0}
                                            sizes="104px"
                                            className={`object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                                                isMobileActive ? "motion-safe:scale-[1.035]" : "scale-100"
                                            }`}
                                            style={{ objectPosition: photo.position }}
                                        />
                                        <span
                                            aria-hidden="true"
                                            className={`absolute inset-0 pointer-events-none transition-shadow duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                                                isMobileActive ? "shadow-[inset_0_0_8px_rgba(230,0,126,0.12)]" : "shadow-none"
                                            }`}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
                <p className={`${ANTON} absolute right-[3px] -top-px m-0 w-[104px] text-center text-[28px] leading-[31px] uppercase`}>
                    <MadeInIndia />
                </p>
            </div>

            {/* Desktop: the fanned-out Figma layout. */}
            <div className="max-md:hidden md:contents">
                {PHOTOS.map((photo, i) => {
                    const isHovered = hoveredIndex === i;
                    const isSiblingDimmed = hoveredIndex !== null && !isHovered;
                    const delayMs = Math.abs(i - 2) * 110;

                    return (
                        <div
                            key={photo.src}
                            onMouseEnter={() => setHoveredIndex(i)}
                            onMouseLeave={() => setHoveredIndex((prev) => (prev === i ? null : prev))}
                            style={
                                {
                                    "--x": `${photo.x}px`,
                                    "--y": `${photo.y}px`,
                                    "--w": `${photo.w}px`,
                                    "--h": `${photo.h}px`,
                                    // Fanned out from the middle: the centre photo sits on top, hovered card rises above siblings.
                                    zIndex: isHovered ? 10 : 3 - Math.abs(i - 2),
                                } as CSSProperties
                            }
                            className={`relative shrink-0 w-[150px] h-[210px] md:absolute md:left-(--x) md:top-(--y) md:w-(--w) md:h-(--h) transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                                isSiblingDimmed ? "opacity-95" : "opacity-100"
                            }`}
                        >
                            <div
                                style={{
                                    animation: `shop-collage-in 650ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms both`,
                                }}
                                className="shop-collage-enter w-full h-full"
                            >
                                <div
                                    tabIndex={0}
                                    onFocus={() => setHoveredIndex(i)}
                                    onBlur={() => setHoveredIndex((prev) => (prev === i ? null : prev))}
                                    className={`relative w-full h-full rounded-[18px] border-[3px] cursor-pointer focus-visible:outline-none transition-[transform,translate,scale,border-color,box-shadow] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                                        isHovered
                                            ? "motion-safe:-translate-y-2 scale-[1.025] motion-reduce:scale-100 border-white shadow-[0_0_14px_3px_rgba(230,0,126,0.48),0_0_32px_6px_rgba(230,0,126,0.22),0_16px_30px_-10px_rgba(17,17,17,0.24)]"
                                            : "translate-y-0 scale-100 border-transparent shadow-none"
                                    }`}
                                >
                  <span
                      aria-hidden="true"
                      className={`absolute inset-0 translate-x-[3px] translate-y-[7px] rounded-[20px] bg-[#6C254C]/10 transition-opacity duration-300 motion-reduce:transition-none ${
                          isHovered ? "opacity-0" : "opacity-100"
                      }`}
                  />
                                    <div className="relative w-full h-full rounded-[15px] overflow-hidden">
                                        <Image
                                            src={photo.src}
                                            alt={photo.alt}
                                            fill
                                            priority={i === 2}
                                            loading={i === 2 ? undefined : "eager"}
                                            sizes="(max-width: 767px) 150px, 210px"
                                            className={`object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                                                isHovered ? "motion-safe:scale-[1.035]" : "scale-100"
                                            }`}
                                            style={{ objectPosition: photo.position }}
                                        />
                                        <span
                                            aria-hidden="true"
                                            className={`absolute inset-0 rounded-[16.5px] border-[1.5px] pointer-events-none transition-[border-color,box-shadow] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                                                isHovered
                                                    ? "border-transparent shadow-none"
                                                    : "border-transparent shadow-none"
                                            }`}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
