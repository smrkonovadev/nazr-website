"use client";

import { useEffect, useRef, useState } from "react";
import Lottie from "lottie-react";
import { ANTON, INTER } from "@/components/home/shared";

// Figma WebReDesign "Section / How SOS Works" (node 167:1299): 1440 x 1030, pt 34, 72px gap between
// the heading and the content row (324 phone, 64 gap, 416 steps, 64 gap, 324 phone).
//
// The two phones play the app's SOS animations (previously used by HowSosWorksSection): "Your phone"
// shows the SOS-active screen, "Riya's phone" follows the guardian side of the active step. The steps
// advance on their own while the section is on screen, and each one can be picked by hand.
//
// Mobile follows "Section / How SOS Works" on "AppPage - Mobile" (426:13900): a light rounded card with
// the heading centred, then your phone, the steps (426:13917) and Riya's phone, all 16px apart. The
// Figma phones there are mock screens; the same animations as desktop play in their place.

const LOTTIES = {
  trigger: "/images/Trigger.json",
  alert: "/images/Gaurdian Alert.json",
  tracking: "/images/nazr_app_3.json",
  action: "/images/Take Action.json",
} as const;
type LottieKey = keyof typeof LOTTIES;

/** `text` is the desktop copy, `short` the mobile copy from the mobile Figma. */
const STEPS: { n: string; who: string; title: string; text: string; short: string; riya: LottieKey; ms: number }[] = [
  {
    n: "01",
    who: "You",
    title: "Trigger SOS",
    text: "Tap SOS, press volume 3 times or use the widget. 5 seconds to cancel.",
    short: "Tap SOS or press volume 3×. 5 seconds to cancel.",
    riya: "alert",
    ms: 4500,
  },
  {
    n: "02",
    who: "Your people",
    title: "Get alerted",
    text: "Up to five people get a WhatsApp alert with your live location, SMS as backup. No app needed.",
    short: "Up to 5 people get your live location on WhatsApp.",
    riya: "alert",
    ms: 5700,
  },
  {
    n: "03",
    who: "You",
    title: "Stay tracked",
    text: "Your location keeps updating and audio records in the background.",
    short: "Location updates and audio records in the background.",
    riya: "tracking",
    ms: 5000,
  },
  {
    n: "04",
    who: "Your people",
    title: "Act fast",
    text: "They follow you live, hear audio updates and get directions to the nearest help.",
    short: "They follow live and get directions to help.",
    riya: "action",
    ms: 8000,
  },
];

// The animations are 198 x 401 phones (the tracking one is 425 x 401 with the phone in the middle),
// so they are drawn at the phone's aspect ratio and the wider canvas is cropped to the phone.
const RENDERER = { preserveAspectRatio: "xMidYMid slice" };

function PhoneLottie({ data, label, alt, className = "" }: { data: unknown; label: string; alt: string; className?: string }) {
  return (
    <figure className={`m-0 flex min-w-0 flex-1 flex-col items-center gap-3 md:flex-none md:gap-5 md:w-[324px] md:shrink-0 ${className}`}>
      <figcaption className={`${ANTON} text-[20px] leading-[1.08] md:text-[28px] md:leading-[42px] text-[#111111]`}>{label}</figcaption>
      {/* Mobile: the two phones share a row, each at the animation's 198 x 401 ratio. */}
      <div role="img" aria-label={alt} className="w-full aspect-[198/401] md:aspect-auto md:w-[318px] md:h-[644px]">
        {data ? (
          <div aria-hidden="true" className="w-full h-full">
            <Lottie animationData={data} loop autoplay rendererSettings={RENDERER} className="w-full h-full drop-shadow-2xl" />
          </div>
        ) : (
          <div className="w-full h-full rounded-[44px] bg-[#E2E2E2] animate-pulse" />
        )}
      </div>
    </figure>
  );
}

export function AppHowSos() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [data, setData] = useState<Partial<Record<LottieKey, unknown>>>({});
  const [active, setActive] = useState(0);

  // Track visibility: load the animations once the section is near, and only auto-advance while visible.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "300px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const loadStarted = useRef(false);
  useEffect(() => {
    if (!inView || loadStarted.current) return;
    loadStarted.current = true;
    (Object.keys(LOTTIES) as LottieKey[]).forEach((key) => {
      fetch(LOTTIES[key])
        .then((res) => res.json())
        .then((json) => setData((prev) => ({ ...prev, [key]: json })))
        .catch((err) => console.error("Could not load SOS animation", key, err));
    });
  }, [inView]);

  useEffect(() => {
    if (!inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setActive((a) => (a + 1) % STEPS.length), STEPS[active].ms);
    return () => clearTimeout(timer);
  }, [active, inView]);

  const riyaKey = STEPS[active].riya;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="how-sos-heading"
      className="mx-4 mb-4 rounded-[20px] bg-[#F5F5F5] text-[#111111] flex flex-col items-center gap-4 px-5 py-6 md:mx-0 md:mb-0 md:w-full md:rounded-none md:gap-[72px] md:px-0 md:pt-[34px] md:pb-[34px] md:h-[1030px]"
    >
      <div className="flex flex-col items-center gap-4 text-center md:w-[982px]">
        {/* Desktop: the heading's 88px line-height adds 12px above the 64px caps. The eyebrow is a 16px line
            (line-height 100%), so md:-mb-1 keeps the same visible gap as before. */}
        <p
          className={`translate-y-0 md:translate-y-[9.3px] ${INTER} m-0 md:-mb-1 flex items-center gap-[10px] text-[12px] font-medium leading-[1.45] tracking-[1.44px] uppercase md:text-[16px] md:font-bold md:leading-none md:tracking-normal text-[#E6007E] md:block`}
        >
          <span aria-hidden="true" className="block w-6 h-[3px] bg-[#E6007E] md:hidden" />
          HOW SOS WORKS
        </p>
        <h2 id="how-sos-heading" className={`${ANTON} m-0 text-[40px] leading-[1.08] md:text-[64px] md:leading-[88px]`}>
          ONE TAP. TWO SIDES.
        </h2>
        <p
          className={`${INTER} m-0 text-[14px] leading-[1.45] text-[#111111]/80 md:text-[20px] md:leading-[28px] md:font-bold md:text-[#3A3A3A]`}
        >
          <span className="md:hidden whitespace-nowrap text-[12px] tracking-[-0.1px]">What you see, and what your people see, in seconds.</span>
          <span className="hidden md:inline">What happens on your phone, and what your people see on theirs, the moment you need help.</span>
        </p>
      </div>

      <div className="flex w-full flex-col items-center gap-6 md:flex-row md:w-[1192px] md:gap-16">
        {/* Mobile: both phones side by side on top, the steps below. Desktop: the wrapper dissolves
            (md:contents) and order puts the steps between the phones. */}
        <div className="flex w-full items-start gap-3 md:contents">
          <PhoneLottie
            label="YOUR PHONE"
            alt="NAZR app sending an SOS, with a 5-second countdown to cancel"
            data={data.trigger}
            className="md:order-1"
          />
          {/* Keyed by animation so each guardian view starts from its first frame. */}
          <PhoneLottie
            key={riyaKey}
            label="HER PHONE"
            alt="SOS alert on WhatsApp with live location, audio and directions to the nearest police station"
            data={data[riyaKey]}
            className="md:order-3"
          />
        </div>

        <ol className="list-none m-0 p-0 flex flex-col gap-5 w-full md:order-2 md:gap-10 md:w-[416px] md:shrink-0">
          {STEPS.map((step, i) => {
            const pink = i % 2 === 0;
            const isActive = i === active;
            return (
              <li key={step.n} className="relative">
                {i < STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[19px] top-5 w-[2px] h-[calc(100%+20px)] bg-[#111111]/20 md:left-[25px] md:top-[26px] md:h-[calc(100%+40px)] md:bg-[#BDBDBD]"
                  />
                )}
                {/* The whole row picks the step (clicks on the title button bubble up here); the title is an
                    h3 holding the button, so the steps read as headings and stay keyboard reachable. */}
                <div onClick={() => setActive(i)} className="group relative flex w-full cursor-default gap-[14px] text-left md:gap-6">
                  <span
                    className={`${INTER} flex shrink-0 items-center justify-center w-10 h-10 rounded-full text-[14px] font-semibold text-white transition-shadow md:w-[52px] md:h-[52px] md:text-[16px] md:font-bold ${
                      pink ? "bg-[#E6007E]" : "bg-[#111111]"
                    } ${isActive ? "shadow-[0_0_0_6px_rgba(230,0,126,0.18)]" : ""}`}
                  >
                    {step.n}
                  </span>
                  <div
                    className={`flex min-w-0 flex-1 flex-col gap-1 transition-opacity duration-300 md:flex-none md:gap-[6px] md:w-[340px] ${
                      isActive ? "opacity-100" : "opacity-50 group-hover:opacity-80"
                    }`}
                  >
                    <span
                      className={`${INTER} text-[16px] leading-[1.45] font-semibold tracking-[1.2px] uppercase md:leading-[20px] ${
                        pink ? "text-[#E6007E]" : "text-[#111111] md:text-[#252525]"
                      }`}
                    >
                      {step.who}
                    </span>{" "}
                    <h3 className={`${ANTON} m-0 text-[28px] leading-[1.08] md:text-[36px] md:leading-[38px] uppercase`}>
                      <button
                        type="button"
                        aria-current={isActive ? "step" : undefined}
                        className="block w-full cursor-default text-left uppercase"
                      >
                        {step.title}
                      </button>
                    </h3>
                    <span className={`${INTER} text-[14px] leading-[1.45] text-[#111111]/80 md:text-[16px] md:leading-[25px] md:text-[#3A3A3A]`}>
                      <span className="md:hidden">{step.short}</span>
                      <span className="hidden md:inline">{step.text}</span>
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
