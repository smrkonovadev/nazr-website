"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Image from "@/components/ui/ZoomImage";
import { ANTON, INTER } from "@/components/home/shared";

interface JourneyMilestone {
  date: string;
  badge?: string;
  title: string;
  description: string;
  image: string;
  mobileImage: string;
  alt: string;
  imageBgClass?: string;
  /** The copy fits the closed card, so it needs no "Read more" */
  short?: boolean;
  /** Closed copy is three lines on phones instead of four */
  shortOnPhone?: boolean;
}

const MILESTONES: JourneyMilestone[] = [
  {
    date: "09/2025",
    title: "The idea",
    description:
      "Everywhere else we'd lived had clear safety systems. Back in India, safety felt scattered and hard to trust. We started with one question: why don't people use safety products? And we set out to build ones they would.",
    image: "/images/About/Vector.png",
    mobileImage: "/images/About/mobile/journey-1.webp",
    alt: "Early NAZR owl logo and product concept sketches in a notebook",
  },
  {
    date: "03/2026",
    title: "First prototypes",
    description:
      "Our first prototypes were ready. Over the next few months, we built our supply chain, refined On Me, developed Sip Check and built the NAZR App.",
    image: "/images/About/Vector (1).png",
    mobileImage: "/images/About/mobile/journey-2.webp",
    alt: "Early 3D-printed On Me spray prototypes and Sip Check disc samples",
    short: true,
  },
  {
    date: "08/2026",
    title: "Products launch",
    description:
      "On Me and Sip Check went live, made in India, with Sip Check as India's first anti-\u2060spiking drink seal.",
    image: "/images/About/journey-products.webp",
    mobileImage: "/images/About/mobile/journey-3.webp",
    alt: "Official launch packaging for On Me pepper spray and Sip Check drink covers",
    imageBgClass: "bg-white",
    short: true,
  },
  {
    date: "08/2026",
    title: "App launch",
    description:
      "The NAZR App went live on Google Play and the App Store, putting SOS, Shield Mode and Trusted Circle on every phone.",
    image: "/images/About/Vector (3).png",
    mobileImage: "/images/About/mobile/journey-4.webp",
    alt: "Hand tapping SOS on the launched NAZR mobile application",
    short: true,
  },
  {
    date: "09/2026",
    badge: "ONWARDS",
    title: "Piloting now",
    description:
      "We launched the full NAZR ecosystem with our first community events in Delhi, ran our first college workshop, became a DPIIT recognised startup and partnered with a state MMA championship. Now, we're opening pilots with colleges and organisations across India.",
    image: "/images/About/Vector (4).png",
    mobileImage: "/images/About/mobile/journey-5.webp",
    alt: "NAZR branded octagon and community safety event setup in Delhi",
    shortOnPhone: true,
  },
];

// Phones: the same tour as the homepage's "A day with NAZR" (HomeDayTimeline), with the same timings.
const FIRST_STEP_MS = 300;
const STEP_MS = 1700;

export function AboutJourneySection() {
  const [opened, setOpened] = useState<number[]>([]);
  const railRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(-1);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  // The rail is hidden on desktop, so it never comes into view there and the tour never runs. The cards are
  // taller than the screen, so "in view" means the rail crosses the middle of the screen, not a share of it.
  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "-35% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused) return;
    const timer = setTimeout(
      () => setActive((a) => (a + 1) % MILESTONES.length),
      active === -1 ? FIRST_STEP_MS : STEP_MS,
    );
    return () => clearTimeout(timer);
  }, [inView, paused, active]);

  // The copy is cut short (four lines on desktop) until "Read more" is clicked, which opens it in full.
  const readMore = (index: number) => {
    flushSync(() => setOpened((current) => [...current, index]));
    // The button is gone now, so hand keyboard focus to the copy it opened
    document.getElementById(`journey-copy-${index}`)?.focus({ preventScroll: true });
  };

  return (
    <section
      aria-labelledby="nazr-journey-heading"
      className="w-full bg-[#111111] text-white opacity-100 py-[40px] px-[16px] flex flex-col gap-6 md:px-[120px] md:min-h-[874px] md:pt-[100px] md:pb-[60px] md:gap-0"
    >
      {/* ---------- Label & Header Container ---------- */}
      <div className="w-full max-w-[361px] mx-auto md:mx-0 md:max-w-none md:w-full flex flex-col items-center text-center md:items-start md:text-left opacity-100">
        <p className="sec-eyebrow sec-dash-mobile">
          THE NAZR JOURNEY
        </p>

        <h2
          id="nazr-journey-heading"
          className="sec-title text-white"
        >
          EVERY STEP MOVES US
          <br />
          FORWARD.
        </h2>
      </div>

      {/* ---------- Horizontal Timeline Connector ---------- */}
      <div
        aria-hidden="true"
        className="relative hidden w-full items-center justify-between md:mt-[40px] md:flex md:h-[14px]"
      >
        <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[#252525]" />
        {MILESTONES.map((item, idx) => (
          <span
            key={item.title}
            className={`relative h-[14px] w-[14px] rounded-full ${idx === MILESTONES.length - 1 ? "bg-[#EC008C]" : "bg-[#252525]"}`}
          />
        ))}
      </div>

      {/* ---------- 5 Milestone Cards ---------- */}
      <div
        onMouseLeave={() => setPaused(false)}
        className="relative grid grid-cols-1 pl-[30px] md:pl-0 md:grid-cols-5 gap-[14px] md:mt-[28px] w-full max-w-[361px] mx-auto md:mx-0 md:max-w-none md:w-full md:justify-between md:gap-4 opacity-100"
      >
        {/* Phone timeline: a 16px rail beside the cards, with a dot at the top of each that lights up in turn */}
        <span ref={railRef} aria-hidden="true" className="absolute inset-y-0 left-0 w-[16px] md:hidden" />
        {MILESTONES.map((item, index) => {
          const open = opened.includes(index);
          const isActive = index === active;
          const pick = () => {
            setPaused(true);
            setActive(index);
          };
          return (
          <article
            key={item.title}
            onClick={pick}
            onFocus={pick}
            onBlur={() => setPaused(false)}
            className={`group relative w-full rounded-[14px] bg-[#FFFFFF0F] md:rounded-[16px] md:bg-[#252525] flex flex-col max-md:transition-shadow max-md:duration-500 ${
              isActive ? "max-md:shadow-[0_0_0_1px_rgba(236,0,140,0.6),0_0_30px_rgba(236,0,140,0.22)]" : ""
            }`}
          >
            {/* The line from this dot to the next one */}
            {index < MILESTONES.length - 1 && (
              <span aria-hidden="true" className="absolute left-[-23px] top-[8px] bottom-[-22px] w-[2px] bg-[#E6007E] md:hidden" />
            )}
            <span
              aria-hidden="true"
              className={`absolute left-[-30px] top-0 flex h-[16px] w-[16px] items-center justify-center rounded-full border-4 border-[#E6007E] transition-[background-color,box-shadow,transform] duration-500 md:hidden ${
                isActive
                  ? "bg-[#EC008C] scale-125 shadow-[0_0_0_6px_rgba(236,0,140,0.25),0_0_22px_rgba(236,0,140,0.9)]"
                  : "bg-[#111111]"
              }`}
            >
              <span className={`h-[8px] w-[8px] shrink-0 rounded-full transition-colors duration-500 ${isActive ? "bg-white" : ""}`} />
            </span>

            {/* Card Image */}
            <div
              className={`relative w-full h-[200px] md:h-[150px] shrink-0 overflow-hidden rounded-t-[14px] md:rounded-t-[16px] ${
                item.imageBgClass ?? "bg-[#1A1A1A]"
              }`}
            >
              <Image src={item.mobileImage} alt={item.alt} fill sizes="342px" className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06] md:hidden" />
              <Image src={item.image} alt={item.alt} fill sizes="227px" className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08] max-md:hidden" />
            </div>

            {/* Card Copy */}
            <div className={`px-[16px] pt-[16px] pb-[20px] flex-1 flex flex-col gap-[10px] md:gap-0 md:px-5 md:pt-5 md:pb-[18px]`}>
              <div className="flex items-center md:items-baseline justify-start md:justify-between gap-[10px] md:gap-2">
                <span
                  className={`${ANTON} inline-flex items-center justify-center min-w-[101px] h-[34px] py-[4px] px-[10px] rounded-[4px] bg-[#E6007E] text-white font-normal text-[24px] leading-[1.1] md:min-w-0 md:h-auto md:p-0 md:rounded-none md:bg-transparent md:text-[30px] md:leading-[45px] tracking-[0] md:text-[#EC008C] max-md:transition-shadow max-md:duration-500 ${
                    isActive ? "max-md:shadow-[0_0_12px_rgba(236,0,140,0.9),0_0_28px_rgba(236,0,140,0.55)]" : ""
                  }`}
                >
                  {item.date}
                </span>
                {item.badge && (
                  <span
                    className={`${INTER} md:font-[family-name:var(--font-anton)] font-medium md:font-normal text-[12px] leading-[14px] md:leading-[1] tracking-[0.14em] md:tracking-[0] uppercase text-white md:text-[13px] md:text-[#EC008C]`}
                  >
                    {item.badge}
                  </span>
                )}
              </div>

              <h3
                className={`${INTER} m-0 font-semibold md:font-bold text-[18px] leading-[1.3] md:leading-[22px] tracking-[0] text-white md:mt-[-2px]`}
              >
                {item.title}
              </h3>

              <p
                id={`journey-copy-${index}`}
                tabIndex={-1}
                className={`${INTER} m-0 font-normal text-[14px] leading-[1.6] tracking-[0] max-md:leading-[22px] max-md:tracking-[-0.01em] text-[#FFFFFFB8] md:text-[#BDBDBD] outline-none md:mt-[8px] md:leading-[20px] ${
                  open || item.short
                    ? ""
                    : `max-md:overflow-hidden ${item.shortOnPhone ? "max-md:max-h-[66px]" : "max-md:max-h-[88px]"} md:line-clamp-4`
                }`}
              >
                {item.description}
              </p>

              {!open && !item.short && (
                <button
                  type="button"
                  aria-label={`Read more: ${item.title}`}
                  aria-expanded={false}
                  aria-controls={`journey-copy-${index}`}
                  onClick={() => readMore(index)}
                  className={`${INTER} block w-fit md:mt-[8px] p-0 text-[14px] leading-[17px] text-[#E6007E] underline underline-offset-[3px] cursor-pointer hover:text-[#EC008C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white`}
                >
                  Read more
                </button>
              )}
            </div>
          </article>
          );
        })}
      </div>
    </section>
  );
}
