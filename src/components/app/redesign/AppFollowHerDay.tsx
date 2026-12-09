"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ANTON, INTER } from "@/components/home/shared";

// Figma WebReDesign "Follow her day" (frame 32:121) and its four timeline states (nodes 295:3489 to
// 295:3492). The section runs from the end of Shield Mode (Figma y 2972.5) to the bottom of the tabs,
// so desktop positions are the Figma y values minus 2972.5. Map: 1259.6 x 600.3 at (90.6, 208.1).
//
// Picking a time (or a stop on the map) moves Riya's avatar along the route to that stop and slides the
// stop card next to her. Morning and afternoon use the light map; evening and night switch the whole
// section to the dark one, as in the Figma states.

const BEBAS = "font-[family-name:var(--font-bebas)] font-normal";

type Stop = {
  time: string;
  part: string;
  place: string;
  title: string;
  tag: string;
  text: string;
  photo: string;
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
    photo: "/images/app-new/follow/photo-0845.jpg",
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
    photo: "/images/app-new/follow/photo-1330.jpg",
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
    photo: "/images/app-new/follow/photo-1700.jpg",
    avatar: "/images/app-new/follow/avatar-1700.jpg",
    x: 807.7,
    y: 409.4,
    at: 0.6614,
    cardX: 448.8,
    cardY: 183.75,
  },
  {
    time: "23:40",
    part: "Night",
    place: "Ride home",
    title: "THE RIDE HOME",
    tag: "SHIELD MODE",
    text: "Set your destination and check in along the way. Miss one and your circle is alerted.",
    photo: "/images/app-new/follow/photo-2340.jpg",
    avatar: "/images/app-new/follow/avatar-2340.jpg",
    x: 1104.2,
    y: 139.7,
    at: 1,
    cardX: 750.9,
    cardY: 19.4,
  },
];

// One route through all four stops, traced from the Figma routes of the four states.
const ROUTE =
  "M150.2 438.2C157.6 436.9 180.6 435.9 194.6 430.2C208.7 424.4 222.1 413.7 234.5 403.7C246.8 393.8 257.9 382 268.9 370.5C280 359 290.2 346.6 300.8 334.6C311.3 322.6 321.5 310.3 332.2 298.5C343 286.6 353.7 274.6 365.4 263.8C377.1 253 389.1 242 402.4 233.5C415.8 225 430.4 217 445.5 212.9C460.6 208.9 477.4 207.8 492.8 209.4C508.2 211 523.9 216.2 538 222.6C552.2 229.1 565.3 238.5 577.8 248.1C590.3 257.6 601.5 268.9 612.8 279.9C624.1 290.9 634.6 302.7 645.5 314.1C656.5 325.5 667 337.3 678.5 348C690 358.8 701.6 369.8 714.5 378.7C727.4 387.6 741.5 396.2 755.8 401.4C770.2 406.6 784 410.4 800.8 409.9C817.7 409.4 840.2 403.5 856.9 398.3C873.5 393.1 887.3 387.4 900.6 378.8C913.9 370.2 925.6 358.6 936.6 347C947.5 335.4 957 322.2 966.3 309.1C975.6 296.1 983.9 282.2 992.5 268.7C1001.1 255.1 1009.1 241.2 1017.9 227.8C1026.8 214.4 1035.3 200.5 1045.6 188.4C1055.9 176.2 1070.1 162.9 1079.9 154.8C1089.7 146.7 1100.2 142.1 1104.3 139.6";

const MAP_W = 1259.6;
const MAP_H = 600.27;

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
          alt=""
          width={270}
          height={172}
          className="ml-[3.19px] w-[269.8px] h-[172.42px] max-w-none rounded-[9.58px] object-cover"
        />
        <p className="m-0 mt-[9.58px] flex items-baseline gap-[6px] whitespace-nowrap">
          <span className={`${BEBAS} text-[33.53px] leading-[40px] text-[#E6007E]`}>{stop.time}</span>
          <span className={`text-[12.77px] font-semibold transition-colors duration-500 ${dark ? "text-[#BDBDBD]" : "text-white"}`}>{stop.place}</span>
        </p>
        <h3 className={`${BEBAS} m-0 -mt-[5px] text-[27.14px] leading-[33px] whitespace-nowrap`}>{stop.title}</h3>
        <span className="mt-[7px] inline-flex items-center h-[23.95px] rounded-[4.79px] border-[1.6px] border-[#E6007E] px-[8px] text-[12.77px] leading-none font-bold">
          {stop.tag}
        </span>
        <p className="m-0 mt-[8px] w-[274px] text-[15.97px] leading-[23.95px] text-[#BDBDBD]">{stop.text}</p>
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
      avatar.style.transform = `translate(${p.x}px, ${p.y}px)`;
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
      className={`relative w-full px-4 pt-12 pb-10 transition-colors duration-500 md:p-0 md:h-[928px] ${
        dark ? "bg-[#111111] text-white" : "bg-[#F5F5F5] text-[#111111]"
      }`}
    >
      <p className={`${BEBAS} m-0 text-[24px] leading-[36px] text-[#E6007E] md:absolute md:left-[91px] md:top-[55.5px] md:text-[28.74px] md:leading-[normal]`}>
        USE IT YOUR WAY
      </p>
      <h2
        id="follow-her-day-heading"
        className={`${ANTON} m-0 text-[48px] leading-[64px] transition-[color,text-shadow] duration-500 md:absolute md:left-[89px] md:top-[90px] md:text-[64px] md:leading-[normal] md:whitespace-nowrap ${
          dark ? "text-white [text-shadow:0_0_24.7px_rgba(236,0,140,0.9),0_0_53px_rgba(236,0,140,0.5)]" : "text-[#0D100E]"
        }`}
      >
        FOLLOW HER DAY.
      </h2>
      <p
        className={`${INTER} m-0 mt-2 text-[16px] leading-[24px] font-semibold transition-colors duration-500 md:mt-0 md:absolute md:left-[809px] md:top-[165.5px] md:w-[553px] md:text-[17.56px] md:leading-[28.74px] ${
          dark ? "text-[#F5F5F5]" : "text-[#252525]"
        }`}
      >
        <span className="hidden md:inline">Tap a stop on the map, or a time below, and see how Nazr fits in.</span>
        <span className="md:hidden">Tap a time and see how Nazr fits in.</span>
      </p>

      {/* ---------- Map (desktop only) ---------- */}
      <div
        className={`hidden md:block absolute left-[90.6px] top-[208.1px] w-[1259.6px] h-[600.27px] overflow-hidden rounded-[19.16px] transition-colors duration-500 ${
          dark ? "bg-[#1E1E1E]" : "bg-[#E8E8E8]"
        }`}
      >
        <span aria-hidden="true" className={`absolute left-[705.63px] top-0 w-[553.97px] h-[108.56px] transition-colors duration-500 ${dark ? "bg-[#1A1A1A]" : "bg-[#DDE1E8]"}`} />
        <span aria-hidden="true" className={`absolute left-[264px] top-[432.9px] w-[212px] h-[116.6px] rounded-[6.39px] transition-colors duration-500 ${dark ? "bg-[#2A2A2A]" : "bg-[#D7D7D7]"}`} />
        <span aria-hidden="true" className={`absolute left-[870.07px] top-[250.64px] w-[175.61px] h-[110.16px] rounded-[6.39px] transition-colors duration-500 ${dark ? "bg-[#2A2A2A]" : "bg-[#D7D7D7]"}`} />
        {MAP_ROADS_V.map(([x, w]) => (
          <span key={`v${x}`} aria-hidden="true" className={`absolute top-0 h-full transition-colors duration-500 ${dark ? "bg-[#333333]" : "bg-white"}`} style={{ left: x, width: w }} />
        ))}
        {MAP_ROADS_H.map(([y, h]) => (
          <span key={`h${y}`} aria-hidden="true" className={`absolute left-0 w-full transition-colors duration-500 ${dark ? "bg-[#333333]" : "bg-white"}`} style={{ top: y, height: h }} />
        ))}

        <svg aria-hidden="true" viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="absolute inset-0 w-full h-full">
          <path ref={pathRef} d={ROUTE} fill="none" stroke="#EC008C" strokeWidth="4.79" strokeDasharray="6.4 9.6" strokeLinecap="round" />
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
              className={`group absolute flex flex-col items-center gap-[8px] -translate-x-1/2 transition-opacity duration-300 ${isActive ? "opacity-0 pointer-events-none" : "opacity-100"}`}
              style={{ left: s.x, top: s.y - 14.37 }}
            >
              <span
                className={`${INTER} flex items-center justify-center w-[28.74px] h-[28.74px] rounded-full text-[14.37px] font-bold transition-colors duration-500 group-hover:bg-[#E6007E] group-hover:text-white ${
                  visited ? "bg-[#EC008C] text-white" : dark ? "bg-white text-[#111111]" : "bg-[#111111] text-white"
                }`}
              >
                {i + 1}
              </span>
              <span
                className={`${INTER} flex items-center h-[22.35px] rounded-[11.18px] px-[10px] text-[11.97px] whitespace-nowrap transition-colors duration-500 ${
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
          className="absolute transition-[left,top] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
          style={{ left: stop.cardX, top: stop.cardY, transitionDuration: `${travel}ms` }}
        />

        {/* Riya's avatar, moved along the route by the effect above; drawn over the card while it travels. */}
        <span
          ref={avatarRef}
          aria-hidden="true"
          className="absolute left-0 top-0 pointer-events-none"
          style={{ transform: `translate(${STOPS[0].x}px, ${STOPS[0].y}px)` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dark ? "/images/app-new/follow/halo-dark.svg" : "/images/app-new/follow/halo-light.svg"} alt="" className="absolute -left-[43.1px] -top-[43.1px] w-[86.21px] h-[86.21px] max-w-none" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dark ? "/images/app-new/follow/ring-dark.svg" : "/images/app-new/follow/ring-light.svg"} alt="" className="absolute -left-[33.53px] -top-[33.53px] w-[67.05px] h-[67.05px] max-w-none" />
          <Image
            src={stop.avatar}
            alt=""
            width={54}
            height={54}
            className="absolute -left-[27.14px] -top-[27.14px] w-[54.28px] h-[54.28px] max-w-none rounded-full object-cover"
          />
        </span>
      </div>

      {/* ---------- Tabs ---------- */}
      <div role="tablist" aria-label="Times of day" className="mt-6 grid grid-cols-2 gap-3 md:mt-0 md:block">
        {STOPS.map((s, i) => {
          const isActive = i === active;
          const look = isActive
            ? dark
              ? "bg-white border-[#E6007E] text-[#111111]"
              : "bg-[#111111] border-[#E6007E] text-white"
            : dark
              ? "bg-[#252525] border-[#8A8A8A] text-white hover:bg-[#2F2F2F]"
              : "bg-[#F5F5F5] border-[#4A4A4A] text-[#111111] hover:bg-white";
          return (
            <button
              key={s.time}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => go(i)}
              className={`relative h-[86.21px] overflow-hidden rounded-[11.18px] border-[1.6px] text-left transition-colors duration-500 md:absolute md:left-(--x) md:top-[841.9px] md:w-[308.12px] ${look}`}
              style={{ "--x": `${TAB_X[i]}px` } as CSSProperties}
            >
              <span className={`${BEBAS} absolute left-[19.16px] top-[12.77px] text-[30.33px] leading-[normal]`}>{s.time}</span>
              <span className={`${INTER} absolute left-[19.16px] top-[52.68px] text-[13.57px] leading-[normal] font-semibold`}>{s.part}</span>
              <span
                aria-hidden="true"
                className={`absolute left-0 bottom-0 h-[4.79px] bg-[#E6007E] transition-[width] duration-500 ${isActive ? "w-full" : "w-0"}`}
              />
            </button>
          );
        })}
      </div>

      {/* ---------- Mobile card ---------- */}
      <div className="mt-6 flex justify-center md:hidden">
        <StopCard stop={STOPS[shown]} dark={dark} visible={visible} className="relative" />
      </div>
    </section>
  );
}
