"use client";

import { useEffect, useState, useRef } from "react";
import Image from "@/components/ui/ZoomImage";
import Link from "next/link";
import { DynamicDotLottie } from "@/components/lottie/DynamicDotLottie";

export function SafetyHabits() {
  const sectionRef = useRef<HTMLElement>(null);
  const mobileTouchStart = useRef<number | null>(null);
  const [isInView, setIsInView] = useState(false);

  const [activeCard, setActiveCard] = useState<number>(1);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);

  const [durations, setDurations] = useState<{ [key: number]: number }>({
    1: 8.67,
    2: 8.03,
    3: 6.46,
  });

  // Native IntersectionObserver replaces framer-motion useInView
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // When section enters viewport for the first time, reset to Card 1
  useEffect(() => {
    if (isInView && !hasEnteredView) {
      setHasEnteredView(true);
      setActiveCard(1);
    }
  }, [isInView, hasEnteredView]);

  const currentActive = hoveredCard !== null ? hoveredCard : activeCard;

  const handleDurationMeasured = (id: number, dur: number) => {
    if (dur > 0 && Math.abs((durations[id] || 0) - dur) > 0.1) {
      setDurations((prev) => ({ ...prev, [id]: dur }));
    }
  };

  const cards = [
    {
      id: 1,
      title: "SHIELD MODE",
      before: "“Text me when you reach”",
      withNazr:
        "Set a check-in for your trip. If you miss it, your Trusted Circle is alerted within minutes, and SOS triggers on its own.",
      lottieSrc: "/lottie/homepage/sh_sm_arm.lottie",
      phoneAlt: "NAZR app Shield Mode screen for check-ins during a trip",
      lottieScale: "scale-[0.96]",
    },
    {
      id: 2,
      title: "TRUSTED CIRCLE",
      // Desktop line breaks follow the Figma text.
      before: ["Sharing your location with whoever you", "remember."],
      withNazr: ["Choose up to five people once. They get", "your alerts and live location by SMS, and", "they don't need the app."],
      lottieSrc: "/lottie/homepage/sh_trusted_circle.lottie",
      phoneAlt: "NAZR app Trusted Circle screen with up to five emergency contacts",
      lottieScale: "scale-[0.96]",
    },
    {
      id: 3,
      title: "HELPLINE DIRECTORY",
      before: ["“Searching for the right number when it matters", "most.”"],
      withNazr: ["Verified helplines, from police to women's", "helplines, one tap away."],
      lottieSrc: "/lottie/homepage/sh_trigger.lottie",
      phoneAlt: "NAZR app Helpline Directory listing police and women's helplines",
      lottieScale: "scale-[0.96]",
    },
  ];

  // Auto-advance to next card ONLY when section is in view and progress bar completes
  useEffect(() => {
    if (!isInView) return;
    if (hoveredCard !== null) return;

    const currentDurationSec = durations[activeCard] || 8.0;
    const durationMs = currentDurationSec * 1000;

    const timer = setTimeout(() => {
      setActiveCard((prev) => (prev >= cards.length ? 1 : prev + 1));
    }, durationMs);

    return () => clearTimeout(timer);
  }, [isInView, activeCard, hoveredCard, durations, cards.length]);

  // Figma WebReDesign "Safety Habits" (node 245:828), 1440 x 1149. Desktop values are Figma px;
  // the cards are 405 / 405 / 395 wide with 59px between them. Mobile (node 99:3969) stacks the cards;
  // its texts are cap-trimmed in Figma, so the margins below are converted to line boxes.
  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#171717] relative z-20 overflow-x-hidden px-4 pt-[77.7px] pb-12 md:p-0 md:h-[1119px]"
    >
      {/* Title Block (Figma frame 394, 80, 659 wide; texts are cap-trimmed, so tops are offset) */}
      <div className="w-full flex flex-col items-center gap-6 text-center text-[#FFFFFF] md:block md:absolute md:left-[394px] md:top-0 md:w-[659px]">
        <h2 className="font-[family-name:var(--font-anton)] font-normal uppercase m-0 text-[36px] leading-[36px] md:absolute md:left-0 md:top-[76.4px] md:w-[659px] md:text-[64px] md:leading-[64px]">
          The Safety Habits You Already Have. <span className="text-[#E6007E]">Upgraded.</span>
        </h2>
        <p className="-mb-[12.4px] md:mb-0 font-[family-name:var(--font-inter)] font-normal m-0 text-[16px] leading-[24px] md:absolute md:left-[29px] md:top-[220.4px] md:w-[601px]">
          Designed around the routines women already rely on, with smarter tools to keep every journey connected, informed, and secure.
        </p>
      </div>

      {/* Mobile card carousel */}
      <div
        className="mt-[36.6px] w-full md:hidden"
        onPointerDown={(event) => { mobileTouchStart.current = event.clientX; }}
        onPointerUp={(event) => {
          if (mobileTouchStart.current === null) return;
          const delta = event.clientX - mobileTouchStart.current;
          if (Math.abs(delta) > 40) setActiveCard((current) => delta < 0 ? (current % cards.length) + 1 : current === 1 ? cards.length : current - 1);
          mobileTouchStart.current = null;
        }}
        onPointerCancel={() => { mobileTouchStart.current = null; }}
      >
        <div key={`mobile-habit-${activeCard}`} className="animate-[habit-in_.35s_ease-out] touch-pan-y">
          <HabitCardItem
            card={cards[activeCard - 1]}
            isActive={currentActive === activeCard}
            isInView={isInView}
            exactDuration={durations[activeCard] || 8.0}
            onDurationMeasured={(dur) => handleDurationMeasured(activeCard, dur)}
            onMouseEnter={() => setHoveredCard(activeCard)}
            onMouseLeave={() => setHoveredCard(null)}
            onClick={() => {}}
          />
        </div>
        <div className="mt-4 grid w-full grid-cols-[1fr_auto_1fr] items-center">
          <button type="button" onClick={() => setActiveCard((current) => current === 1 ? cards.length : current - 1)} aria-label="Previous safety habit" className="mr-4 flex h-9 w-9 justify-self-end items-center justify-center rounded-full border border-white/25 text-white"><svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
          <div className="flex items-center gap-2" aria-label={`Safety habit ${activeCard} of ${cards.length}`}>
            {cards.map((card) => <button key={card.id} type="button" onClick={() => setActiveCard(card.id)} aria-label={`Show ${card.title}`} aria-current={activeCard === card.id ? "true" : undefined} className={`h-2 rounded-full transition-all ${activeCard === card.id ? "w-7 bg-[#E6007E]" : "w-2 bg-white/35"}`} />)}
          </div>
          <button type="button" onClick={() => setActiveCard((current) => current >= cards.length ? 1 : current + 1)} aria-label="Next safety habit" className="ml-4 flex h-9 w-9 justify-self-start items-center justify-center rounded-full border border-white/25 text-white"><svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
        </div>
      </div>

      {/* Desktop cards remain side by side */}
      <div className="w-full flex-col items-center mt-[36.6px] hidden md:flex md:mt-0">
        <div className="w-full flex flex-col gap-6 md:flex-row md:items-stretch md:absolute md:left-[62px] md:top-[293px] md:w-auto md:gap-[59px]">
          {cards.map((card) => (
            <HabitCardItem
              key={card.id}
              card={card}
              isActive={currentActive === card.id}
              isInView={isInView}
              exactDuration={durations[card.id] || 8.0}
              onDurationMeasured={(dur) => handleDurationMeasured(card.id, dur)}
              onMouseEnter={() => setHoveredCard(card.id)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => setActiveCard(card.id)}
            />
          ))}
        </div>

        {/* CTA Button: Get the app (Figma 638, 1028, 171 x 42; 13px higher with the tighter heading) */}
        <div className="flex justify-center items-center mt-[42px] z-30 md:mt-0 md:absolute md:left-[638px] md:top-[998px]">
          <Link
            href="/nazrapp"
            aria-label="Get the NAZR safety app"
            className="flex items-center justify-center gap-[8px] h-[42px] px-[20px] md:gap-[10px] md:h-[42px] md:w-[171px] md:px-0 md:[word-spacing:1px] bg-[#E6007E] hover:bg-[#cc0070] border border-[#E6007E] text-[#FFF1EB] rounded-[4px] transition-colors active:scale-95 cursor-pointer font-[family-name:var(--font-roboto)] text-[16px] font-normal leading-[1.5]"
          >
            <Image
              unoptimized
              src="/images/logosvg.svg"
              alt=""
              width={35}
              height={24}
              className="owl-hover shrink-0 w-[35px] h-[24px] brightness-0 invert object-contain"
            />
            <span>Get the app</span>
          </Link>
        </div>
      </div>

      <style jsx global>{`
        @keyframes habit-in { from { opacity: 0.5; transform: translateX(12px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes progressFillKeyframes {
          0% {
            width: 0%;
          }
          100% {
            width: 100%;
          }
        }
        .animate-progress-line {
          animation: progressFillKeyframes linear infinite;
        }
      `}</style>
    </section>
  );
}


type HabitCard = {
  id: number;
  title: string;
  before: string | string[];
  withNazr: string | string[];
  lottieSrc: string;
  /** Alt text for the phone animation (it is a canvas, so the wrapper carries it). */
  phoneAlt: string;
  lottieScale: string;
};

/** A string, or lines that break on desktop and flow together on mobile. */
function CardLines({ text }: { text: string | string[] }) {
  if (typeof text === "string") return <>{text}</>;
  return (
    <>
      {text.map((line) => (
        <span key={line} className="md:block">
          {line}{" "}
        </span>
      ))}
    </>
  );
}

function HabitCardItem({
  card,
  isActive,
  isInView,
  exactDuration,
  onDurationMeasured,
  onMouseEnter,
  onMouseLeave,
  onClick,
}: {
  card: HabitCard;
  isActive: boolean;
  isInView: boolean;
  exactDuration: number;
  onDurationMeasured: (dur: number) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClick: () => void;
}) {
  const isCardPlaying = isActive && isInView;
  const isNarrow = card.id === 3;

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      className={`relative w-full shrink-0 flex flex-col px-4 pt-4 pb-[19.3px] rounded-[18px] bg-[#262626] cursor-pointer md:rounded-[16px] md:p-0 md:h-[658px] ${
        isNarrow ? "md:w-[395px]" : "md:w-[405px]"
      }`}
    >
      {/* Phone box: 24, 24, 357 x 367 (347 wide on the narrow card), pink border with a soft glow */}
      <div
        className={`relative w-full h-[367px] shrink-0 rounded-[16px] border border-[#D41380] bg-[#2A2528] transition-shadow duration-300 md:absolute md:left-[24px] md:top-[24px] md:h-[367px] ${
          isNarrow ? "md:w-[347px]" : "md:w-[357px]"
        } ${isCardPlaying ? "shadow-[0_0_10px_rgba(248,0,144,0.55)]" : "shadow-[0_0_8px_rgba(248,0,144,0.35)]"}`}
      >
        {/* Lottie: the Figma phone sits in the box's inner 330px column */}
        <div
          role="img"
          aria-label={card.phoneAlt}
          className="absolute left-0 top-0 w-full h-[335px] flex items-center justify-center overflow-hidden md:w-[330px]"
        >
          {isInView && (
            <DynamicDotLottie
              src={card.lottieSrc}
              loop={true}
              isActive={isCardPlaying}
              onDurationMeasured={onDurationMeasured}
              fallbackAlt={card.phoneAlt}
              className={`w-full h-full object-contain ${card.lottieScale} transform-gpu z-10`}
            />
          )}
        </div>

        {/* Progress bar (Figma 77, 344 in the box, 186 x 5) */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[344px] w-[186px] h-[5px] rounded-full overflow-hidden bg-[rgba(248,0,144,0.5)] md:left-[76px] md:translate-x-0 md:top-[343px]">
          <div
            key={isCardPlaying ? `active-${card.id}-${exactDuration}` : `inactive-${card.id}`}
            className={`h-full bg-[#F80090] rounded-full ${isCardPlaying ? "animate-progress-line" : "w-0"}`}
            style={{
              animationDuration: `${exactDuration}s`,
            }}
          />
        </div>
      </div>

      {/* Text (Figma frame 24, 415; cap-trimmed Figma tops converted to line boxes) */}
      <div className={`flex flex-col text-left w-full pt-[23.6px] md:p-0 md:absolute md:left-[24px] md:top-[414.8px] ${isNarrow ? "md:w-[347px]" : "md:w-[357px]"}`}>
        <h3 className="font-[family-name:var(--font-anton)] font-normal text-white uppercase m-0 text-[28px] leading-[25.2px] md:text-[32px] md:leading-[28.8px] tracking-[-0.03em]">
          {card.title}
        </h3>

        {/* One rhythm for every card: 12px under the title, 16px before each label, 4px label to text.
            Both labels share a size; both texts use 1.35 line height. */}
        <div className="w-full h-px bg-[#555555] mt-3" />

        <span className="mt-4 font-[family-name:var(--font-inter)] text-[11px] leading-[14px] md:text-[12px] md:leading-[16px] font-semibold uppercase tracking-[0.02em] text-[#B4B4B9]">
          Before
        </span>
        <p className="m-0 mt-1 font-[family-name:var(--font-inter)] font-medium text-[14px] leading-[19px] tracking-[-0.02em] text-[#B4B4B9]">
          <CardLines text={card.before} />
        </p>

        <span className="mt-4 font-[family-name:var(--font-inter)] text-[11px] leading-[14px] md:text-[12px] md:leading-[16px] font-semibold uppercase tracking-[0.02em] text-[#F80090]">
          With NAZR
        </span>
        <p className="m-0 mt-1 font-[family-name:var(--font-inter)] font-medium text-[14px] leading-[19px] md:text-[16px] md:leading-[21.6px] tracking-[-0.02em] text-white">
          <CardLines text={card.withNazr} />
        </p>
      </div>
    </div>
  );
}
