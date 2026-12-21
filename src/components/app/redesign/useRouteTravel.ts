import { useEffect, useRef } from "react";

/** Travel time between two points on a route (0 to 1), shared by the avatar and the stop card. */
export const travelMs = (from: number, to: number) => Math.round(Math.min(1400, 500 + Math.abs(to - from) * 1000));

/** Moves an avatar along an SVG path to the point `at` (0 to 1); positions are percentages of a w x h map. */
export function useRouteTravel(at: number, w: number, h: number) {
  const pathRef = useRef<SVGPathElement>(null);
  const avatarRef = useRef<HTMLSpanElement>(null);
  const progress = useRef(0);

  useEffect(() => {
    const path = pathRef.current;
    const avatar = avatarRef.current;
    if (!path || !avatar) return;
    let total = 0;
    try {
      total = path.getTotalLength();
    } catch {
      return;
    }
    if (!total) return;
    const place = (f: number) => {
      const p = path.getPointAtLength(f * total);
      avatar.style.left = `${(p.x / w) * 100}%`;
      avatar.style.top = `${(p.y / h) * 100}%`;
    };
    const from = progress.current;
    if (from === at || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      progress.current = at;
      place(at);
      return;
    }
    const duration = travelMs(from, at);
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      progress.current = from + (at - from) * eased;
      place(progress.current);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [at, w, h]);

  return { pathRef, avatarRef };
}
