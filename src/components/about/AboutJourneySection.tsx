"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ANTON, INTER } from "@/components/home/shared";

interface JourneyMilestone {
  date: string;
  badge?: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  imageBgClass?: string;
  active?: boolean;
}

const MILESTONES: JourneyMilestone[] = [
  {
    date: "09/2025",
    title: "The idea",
    description:
      "Everywhere else we'd lived had clear safety systems. Back in India, safety felt scattered and hard to trust. We started with one question: why don't people use safety products? And we set out to build ones they would.",
    image: "/images/About/Vector.png",
    alt: "Early NAZR owl logo and product concept sketches in a notebook",
  },
  {
    date: "03/2026",
    title: "First prototypes",
    description:
      "Our first prototypes were ready. Over the next few months, we built our supply chain, refined On Me, developed Sip Check and built the NAZR App.",
    image: "/images/About/Vector (1).png",
    alt: "Early 3D-printed On Me spray prototypes and Sip Check disc samples",
  },
  {
    date: "08/2026",
    title: "Products launch",
    description:
      "On Me and Sip Check went live, made in India, with Sip Check as India's first anti-spiking drink seal.",
    image: "/images/About/nazr-360.jpg",
    alt: "Official launch packaging for On Me pepper spray and Sip Check drink covers",
    imageBgClass: "bg-white",
  },
  {
    date: "08/2026",
    title: "App launch",
    description:
      "The NAZR App went live on Google Play and the App Store, putting SOS, Shield Mode and Trusted Circle on every phone.",
    image: "/images/About/Vector (3).png",
    alt: "Hand tapping SOS on the launched NAZR mobile application",
  },
  {
    date: "09/2026",
    badge: "ONWARDS",
    title: "Piloting now",
    description:
      "We launched the full NAZR ecosystem with our first community events in Delhi, ran our first college workshop, became a DPIIT recognised startup and partnered with a state MMA championship. Now, we're opening pilots with colleges and organisations across India.",
    image: "/images/About/Vector (4).png",
    alt: "NAZR branded octagon and community safety event setup in Delhi",
    active: true,
  },
];

export function AboutJourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(MILESTONES.length - 1);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % MILESTONES.length), 1700);
    return () => window.clearTimeout(timer);
  }, [active, inView, paused]);

  const selectMilestone = (index: number) => {
    setActive(index);
    setPaused(true);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="nazr-journey-heading"
      className="w-full bg-[#111111] text-white opacity-100 py-12 px-[16px] flex flex-col gap-6 md:px-[120px] md:py-20 md:gap-10"
      onMouseLeave={(event) => {
        if (!event.currentTarget.contains(document.activeElement)) setPaused(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
      {/* ---------- Label & Header Container ---------- */}
      <div className="w-full max-w-[361px] mx-auto md:mx-0 md:max-w-none md:w-full flex flex-col items-start gap-[16px] opacity-100">
        <p
          className={`${INTER} m-0 flex items-center gap-[16px] font-medium md:font-semibold text-[16px] leading-[20px] tracking-[0.14em] uppercase text-[#EC008C]`}
        >
          <span aria-hidden="true" className="block w-7 h-[2px] shrink-0 bg-[#EC008C]" />
          THE NAZR JOURNEY
        </p>

        <h2
          id="nazr-journey-heading"
          className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] tracking-[0] uppercase text-white md:text-[64px] md:leading-[0.95]`}
        >
          EVERY STEP MOVES US
          <br />
          FORWARD.
        </h2>
      </div>

      {/* ---------- Horizontal Timeline Connector ---------- */}
      <div
        aria-label="Journey milestones"
        className="hidden md:grid md:grid-cols-5 gap-4 items-center relative w-full h-[22px]"
      >
        <div aria-hidden="true" className="absolute left-[calc((100%-64px)/10)] right-[calc((100%-64px)/10)] top-1/2 -translate-y-1/2 h-[4px] rounded-full bg-[#EC008C]/20">
          <span className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,#FFFFFF_0%,#F7A8D4_35%,#EC008C_100%)] shadow-[0_0_14px_rgba(236,0,140,0.55)] transition-[width] duration-[900ms] ease-in-out motion-reduce:transition-none" style={{ width: `${active / (MILESTONES.length - 1) * 100}%` }} />
          <span className="absolute top-1/2 h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/90 blur-[6px] transition-[left] duration-[900ms] ease-in-out motion-reduce:transition-none" style={{ left: `${active / (MILESTONES.length - 1) * 100}%` }} />
        </div>
        {MILESTONES.map((item, idx) => (
          <button
            type="button"
            key={`${item.date}-${idx}`}
            aria-label={`${item.date}: ${item.title}`}
            aria-pressed={active === idx}
            onMouseEnter={() => selectMilestone(idx)}
            onFocus={() => selectMilestone(idx)}
            onClick={() => selectMilestone(idx)}
            className={`relative z-10 mx-auto flex w-[22px] h-[22px] items-center justify-center rounded-full border-2 border-[#EC008C] transition-[background-color,box-shadow,transform] duration-500 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-white motion-reduce:transition-none ${
              active === idx ? "bg-[#EC008C] scale-125 shadow-[0_0_0_6px_rgba(236,0,140,0.25),0_0_22px_rgba(236,0,140,0.9)]" : "bg-[#111111]"
            }`}
          >
            <span aria-hidden="true" className={`w-[10px] h-[10px] rounded-full ${active === idx ? "bg-white" : "bg-[#EC008C]"}`} />
          </button>
        ))}
      </div>

      {/* ---------- 5 Milestone Cards ---------- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 w-full max-w-[361px] mx-auto md:mx-0 md:max-w-none md:w-full md:justify-between md:gap-4 opacity-100">
        {MILESTONES.map((item, index) => (
          <article
            key={item.title}
            tabIndex={0}
            onMouseEnter={() => selectMilestone(index)}
            onFocus={() => selectMilestone(index)}
            className={`w-full min-h-[423px] rounded-[14px] bg-[#FFFFFF0F] md:min-h-0 md:rounded-[16px] md:bg-[#252525] overflow-hidden flex flex-col transition-[box-shadow,transform] duration-500 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${active === index ? "ring-1 ring-[#EC008C]/60 shadow-[0_0_30px_rgba(236,0,140,0.22)] md:-translate-y-[6px]" : "ring-1 ring-transparent"}`}
          >
            {/* Card Image */}
            <div
              className={`relative w-full h-[200px] md:h-[clamp(120px,16vh,200px)] shrink-0 overflow-hidden ${
                item.imageBgClass ?? "bg-[#1A1A1A]"
              }`}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 767px) 361px, 227px"
                className="object-cover"
              />
            </div>

            {/* Card Copy */}
            <div className="p-5 flex-1 flex flex-col gap-3 md:gap-2.5">
              <div className="flex items-center md:items-baseline justify-start md:justify-between gap-3 md:gap-2">
                <span
                  className={`${ANTON} inline-flex items-center justify-center min-w-[101px] h-[34px] py-[4px] px-[10px] rounded-[4px] bg-[#E6007E] text-white font-normal text-[24px] leading-[1.1] md:min-w-0 md:h-auto md:p-0 md:rounded-none md:bg-transparent md:text-[30px] md:leading-[1] tracking-[0] md:text-[#EC008C] transition-[text-shadow] duration-500 ${active === index ? "[text-shadow:0_0_18px_rgba(236,0,140,0.85)]" : ""}`}
                >
                  {item.date}
                </span>
                {item.badge && (
                  <span
                    className={`${INTER} md:font-[family-name:var(--font-anton)] font-medium md:font-normal text-[16px] leading-[1.2] md:leading-[1] tracking-[0.14em] md:tracking-[0.06em] uppercase text-[#FFFFFFB8] md:text-[#EC008C]`}
                  >
                    {item.badge}
                  </span>
                )}
              </div>

              <h3
                className={`${INTER} m-0 font-semibold md:font-bold text-[18px] leading-[1.3] md:leading-[1.15] tracking-[0] text-white`}
              >
                {item.title}
              </h3>

              <p
                className={`${INTER} m-0 font-normal text-[14px] leading-[1.6] md:leading-[1.35] tracking-[0] text-[#FFFFFFB8] md:text-[#BDBDBD]`}
              >
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
