"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Shows its children once every <img> inside them has finished (loaded or failed), so a group of photos
 * appears as one block instead of popping in one at a time as each file arrives.
 *
 * To keep that from leaving a blank gap, the fetch starts well before the group is on screen: when it
 * comes within `margin` of the viewport, any image still marked lazy is switched to eager. The children
 * keep their place in the layout the whole time (only opacity changes), so nothing shifts when they
 * appear, and a timeout from the moment loading starts releases the block if an image never settles.
 */
export function LoadTogether({
  children,
  className = "",
  margin = "150% 0px",
  timeout = 2000,
}: {
  children: ReactNode;
  /** Layout classes for the wrapper: it is a real element, so give it the box the children expect. */
  className?: string;
  /** How early to start loading, as an IntersectionObserver rootMargin. */
  margin?: string;
  /** Show the children anyway this long after loading starts, in ms. */
  timeout?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    let listening: HTMLImageElement[] = [];
    let done = () => {};

    // Load the whole group, then show it. Called as soon as the section is within `margin` of the view.
    const start = () => {
      const images = Array.from(el.querySelectorAll("img"));
      const pending = images.filter((img) => !img.complete);
      if (!pending.length) {
        setReady(true);
        return;
      }
      let left = pending.length;
      done = () => {
        left -= 1;
        if (left <= 0) setReady(true);
      };
      listening = pending;
      for (const img of pending) {
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", done, { once: true });
        // Browsers hold a lazy image until it is nearly on screen; this asks for it now instead.
        if (img.loading === "lazy") img.loading = "eager";
      }
      timer = setTimeout(() => setReady(true), timeout);
    };

    if (typeof IntersectionObserver === "undefined") {
      start();
      return () => {
        clearTimeout(timer);
        for (const img of listening) {
          img.removeEventListener("load", done);
          img.removeEventListener("error", done);
        }
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        start();
      },
      { rootMargin: margin },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
      for (const img of listening) {
        img.removeEventListener("load", done);
        img.removeEventListener("error", done);
      }
    };
  }, [margin, timeout]);

  return (
    <div
      ref={ref}
      aria-busy={ready ? undefined : true}
      className={`transition-opacity duration-500 ease-out motion-reduce:transition-none ${
        ready ? "opacity-100" : "opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
