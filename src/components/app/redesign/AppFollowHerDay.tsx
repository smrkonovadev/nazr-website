"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ANTON, INTER } from "@/components/home/shared";

// Figma WebReDesign "AppPage - Desktop" (986:42822), Follow her day from y 2972, and its four timeline
// states (nodes 295:3489 to 295:3492). The section runs from the end of Shield Mode (Figma y 2972.5) to the bottom of the tabs,
// so desktop positions are the Figma y values minus 2972.5. Map: 1259.6 x 600.3 at (90.6, 208.1).
//
// Picking a time (or a stop on the map) moves Riya's avatar along the route to that stop and slides the
// stop card next to her. Morning and afternoon use the light map; evening and night switch the whole
// section to the dark one, as in the Figma states.
//
// Mobile follows "Section / Follow Her Day" on "AppPage - Mobile" (986:43798): a rounded card with the
// heading, the same map squeezed to 321 x 240, the stop card and a 2 x 2 grid of
// times (426:14110). Map positions are percentages of the desktop map, so one map serves both sizes.


type Stop = {
  time: string;
  part: string;
  place: string;
  title: string;
  tag: string;
  text: string;
  /** Shorter copy for the mobile stop card. */
  short: string;
  photo: string;
  /** What the photo shows; update it if the photo is swapped. */
  alt: string;
  avatar: string;
  /** Point on the route, in map coordinates, and how far along the route it is (0 to 1). */
  x: number;
  y: number;
  at: number;
  /** Top-left of the stop card on the map. */
  cardX: number;
  cardY: number;
};

const STOPS: Stop[] = [
  {
    time: "08:45",
    part: "Morning",
    place: "Local station",
    title: "ON THE LOCAL",
    tag: "SOS",
    text: "Packed train, hands full? Press volume 3 times and your Trusted Circle gets an SOS with your live location.",
    short: "Hands full? Press volume 3× to send an SOS.",
    photo: "/images/app-new/follow/follow1.png",
    alt: "Woman walking along a station platform beside a local train",
    avatar: "/images/app-new/follow/avatar-0845.jpg",
    x: 150.2,
    y: 438.2,
    at: 0,
    cardX: 207.5,
    cardY: 182,
  },
  {
    time: "13:30",
    part: "Afternoon",
    place: "Café",
    title: "MEETING SOMEONE NEW",
    tag: "TRUSTED CIRCLE",
    text: "Share your live location with up to five people. They need the app to follow along.",
    short: "Share your live location with up to five people.",
    photo: "/images/app-new/follow/follow2.png",
    alt: "Woman smiling at a café table beside her laptop and a cup of coffee",
    avatar: "/images/app-new/follow/avatar-1330.jpg",
    x: 477.2,
    y: 208.7,
    at: 0.336,
    cardX: 535,
    cardY: 17.7,
  },
  {
    time: "17:00",
    part: "Evening",
    place: "New part of town",
    title: "SOMEWHERE NEW",
    tag: "HELPLINE DIRECTORY",
    text: "See the closest right numbers and call in one tap.",
    short: "See the closest right numbers and call in one tap.",
    photo: "/images/app-new/follow/follow3.png",
    alt: "Woman with a backpack holding her phone on a hillside street by the sea",
    avatar: "/images/app-new/follow/avatar-1700.jpg",
    x: 807.7,
    y: 409.4,
    at: 0.6614,
    cardX: 510.8,
    cardY: 183.75,
  },
  {
    time: "23:40",
    part: "Night",
    place: "Ride home",
    title: "THE RIDE HOME",
    tag: "SHIELD MODE",
    text: "Set your destination and check in along the way. Miss one and your circle is alerted.",
    short: "Set a destination and check in. Miss one and your circle is alerted.",
    photo: "/images/app-new/follow/follow4.png",
    alt: "Woman out with friends on a lit-up street at night",
    avatar: "/images/app-new/follow/avatar-2340.jpg",
    x: 1104.2,
    y: 139.7,
    at: 1,
    cardX: 800.9,
    cardY: 16.4,
  },
];

// One route through all four stops, traced from the Figma routes of the four states.
const ROUTE =
  "M150.2 438.2C157.6 436.9 180.6 435.9 194.6 430.2C208.7 424.4 222.1 413.7 234.5 403.7C246.8 393.8 257.9 382 268.9 370.5C280 359 290.2 346.6 300.8 334.6C311.3 322.6 321.5 310.3 332.2 298.5C343 286.6 353.7 274.6 365.4 263.8C377.1 253 389.1 242 402.4 233.5C415.8 225 430.4 217 445.5 212.9C460.6 208.9 477.4 207.8 492.8 209.4C508.2 211 523.9 216.2 538 222.6C552.2 229.1 565.3 238.5 577.8 248.1C590.3 257.6 601.5 268.9 612.8 279.9C624.1 290.9 634.6 302.7 645.5 314.1C656.5 325.5 667 337.3 678.5 348C690 358.8 701.6 369.8 714.5 378.7C727.4 387.6 741.5 396.2 755.8 401.4C770.2 406.6 784 410.4 800.8 409.9C817.7 409.4 840.2 403.5 856.9 398.3C873.5 393.1 887.3 387.4 900.6 378.8C913.9 370.2 925.6 358.6 936.6 347C947.5 335.4 957 322.2 966.3 309.1C975.6 296.1 983.9 282.2 992.5 268.7C1001.1 255.1 1009.1 241.2 1017.9 227.8C1026.8 214.4 1035.3 200.5 1045.6 188.4C1055.9 176.2 1070.1 162.9 1079.9 154.8C1089.7 146.7 1100.2 142.1 1104.3 139.6";

const MAP_W = 1259.6;
const MAP_H = 600.27;
/** A map x or y value as a percentage of the map, so it lands in the same place on the mobile map. */
const pctX = (x: number) => `${(x / MAP_W) * 100}%`;
const pctY = (y: number) => `${(y / MAP_H) * 100}%`;

const TAB_X = [90.6, 408.29, 725.98, 1042.08];

const MAP_ROADS_V = [
  [205.94, 19.16],
  [387.94, 6.39],
  [555.57, 15.96],
  [755.12, 6.39],
  [932.33, 15.96],
  [1130.29, 11.18],
];
const MAP_ROADS_H = [
  [51.09, 6.39],
  [146.87, 12.77],
  [241.06, 6.39],
  [312.9, 12.77],
  [400.71, 6.39],
  [488.51, 12.77],
];

const FADE_MS = 200;

/** Travel time between two points on the route, shared by the avatar and the card. */
const travelMs = (from: number, to: number) => Math.round(Math.min(1400, 500 + Math.abs(to - from) * 1000));

function StopCard({ stop, dark, visible, className, style }: { stop: Stop; dark: boolean; visible: boolean; className: string; style?: CSSProperties }) {
  return (
    <article
      aria-live="polite"
      style={style}
      className={`${INTER} w-[300px] overflow-hidden rounded-[12.77px] bg-[#111111] px-[12.77px] pt-[11.17px] pb-[12.5px] text-white shadow-[0_9.58px_25.54px_rgba(0,0,0,0.18)] ${className}`}
    >
      <div className={`transition-opacity ease-out ${visible ? "opacity-100" : "opacity-0"}`} style={{ transitionDuration: `${FADE_MS}ms` }}>
        <Image
          src={stop.photo}
          alt={stop.alt}
          width={270}
          height={172}
          className="ml-[3.19px] w-[269.8px] h-[172.42px] max-w-none rounded-[9.58px] object-cover"
        />
        <p className="m-0 mt-[9.58px] flex items-baseline gap-[6px] whitespace-nowrap">
          <span className={`${ANTON} text-[33.53px] leading-[40px] text-[#E6007E]`}>{stop.time}</span>
          <span className={`text-[12.77px] font-semibold transition-colors duration-500 ${dark ? "text-[#BDBDBD]" : "text-white"}`}>{stop.place}</span>
        </p>
        <h3 className={`${ANTON} m-0 -mt-[5px] text-[27.14px] leading-[33px] whitespace-nowrap`}>{stop.title}</h3>
        <span className="mt-[7px] inline-flex items-center h-[23.95px] rounded-[4.79px] border-[1.6px] border-[#E6007E] px-[8px] text-[12.77px] leading-none font-bold">
          {stop.tag}
        </span>
        <p className="m-0 mt-[8px] w-[274px] text-[15.97px] leading-[23.95px] text-[#BDBDBD]">{stop.text}</p>
      </div>
    </article>
  );
}

/** Mobile stop card (Figma 426:14101): below the map, full width. Fixed row heights keep the times below it still. */
function MobileStopCard({ stop, dark, visible }: { stop: Stop; dark: boolean; visible: boolean }) {
  return (
    <article
      aria-live="polite"
      className={`${INTER} md:hidden rounded-[14px] bg-[#111111] px-3 pt-3 pb-4 text-white shadow-[0_10px_26px_rgba(0,0,0,0.18)] transition-shadow duration-500 ${
        dark ? "ring-1 ring-white/12" : ""
      }`}
    >
      <div className={`flex flex-col gap-2 transition-opacity ease-out ${visible ? "opacity-100" : "opacity-0"}`} style={{ transitionDuration: `${FADE_MS}ms` }}>
        <Image src={stop.photo} alt={stop.alt} width={297} height={150} className="w-full h-[150px] rounded-[10px] object-cover" />
        <p className="m-0 flex min-h-[30px] items-center gap-2">
          <span className={`${ANTON} text-[28px] leading-[1.08] text-[#E6007E]`}>{stop.time}</span>
          <span className="min-w-0 flex-1 line-clamp-2 text-[12px] leading-[1.45] font-semibold">{stop.place}</span>
          <span className="shrink-0 rounded-[5px] border-[1.5px] border-[#E6007E] px-[10px] py-[3px] text-[12px] leading-[1.45] font-semibold whitespace-nowrap">
            {stop.tag}
          </span>
        </p>
        <h3 className={`${ANTON} m-0 text-[24px] leading-[1.08]`}>{stop.title}</h3>
        <p className="m-0 min-h-[2.9em] text-[14px] leading-[1.45] text-white/72">{stop.short}</p>
      </div>
    </article>
  );
}

export function AppFollowHerDay() {
  const [active, setActive] = useState(0);
  const [travel, setTravel] = useState(900);
  // The card content swaps while it is faded out, half-way into the slide.
  const [shown, setShown] = useState(0);
  const pathRef = useRef<SVGPathElement>(null);
  const avatarRef = useRef<HTMLSpanElement>(null);
  const progress = useRef(0);

  const dark = active >= 2;
  const stop = STOPS[active];

  const go = (i: number) => {
    if (i === active) return;
    setTravel(travelMs(STOPS[active].at, STOPS[i].at));
    setActive(i);
  };

  const visible = shown === active;
  useEffect(() => {
    if (shown === active) return;
    const timer = setTimeout(() => setShown(active), FADE_MS);
    return () => clearTimeout(timer);
  }, [active, shown]);

  // Move the avatar along the route to the active stop.
  useEffect(() => {
    const path = pathRef.current;
    const avatar = avatarRef.current;
    if (!path || !avatar) return;
    let total = 0;
    try {
      total = path.getTotalLength();
    } catch {
      return;
    }
    if (!total) return;
    const place = (f: number) => {
      const p = path.getPointAtLength(f * total);
      avatar.style.left = pctX(p.x);
      avatar.style.top = pctY(p.y);
    };
    const from = progress.current;
    const to = STOPS[active].at;
    if (from === to || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      progress.current = to;
      place(to);
      return;
    }
    const duration = travelMs(from, to);
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      progress.current = from + (to - from) * eased;
      place(progress.current);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  return (
    <section
      aria-labelledby="follow-her-day-heading"
      className={`relative mx-4 mb-4 flex flex-col gap-4 rounded-[20px] px-5 py-6 transition-[color,background-color,box-shadow] duration-500 md:block md:mx-0 md:mb-0 md:w-full md:rounded-none md:p-0 md:h-[905px] ${
        dark ? "bg-[#111111] text-white max-md:ring-1 max-md:ring-white/12" : "bg-[#F5F5F5] text-[#111111]"
      }`}
    >
      <p
        className={`${INTER} m-0 flex items-center justify-center gap-[10px] text-[12px] font-medium leading-[1.45] tracking-[1.44px] uppercase transition-colors duration-500 md:block md:text-[20px] md:font-bold md:leading-[24px] md:tracking-[0.04em] md:text-[#EC008C] md:absolute md:left-[89px] md:top-[56px] ${
          dark ? "text-white" : "text-[#111111]"
        }`}
      >
        <span aria-hidden="true" className="block w-6 h-[3px] bg-[#E6007E] md:hidden" />
        USE IT YOUR WAY
      </p>
      <h2
        id="follow-her-day-heading"
        className={`${ANTON} m-0 text-center text-[36px] leading-[1.08] transition-[color,text-shadow] duration-500 md:text-left md:absolute md:left-[89px] md:top-[90px] md:text-[64px] md:leading-[65px] md:whitespace-nowrap ${
          dark ? "text-white [text-shadow:0_0_24.7px_rgba(236,0,140,0.9),0_0_53px_rgba(236,0,140,0.5)]" : "text-[#111111] md:text-[#0D100E]"
        }`}
      >
        FOLLOW HER DAY.
      </h2>
      <p
        className={`${INTER} m-0 text-center text-[14px] leading-[1.45] transition-colors duration-500 md:text-left md:absolute md:left-[809px] md:top-[166px] md:w-[553px] md:text-[18px] md:leading-[28.74px] ${
          dark ? "text-[#F5F5F5]" : "text-[#111111]/80 md:text-[#111111]"
        }`}
      >
        <span className="hidden md:inline">Tap a stop on the map, or a time below, and see how Nazr fits in.</span>
        <span className="md:hidden">Tap a time to see how Nazr fits in.</span>
      </p>

      {/* ---------- Map: 321 x 240 on mobile, 1259.6 x 600.3 on desktop, as in the Figma. ---------- */}
      <div
        className={`relative w-full h-[240px] shrink-0 overflow-hidden rounded-[12px] transition-colors duration-500 md:absolute md:left-[90.6px] md:top-[209px] md:w-[1259.6px] md:h-[600.27px] md:rounded-[18px] ${
          dark ? "bg-[#1E1E1E]" : "bg-[#E8E8E8]"
        }`}
      >
        <span
          aria-hidden="true"
          className={`absolute top-0 transition-colors duration-500 ${dark ? "bg-[#1A1A1A]" : "bg-[#DDE1E8]"}`}
          style={{ left: pctX(705.63), width: pctX(553.97), height: pctY(108.56) }}
        />
        {/* Not on the mobile map in Figma. */}
        <span
          aria-hidden="true"
          className={`max-md:hidden absolute rounded-[6.39px] transition-colors duration-500 ${dark ? "bg-[#2A2A2A]" : "bg-[#D7D7D7]"}`}
          style={{ left: pctX(264), top: pctY(432.9), width: pctX(212), height: pctY(116.6) }}
        />
        <span
          aria-hidden="true"
          className={`absolute rounded-[2px] transition-colors duration-500 md:rounded-[6.39px] ${dark ? "bg-[#2A2A2A]" : "bg-[#D7D7D7]"}`}
          style={{ left: pctX(870.07), top: pctY(250.64), width: pctX(175.61), height: pctY(110.16) }}
        />
        {MAP_ROADS_V.map(([x, w]) => (
          <span
            key={`v${x}`}
            aria-hidden="true"
            className={`absolute top-0 h-full transition-colors duration-500 ${dark ? "bg-[#333333]" : "bg-white"}`}
            style={{ left: pctX(x), width: pctX(w) }}
          />
        ))}
        {MAP_ROADS_H.map(([y, h]) => (
          <span
            key={`h${y}`}
            aria-hidden="true"
            className={`absolute left-0 w-full transition-colors duration-500 ${dark ? "bg-[#333333]" : "bg-white"}`}
            style={{ top: pctY(y), height: pctY(h) }}
          />
        ))}

        <svg aria-hidden="true" viewBox={`0 0 ${MAP_W} ${MAP_H}`} preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <path
            ref={pathRef}
            d={ROUTE}
            fill="none"
            stroke="#EC008C"
            strokeWidth="4.79"
            strokeDasharray="6.4 9.6"
            strokeLinecap="round"
            className="max-md:[vector-effect:non-scaling-stroke] max-md:[stroke-width:1.8px] max-md:[stroke-dasharray:3_4]"
          />
        </svg>

        {STOPS.map((s, i) => {
          const isActive = i === active;
          const visited = i < active;
          return (
            <button
              key={s.time}
              type="button"
              onClick={() => go(i)}
              tabIndex={isActive ? -1 : 0}
              aria-hidden={isActive || undefined}
              aria-label={`Stop ${i + 1}: ${s.place}, ${s.time}`}
              className={`group absolute flex flex-col items-center gap-[3px] -translate-x-1/2 -translate-y-2 transition-opacity duration-300 md:gap-[8px] md:-translate-y-[14.37px] ${
                isActive ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
              style={{ left: pctX(s.x), top: pctY(s.y) }}
            >
              <span
                className={`${INTER} flex items-center justify-center w-4 h-4 rounded-full text-[9px] font-bold transition-colors duration-500 group-hover:bg-[#E6007E] group-hover:text-white md:w-[28.74px] md:h-[28.74px] md:text-[14.37px] ${
                  visited ? "bg-[#EC008C] text-white" : dark ? "bg-white text-[#111111]" : "bg-[#111111] text-white"
                }`}
              >
                {i + 1}
              </span>
              <span
                className={`${INTER} flex items-center h-[14px] rounded-[7px] px-[6px] text-[8px] whitespace-nowrap transition-colors duration-500 md:h-[22.35px] md:rounded-[11.18px] md:px-[10px] md:text-[11.97px] ${
                  dark ? "bg-[#111111] text-white font-semibold" : "bg-white text-[#111111] font-medium"
                }`}
              >
                {s.place}
              </span>
            </button>
          );
        })}

        <StopCard
          stop={STOPS[shown]}
          dark={dark}
          visible={visible}
          className="max-md:hidden absolute transition-[left,top] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
          style={{ left: pctX(stop.cardX), top: pctY(stop.cardY), transitionDuration: `${travel}ms` }}
        />

        {/* Riya's avatar, moved along the route by the effect above; drawn over the card while it travels. */}
        <span
          ref={avatarRef}
          aria-hidden="true"
          className="absolute pointer-events-none"
          style={{ left: pctX(STOPS[0].x), top: pctY(STOPS[0].y) }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={dark ? "/images/app-new/follow/halo-dark.svg" : "/images/app-new/follow/halo-light.svg"}
            alt=""
            className="absolute -left-[19px] -top-[19px] w-[38px] h-[38px] max-w-none md:-left-[37px] md:-top-[37px] md:w-[74px] md:h-[74px]"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={dark ? "/images/app-new/follow/ring-dark.svg" : "/images/app-new/follow/ring-light.svg"}
            alt=""
            className="absolute -left-[15px] -top-[15px] w-[30px] h-[30px] max-w-none md:-left-[29px] md:-top-[29px] md:w-[58px] md:h-[58px]"
          />
          <Image
            src={stop.avatar}
            alt=""
            width={54}
            height={54}
            className="absolute -left-3 -top-3 w-6 h-6 max-w-none rounded-full object-cover md:-left-[23px] md:-top-[23px] md:w-[46px] md:h-[46px]"
          />
        </span>
      </div>

      {/* ---------- Mobile card ---------- */}
      <MobileStopCard stop={STOPS[shown]} dark={dark} visible={visible} />

      {/* The cards above show one stop at a time; the other stories stay in the page code (hidden) so
          search engines read all four. Whichever stop is picked, each story is in the page once. */}
      {STOPS.map((s, i) =>
        i === shown ? null : (
          <article key={s.time} hidden>
            <p>
              {s.time} {s.place}
            </p>
            <h3>{s.title}</h3>
            <p>{s.tag}</p>
            <p>{s.text}</p>
          </article>
        ),
      )}

      {/* ---------- Tabs: 2 x 2 on mobile ---------- */}
      <div role="tablist" aria-label="Times of day" className="grid grid-cols-2 gap-2 md:block">
        {STOPS.map((s, i) => {
          const isActive = i === active;
          const look = isActive
            ? dark
              ? "bg-white border-[#E6007E] text-[#111111]"
              : "bg-[#111111] border-[#E6007E] text-white"
            : dark
              ? "bg-[#252525] border-[#8A8A8A] text-white hover:bg-[#2F2F2F]"
              : "bg-[#F5F5F5] border-[#111111]/60 text-[#111111] hover:bg-white md:border-[#4A4A4A]";
          return (
            <button
              key={s.time}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => go(i)}
              className={`relative flex flex-col items-center justify-center h-[64px] overflow-hidden rounded-[10px] border-[1.5px] px-[14px] text-center transition-colors duration-500 md:block md:h-[86px] md:rounded-[11.18px] md:border-[1.6px] md:px-0 md:text-left md:absolute md:left-(--x) md:top-[842px] md:w-[308.12px] ${look}`}
              style={{ "--x": `${TAB_X[i]}px` } as CSSProperties}
            >
              <span
                className={`${ANTON} text-[24px] leading-[28px] md:font-[family-name:var(--font-anton)] md:absolute md:left-[19.16px] md:top-[12.77px] md:text-[30.33px] md:leading-[normal]`}
              >
                {s.time}
              </span>{" "}
              <span
                className={`${INTER} text-[12px] leading-[16px] font-semibold md:absolute md:left-[19.16px] md:top-[52.68px] md:text-[13.57px] md:leading-[normal]`}
              >
                {s.part}
              </span>
              <span
                aria-hidden="true"
                className={`absolute left-0 bottom-0 h-1 bg-[#E6007E] transition-[width] duration-500 md:h-[4.79px] ${isActive ? "w-full" : "w-0"}`}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
