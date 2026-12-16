"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

// The footer's cinematic photo as a scroll-driven frame sequence (from "Footer video.mp4", 53 frames at 30 fps).
// The women look to the side until the photo has scrolled most of the way into view, then turn to face the camera
// as you keep scrolling (finishing by the end of the page at the latest). Scrolling back up turns them away again.
// Two frame sets: "wide" is the full 16:9 frame, "narrow" a centred 4:5 crop for phones.

const FRAME_COUNT = 53;
/** The turn starts once the photo's top has scrolled up to this fraction of the screen height. */
const START_AT = 0.9;
/** ...and plays over this many screen heights of scrolling, finishing right as Carry With Confidence reaches the top. */
const TURN = 0.5;
const SETS = {
  wide: "/images/footer/sequence/wide",
  narrow: "/images/footer/sequence/narrow",
} as const;
type SetName = keyof typeof SETS;

const frameSrc = (set: SetName, i: number) => `${SETS[set]}/${String(i + 1).padStart(3, "0")}.webp`;

export function FooterSequence({ alt }: { alt: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let set: SetName | null = null;
    let frames: (HTMLImageElement | null)[] = [];
    let shown = -1; // frame index on the canvas
    let current = 0; // eased progress, 0 to 1
    let raf = 0;

    // Frame 0 until the photo has come well up the screen (its top START_AT of the way down, so most of it is in
    // view); then the women turn over the next TURN screen-heights of scrolling, or by the end of the page if that
    // comes first.
    const target = () => {
      if (reduceMotion.matches) return 1;
      const r = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      const scrollLeft = Math.max(0, document.documentElement.scrollHeight - vh - window.scrollY);
      const start = Math.min(vh * START_AT, r.top + window.scrollY);
      const end = Math.max(start - vh * TURN, r.top - scrollLeft);
      if (start <= end) return 1;
      return Math.min(1, Math.max(0, (start - r.top) / (start - end)));
    };

    const nearestLoaded = (i: number) => {
      for (let d = 0; d < FRAME_COUNT; d++) {
        if (frames[i - d]) return i - d;
        if (frames[i + d]) return i + d;
      }
      return -1;
    };

    const paint = (i: number) => {
      const img = frames[i];
      if (!img) return;
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(r.width * dpr));
      const h = Math.max(1, Math.round(r.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      // object-fit: cover, centred
      const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * s;
      const dh = img.naturalHeight * s;
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
      shown = i;
      canvas.style.opacity = "1";
    };

    const tick = () => {
      raf = 0;
      const goal = target();
      // Ease toward the scroll position so mouse-wheel steps still turn smoothly.
      current += (goal - current) * 0.18;
      if (Math.abs(goal - current) < 0.002) current = goal;
      const i = nearestLoaded(Math.round(current * (FRAME_COUNT - 1)));
      if (i >= 0 && i !== shown) paint(i);
      if (current !== goal) raf = requestAnimationFrame(tick);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const load = () => {
      const r = wrap.getBoundingClientRect();
      const next: SetName = r.width / Math.max(1, r.height) > 0.85 ? "wide" : "narrow";
      if (next === set) return;
      set = next;
      frames = new Array(FRAME_COUNT).fill(null);
      shown = -1;
      for (let i = 0; i < FRAME_COUNT; i++) {
        const img = new window.Image();
        img.decoding = "async";
        img.src = frameSrc(next, i);
        img
          .decode()
          .then(() => {
            if (set !== next) return;
            frames[i] = img;
            schedule();
          })
          .catch(() => {});
      }
    };

    // Preload all frames well before the user reaches the Carry With Confidence / Footer section.
    let started = false;
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        near.disconnect();
        started = true;
        current = target();
        load();
      },
      { rootMargin: "350% 0px" },
    );
    near.observe(wrap);

    const onResize = () => {
      if (!started) return;
      shown = -1; // repaint at the new canvas size
      load();
      schedule();
    };
    const resize = new ResizeObserver(onResize);
    resize.observe(wrap);
    // Content above the footer can change height without a scroll (client navigation, images loading).
    const pageResize = new ResizeObserver(() => started && schedule());
    pageResize.observe(document.body);

    const onScroll = () => started && schedule();
    window.addEventListener("scroll", onScroll, { passive: true });
    reduceMotion.addEventListener("change", onScroll);

    return () => {
      near.disconnect();
      resize.disconnect();
      pageResize.disconnect();
      window.removeEventListener("scroll", onScroll);
      reduceMotion.removeEventListener("change", onScroll);
      cancelAnimationFrame(raf);
      frames = [];
    };
  }, []);

  return (
    <div ref={wrapRef} className="absolute inset-0">
      {/* First frame, shown until the sequence has loaded (and without JavaScript). */}
      <Image
        src={frameSrc("wide", 0)}
        alt={alt}
        fill
        sizes="(max-width: 767px) 400px, 1440px"
        className="object-cover object-center"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-300"
      />
    </div>
  );
}
