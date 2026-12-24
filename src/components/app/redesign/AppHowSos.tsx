"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Lottie, { type LottieRefCurrentProps } from "lottie-react";
import { ANTON, INTER, NazrLabel } from "@/components/home/shared";
import { GET_APP_HREF } from "./links";

// Figma WebReDesign "Section / How SOS Works" (node 986:43185): 1440 x 936, pt 34, 20px gap between
// the heading and the content row (324 phone, 64 gap, 416 steps, 64 gap, 324 phone).
//
// The two phones play the app's SOS animations (previously used by HowSosWorksSection): "Your phone"
// shows the SOS-active screen, "Riya's phone" follows the guardian side of the active step. The steps
// advance on their own while the section is on screen, and each one can be picked by hand. Nothing plays
// before the section is actually on screen: the animations load early but wait on their first frame.
//
// Mobile follows "Section / How SOS Works" on "AppPage - Mobile" (986:43636): a light rounded card with
// the heading centred, then your phone, the steps and the app button, all 16px apart (her phone is hidden). The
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

function PhoneLottie({
  data,
  label,
  alt,
  playing,
  className = "",
}: {
  data: unknown;
  label: ReactNode;
  alt: string;
  playing: boolean;
  className?: string;
}) {
  const lottie = useRef<LottieRefCurrentProps | null>(null);
  // Held on its first frame until the section is on screen; paused again while it is scrolled away.
  useEffect(() => {
    if (playing) lottie.current?.play();
    else lottie.current?.pause();
  }, [playing, data]);
  return (
    <figure className={`m-0 flex min-w-0 flex-1 flex-col items-center gap-4 md:flex-none md:gap-5 md:w-[324px] md:shrink-0 ${className}`}>
      <figcaption className={`${ANTON} text-[28px] leading-[1.08] md:leading-[42px] text-[#111111]`}>{label}</figcaption>
      {/* Mobile: 233 x 464 (Figma 986:43643). */}
      <div role="img" aria-label={alt} className="w-full h-[464px] md:w-[318px] md:h-[644px]">
        {data ? (
          <div aria-hidden="true" className="w-full h-full">
            <Lottie lottieRef={lottie} animationData={data} loop autoplay={false} rendererSettings={RENDERER} className="w-full h-full drop-shadow-2xl" />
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
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  const [data, setData] = useState<Partial<Record<LottieKey, unknown>>>({});
  const [active, setActive] = useState(0);

  // Load the animations once the section is near (300px away), but only play them and auto-advance the
  // steps while a good part of it (30%) is actually on screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const nearObserver = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: "300px" });
    const viewObserver = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    nearObserver.observe(el);
    viewObserver.observe(el);
    return () => {
      nearObserver.disconnect();
      viewObserver.disconnect();
    };
  }, []);

  const loadStarted = useRef(false);
  useEffect(() => {
    if (!near || loadStarted.current) return;
    loadStarted.current = true;
    (Object.keys(LOTTIES) as LottieKey[]).forEach((key) => {
      fetch(LOTTIES[key])
        .then((res) => res.json())
        .then((json) => setData((prev) => ({ ...prev, [key]: json })))
        .catch((err) => console.error("Could not load SOS animation", key, err));
    });
  }, [near]);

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
      className="mx-4 mb-4 rounded-[20px] bg-[#F5F5F5] text-[#111111] flex flex-col items-center gap-4 px-5 py-6 md:mx-0 md:mb-0 md:w-full md:rounded-none md:gap-5 md:px-0 md:pt-[34px] md:pb-0 md:h-[936px]"
    >
      {/* Desktop heading block (Figma "Frame 1171277699": 982 x 144, column, centred, 8px gap): the eyebrow
          (20px line, 24 x 2 bar, 10px gap) and the 64/88 heading share a 483px column, then the 18/28 intro. */}
      <div className="flex flex-col items-center gap-4 text-center md:gap-[8px] md:w-[982px]">
        <div className="flex flex-col items-center gap-4 md:gap-0 md:w-[483px]">
          <p
            className={`${INTER} m-0 flex items-center gap-[10px] text-[14px] font-medium leading-[1.45] tracking-[1.44px] uppercase md:leading-[20px] text-[#E6007E]`}
          >
            <span aria-hidden="true" className="block w-6 h-[3px] bg-[#E6007E] md:h-[2px]" />
            HOW SOS WORKS
          </p>
          <h2 id="how-sos-heading" className={`${ANTON} m-0 text-[40px] leading-[1.08] md:self-stretch md:text-[64px] md:leading-[88px] md:text-[#111111]`}>
            ONE TAP. TWO SIDES.
          </h2>
        </div>
        <p
          className={`${INTER} m-0 text-[16px] leading-[22px] text-[#111111]/80 md:self-stretch md:text-center md:text-[18px] md:leading-[28px] md:text-[#3A3A3A]`}
        >
          <span className="md:hidden">What you see, and what your people see, in seconds.</span>
          <span className="hidden md:inline">What happens on your phone, and what your people see on theirs, the moment you need help.</span>
        </p>
      </div>

      <div className="flex w-full flex-col items-center gap-4 md:flex-row md:w-[1192px] md:gap-16">
        {/* Mobile: your phone only, the steps below. Desktop: the wrapper dissolves (md:contents) and order
            puts the steps between the phones. */}
        <div className="flex w-[233px] justify-center md:contents">
          <PhoneLottie
            // Phones show this one phone only, so it is captioned as the whole journey.
            label={
              <>
                <span className="md:hidden">THE SOS JOURNEY</span>
                <span className="hidden md:inline">YOUR PHONE</span>
              </>
            }
            alt="NAZR app sending an SOS, with a 5-second countdown to cancel"
            data={data.trigger}
            playing={inView}
            className="md:order-1"
          />
          {/* Keyed by animation so each guardian view starts from its first frame. */}
          <PhoneLottie
            key={riyaKey}
            label="HER PHONE"
            alt="SOS alert on WhatsApp with live location, audio and directions to the nearest police station"
            data={data[riyaKey]}
            playing={inView}
            className="max-md:hidden md:order-3"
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
                      className={`${INTER} text-[14px] leading-[1.45] font-semibold tracking-[1.2px] uppercase md:leading-[15px] ${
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
                    <span className={`${INTER} text-[16px] leading-[22px] text-[#111111]/80 md:text-[#3A3A3A]`}>
                      <span className="md:hidden">{step.short}</span>
                      <span className="hidden md:inline">{step.text}</span>
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        <a
          href={GET_APP_HREF}
          className={`${INTER} flex items-center justify-center gap-[10px] md:hidden w-full rounded-[4px] bg-[#E6007E] px-7 py-[14px] text-center text-[18px] leading-[1.45] font-semibold text-white transition-colors hover:bg-[#cc0070]`}
        >
          <NazrLabel text="Get the Nazr App" />
        </a>
      </div>
    </section>
  );
}
