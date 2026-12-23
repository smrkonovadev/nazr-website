"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Site-wide micro animations ("Section reveal" in globals.css), mounted once in the root layout. Each block of a page
// section fades up a little once it is well inside the screen (not before it can be seen), and blocks that arrive
// together follow one another. It runs once per block and
// then takes its attributes off again, so each block's own transforms and animations carry on as written. Blocks
// already on screen when the page loads are left alone, so nothing that is showing ever blinks out.

const STAGGER_MS = 130;
const DURATION_MS = 900;

export function SectionReveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const main = document.querySelector("main");
    if (!main) return;

    const items: HTMLElement[] = [];
    const timers: number[] = [];
    let io: IntersectionObserver | undefined;
    let ioFast: IntersectionObserver | undefined;

    const clear = (el: HTMLElement) => {
      delete el.dataset.reveal;
      el.style.removeProperty("--rv-delay");
    };

    const start = window.setTimeout(() => {
      const sections = [...main.querySelectorAll<HTMLElement>("section")].filter(
        (s) => !s.classList.contains("hero-intro") && !s.parentElement?.closest("section"),
      );
      for (const section of sections) {
        // A section that wraps everything in one box reveals that box's children instead.
        let box: Element = section;
        for (let depth = 0; depth < 3 && box.children.length === 1; depth++) box = box.children[0];
        const sr = section.getBoundingClientRect();
        for (const child of box.children) {
          const el = child as HTMLElement;
          if (!el.style || !el.getClientRects().length) continue;
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height) continue;
          if (r.top < window.innerHeight && r.bottom > 0) continue;
          // Backdrops (most of the section) only fade, so no gap shows above them while they rise.
          const backdrop = r.width * r.height > sr.width * sr.height * 0.6;
          el.dataset.reveal = backdrop ? "wait-fade" : "wait";
          items.push(el);
        }
      }

      io = new IntersectionObserver(
        (entries) => {
          const shown = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
          shown.forEach((entry, i) => {
            const el = entry.target as HTMLElement;
            io?.unobserve(el);
            const delay = Math.min(i, 6) * STAGGER_MS;
            el.style.setProperty("--rv-delay", `${delay}ms`);
            el.dataset.reveal = el.dataset.reveal === "wait-fade" ? "in-fade" : "in";
            timers.push(window.setTimeout(() => clear(el), delay + DURATION_MS + 100));
          });
        },
        // Only once a block is a fifth of the way up the screen, so the animation is seen rather than finished early.
        { rootMargin: "0px 0px -20% 0px" },
      );
      // A short row of buttons should be there the moment it is on screen: no fifth-of-the-way wait, no stagger.
      ioFast = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const el = entry.target as HTMLElement;
            ioFast?.unobserve(el);
            io?.unobserve(el);
            el.dataset.reveal = el.dataset.reveal === "wait-fade" ? "in-fade" : "in";
            el.style.setProperty("--rv-delay", "0ms");
            timers.push(window.setTimeout(() => clear(el), DURATION_MS + 100));
          }
        },
        { rootMargin: "0px 0px -4% 0px" },
      );
      for (const el of items) {
        const buttons = el.getBoundingClientRect().height < 160 && !!el.querySelector("a[href], button");
        (buttons ? ioFast : io).observe(el);
      }
      window.addEventListener("scroll", onScroll, { passive: true });
    }, 150);

    // A fast scroll can carry a block past the screen between two checks: show anything already scrolled past.
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        for (const el of items) {
          if (el.dataset.reveal?.startsWith("wait") && el.getBoundingClientRect().bottom < 0) {
            io?.unobserve(el);
            ioFast?.unobserve(el);
            clear(el);
          }
        }
      });
    };

    return () => {
      window.clearTimeout(start);
      for (const t of timers) window.clearTimeout(t);
      io?.disconnect();
      ioFast?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(frame);
      for (const el of items) clear(el);
    };
  }, [pathname]);

  return null;
}
