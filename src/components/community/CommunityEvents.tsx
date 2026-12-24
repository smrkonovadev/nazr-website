"use client";

import { useRef, useState } from "react";
import Image from "@/components/ui/ZoomImage";
import { ANTON, H2, INTER, Eyebrow } from "./ui";
import { EVENTS } from "./communityData";

// Figma "05 Where We Connect" mobile  centred header, then a row of 315px black cards
// (282px photo) 14px apart that scrolls sideways, and a progress bar under it.
// Desktop "04 Events (posters)" (Nazr 2:4758), 1440 x 961, 120px padding: three poster cards with a 300px photo.
const TRACK = 186;
const THUMB = 43.823;

export function CommunityEvents() {
  const [progress, setProgress] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  function onScroll() {
    const el = listRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  }

  return (
    <section
      id="events"
      aria-labelledby="community-events-heading"
      className="flex w-full flex-col gap-4 bg-[#F5F5F5] px-4 py-14 text-[#111111] md:min-h-[961px] md:gap-12 md:p-[120px]"
    >
      <div className="flex flex-col gap-[16px] max-md:items-center md:gap-5">
        <Eyebrow className="translate-y-[0px] md:translate-y-[4px] ">Where We Connect</Eyebrow>
        {/* Figma sets this heading at Anton's "normal" line height: 96px at 64px. */}
        <h2 id="community-events-heading" className={`${H2} max-md:text-center md:mb-[26px] md:w-[1000px] md:leading-[70px]`}>
          REAL CONVERSATIONS. REAL CONNECTIONS.
        </h2>
      </div>
      <ul
        ref={listRef}
        onScroll={onScroll}
        className="m-0 flex list-none snap-x snap-mandatory gap-3.5 overflow-x-auto p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:snap-none md:grid-cols-3 md:gap-6 md:overflow-visible"
      >
        {EVENTS.map((event, i) => (
          <li
            key={i}
            className="group flex w-[315px] shrink-0 snap-start flex-col overflow-hidden rounded-[12px] bg-[#111111] md:w-auto md:shrink md:rounded-[20px]"
          >
            <div className="relative h-[282px] w-full overflow-hidden md:h-[300px]">
              {event.mobileImage ? (
                <>
                  <Image
                    src={event.mobileImage}
                    alt={event.alt}
                    fill
                    sizes="315px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06] md:hidden"
                    style={{ objectPosition: event.mobilePosition ?? "50% 50%" }}
                  />
                  <Image src={event.image} alt="" fill sizes="384px" className="hidden object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06] md:block" />
                </>
              ) : (
                <Image src={event.image} alt={event.alt} fill sizes="(min-width: 768px) 384px, 315px" className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06]" />
              )}
            </div>
            <div className="flex flex-col items-start gap-2 px-4 pt-4 pb-5 md:gap-2.5 md:px-7 md:pt-6 md:pb-7">
              <p className="m-0 flex items-center gap-3 md:items-end">
                <span className={`${ANTON} text-[28px] leading-none text-[#E6007E] md:text-[30px] md:leading-[28px] md:text-[#EC008C]`}>
                  {event.day}
                </span>
                <span className={`${INTER} text-[12px] leading-[14px] font-semibold tracking-[0.14em] uppercase text-[#BDBDBD]`}>
                  {event.monthYear}
                </span>
              </p>
              <p className={`${INTER} m-0 text-[12px] font-semibold leading-[14px] tracking-[0.14em] uppercase text-[#EC008C]`}>
                {event.kind}
              </p>
              <h3 className={`${INTER} m-0 text-[22px] leading-[29px] font-bold text-white`}>{event.name}</h3>
              <p className={`${INTER} m-0 text-[14px] leading-[22px] text-[#BDBDBD]`}>{event.location}</p>
            </div>
          </li>
        ))}
      </ul>
      {/* Scroll position: a pink thumb that slides along a grey track (mobile only). */}
      <div aria-hidden="true" className="relative mx-auto h-[5px] w-[186px] rounded-full bg-[#959595]/50 md:hidden">
        <div
          className="absolute top-0 left-0 h-full rounded-full bg-[#E6007E]"
          style={{ width: THUMB, transform: `translateX(${progress * (TRACK - THUMB)}px)` }}
        />
      </div>
    </section>
  );
}
