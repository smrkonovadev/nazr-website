"use client";

import { useRef, useState } from "react";
import Image from "@/components/ui/ZoomImage";
import { ANTON, H2, INTER, Eyebrow } from "./ui";
import { INITIATIVES, SECTION } from "./communityData";

// Figma "03 What We Stand For" mobile (426:15034): a 2 x 2 grid of tab cards over the panel.
// Desktop "02 Our Initiatives (tabs)" (Nazr 2:4709), 1440 x 1056, 120px padding, 48px under the heading: a vertical tab list with the
// selected initiative's photo, title and line on the right.
export function CommunityInitiatives() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = INITIATIVES[active];

  function select(i: number) {
    const next = (i + INITIATIVES.length) % INITIATIVES.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const keys: Record<string, number> = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: INITIATIVES.length - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      select(keys[e.key]);
    }
  }

  return (
    <section
      id={SECTION.initiatives}
      aria-labelledby="community-initiatives-heading"
      className="flex w-full scroll-mt-4 flex-col gap-4 bg-[#111111] px-4 py-14 text-white md:min-h-[1056px] md:gap-12 md:p-[120px]"
    >
      <div className="flex flex-col gap-[16px] max-md:items-center md:gap-5">
        <Eyebrow className="translate-y-[0px] md:translate-y-[4px] ">What We Stand For</Eyebrow>
        <h2 id="community-initiatives-heading" className={`${H2} max-md:text-center md:w-[552px] md:leading-[70px]`}>
          <span className="block">CREATING AWARENESS.</span>
          <span className="block md:text-[#EC008C]">ENCOURAGING ACTION.</span>
        </h2>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-16">
        <div
          role="tablist"
          aria-label="Our initiatives"
          onKeyDown={onKeyDown}
          className="grid grid-cols-2 gap-2 md:flex md:w-[440px] md:shrink-0 md:flex-col md:gap-0"
        >
          {INITIATIVES.map((item, i) => {
            const selected = i === active;
            return (
              <button
                key={item.title}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={`initiative-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="initiative-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={`flex w-full flex-col items-center gap-1.5 rounded-[14px] border p-3 text-center transition-colors md:text-left md:h-20 md:flex-row md:items-center md:gap-5 md:rounded-none md:border-0 md:bg-transparent md:py-6 md:pr-0 md:pl-5 ${
                  selected
                    ? "border-[#E6007E] bg-[#E6007E]/12 text-white md:border-l-[3px] md:border-[#EC008C]"
                    : "border-white/12 text-white/48 hover:text-white/72 md:border-l md:border-white md:text-[#8A8A8A] md:hover:text-[#D9D9D9]"
                }`}
              >
                <span
                  className={`${INTER} text-[12px] leading-[normal] font-medium md:text-[15px] md:leading-[1.2] md:font-semibold ${
                    selected ? "text-[#E6007E] md:text-[#EC008C]" : ""
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={`${ANTON} text-[18px] leading-[19px] md:text-[32px] md:leading-none`}>{item.title}</span>
              </button>
            );
          })}
        </div>

        <div
          id="initiative-panel"
          role="tabpanel"
          aria-labelledby={`initiative-tab-${active}`}
          className="flex min-w-0 flex-col md:flex-1"
        >
          <div className="group relative h-[208px] w-full overflow-hidden rounded-[12px] md:h-[400px] md:rounded-[24px]">
            {/* All photos stay mounted so switching tabs is a cross-fade, not a fresh load. */}
            {INITIATIVES.map((item, i) => (
              <Image
                key={item.image}
                src={item.image}
                alt={i === active ? item.alt : ""}
                aria-hidden={i !== active}
                fill
                // Eager: the hidden tabs' photos must be ready before they are picked, or the alt text shows.
                loading="eager"
                sizes="(min-width: 768px) 696px, 100vw"
                className={`object-cover [object-position:var(--pos-m)] md:[object-position:var(--pos-d)] [transition:opacity_300ms_cubic-bezier(0.4,0,0.2,1),scale_500ms_ease-out] group-hover:scale-[1.05] ${
                  i === active ? "opacity-100" : "opacity-0"
                }`}
                style={
                  {
                    "--pos-m": item.position?.mobile ?? "50% 50%",
                    "--pos-d": item.position?.desktop ?? "50% 50%",
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
          <h3 className={`${ANTON} mb-0 mt-3 text-center text-[24px] leading-none text-white md:mt-5 md:text-left md:text-[32px]`}>{current.title}</h3>
          <p className={`${INTER} mb-0 mt-3 text-center text-[16px] leading-[22px] text-white/72 md:mt-5 md:text-left md:w-full md:max-w-[600px] md:leading-[22px] md:text-[#BDBDBD]`}>
            {current.body}
          </p>
        </div>
      </div>
    </section>
  );
}
