"use client";

import { useEffect, useRef, useState } from "react";
import Lottie from "lottie-react";

// The Shield Mode phone on the app page plays the app's Shield Mode animations in turn (previously
// used by ShieldModeFeatures): turn on, check-in timer, missed check-in alert, arrived.
// Each animation is a 379 x 340 canvas with the phone in the middle; it is drawn 720px tall so the
// phone matches the Figma phone (340 x 720), centred on the 520px visual.

const CLIPS = [
  "/images/SM ARM-Turn On.json",
  "/images/SM Check In Timer.json",
  "/images/SM Check In Alert.json",
  "/images/SM Arrived SOS.json",
];

export function AppShieldLottie() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [clips, setClips] = useState<(unknown | null)[]>(() => CLIPS.map(() => null));
  const [index, setIndex] = useState(0);
  const [run, setRun] = useState(0);
  const loadStarted = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "300px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || loadStarted.current) return;
    loadStarted.current = true;
    CLIPS.forEach((src, i) => {
      fetch(src)
        .then((res) => res.json())
        .then((json) => setClips((prev) => prev.map((c, j) => (j === i ? json : c))))
        .catch((err) => console.error("Could not load Shield Mode animation", src, err));
    });
  }, [inView]);

  const data = clips[index];
  const reduceMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Move on to the next animation when this one finishes; if it has not loaded yet, replay this one.
  const next = () => {
    if (reduceMotion) return;
    const j = (index + 1) % CLIPS.length;
    if (clips[j]) setIndex(j);
    setRun((r) => r + 1);
  };

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute left-[-141.4px] top-[20px] w-[802.8px] h-[720px]">
      {data ? (
        <Lottie
          key={run}
          animationData={data}
          loop={false}
          autoplay
          onComplete={next}
          className="w-full h-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
        />
      ) : (
        <div className="absolute left-[225px] top-0 w-[352px] h-[720px] rounded-[52px] bg-[#1E1A1C] animate-pulse" />
      )}
    </div>
  );
}
