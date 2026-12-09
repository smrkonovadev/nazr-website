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

const LOTTIES = {
  trigger: "/images/Trigger.json",
  alert: "/images/Gaurdian Alert.json",
  tracking: "/images/nazr_app_3.json",
  action: "/images/Take Action.json",
} as const;
type LottieKey = keyof typeof LOTTIES;

const STEPS: { n: string; who: string; title: string; text: string; riya: LottieKey; ms: number }[] = [
  { n: "01", who: "You", title: "Trigger SOS", text: "Tap SOS, press volume 3 times or use the widget. 5 seconds to cancel.", riya: "alert", ms: 4500 },
  { n: "02", who: "Your people", title: "Get alerted", text: "Up to five people get a WhatsApp alert with your live location, SMS as backup. No app needed.", riya: "alert", ms: 5700 },
  { n: "03", who: "You", title: "Stay tracked", text: "Your location keeps updating and audio records in the background.", riya: "tracking", ms: 5000 },
  { n: "04", who: "Your people", title: "Act fast", text: "They follow you live, hear audio updates and get directions to the nearest help.", riya: "action", ms: 8000 },
];

// The animations are 198 x 401 phones (the tracking one is 425 x 401 with the phone in the middle),
// so they are drawn at the phone's aspect ratio and the wider canvas is cropped to the phone.
const RENDERER = { preserveAspectRatio: "xMidYMid slice" };

function PhoneLottie({ data, label }: { data: unknown; label: string }) {
  return (
    <figure className="m-0 flex flex-col items-center gap-5 md:w-[324px] md:shrink-0">
      <figcaption className={`${ANTON} text-[24px] leading-[36px] md:text-[28px] md:leading-[42px] text-[#111111]`}>{label}</figcaption>
      <div className="w-[276px] h-[560px] md:w-[318px] md:h-[644px]">
        {data ? (
          <Lottie animationData={data} loop autoplay rendererSettings={RENDERER} className="w-full h-full drop-shadow-2xl" />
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
      className="w-full bg-[#F5F5F5] text-[#111111] flex flex-col items-center gap-10 px-4 pt-12 pb-16 md:gap-[72px] md:px-0 md:pt-[34px] md:pb-[34px] md:h-[1030px]"
    >
      <div className="flex flex-col items-center gap-3 text-center md:gap-4 md:w-[982px]">
        <p className={`${ANTON} m-0 text-[20px] leading-[30px] md:text-[24px] md:leading-[36px] tracking-[0.96px] text-[#E6007E]`}>HOW SOS WORKS</p>
        <h2 id="how-sos-heading" className={`${ANTON} m-0 text-[44px] leading-[52px] md:text-[64px] md:leading-[88px]`}>
          ONE TAP. TWO SIDES.
        </h2>
        <p className={`${INTER} m-0 text-[17px] leading-[25px] font-bold text-[#3A3A3A] md:text-[20px] md:leading-[28px]`}>
          What happens on your phone, and what your people see on theirs, the moment you need help.
        </p>
      </div>

      <div className="flex w-full flex-col items-center gap-12 md:flex-row md:w-[1192px] md:gap-16">
        <PhoneLottie label="YOUR PHONE" data={data.trigger} />

        <ol className="list-none m-0 p-0 flex flex-col gap-10 w-full md:w-[416px] md:shrink-0">
          {STEPS.map((step, i) => {
            const pink = i % 2 === 0;
            const isActive = i === active;
            return (
              <li key={step.n} className="relative">
                {i < STEPS.length - 1 && (
                  <span aria-hidden="true" className="absolute left-[25px] top-[26px] w-[2px] h-[calc(100%+40px)] bg-[#BDBDBD]" />
                )}
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={isActive ? "step" : undefined}
                  className="group relative flex w-full gap-6 text-left"
                >
                  <span
                    className={`${INTER} flex shrink-0 items-center justify-center w-[52px] h-[52px] rounded-full text-[16px] font-bold text-white transition-shadow ${
                      pink ? "bg-[#E6007E]" : "bg-[#111111]"
                    } ${isActive ? "shadow-[0_0_0_6px_rgba(230,0,126,0.18)]" : ""}`}
                  >
                    {step.n}
                  </span>
                  <span className={`flex flex-col gap-[6px] transition-opacity duration-300 md:w-[340px] ${isActive ? "opacity-100" : "opacity-50 group-hover:opacity-80"}`}>
                    <span
                      className={`${INTER} text-[12px] leading-[15px] font-semibold tracking-[1.2px] uppercase ${pink ? "text-[#E6007E]" : "text-[#252525]"}`}
                    >
                      {step.who}
                    </span>
                    <span className={`${ANTON} text-[32px] leading-[36px] md:text-[36px] md:leading-[38px] uppercase`}>{step.title}</span>
                    <span className={`${INTER} text-[16px] leading-[25px] text-[#3A3A3A]`}>{step.text}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Keyed by animation so each guardian view starts from its first frame. */}
        <PhoneLottie key={riyaKey} label="RIYA'S PHONE" data={data[riyaKey]} />
      </div>
    </section>
  );
}
