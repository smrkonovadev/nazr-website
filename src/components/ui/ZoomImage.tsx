import NextImage from "next/image";
import type { ComponentProps } from "react";

// The site is drawn on a fixed canvas that DesktopScaler zooms to the window: a 1440px canvas at
// window width / 1440 on desktop, and a 390px canvas at up to 1.1x on phones. Browsers choose an image
// from `sizes` in window pixels and ignore that zoom, so on a 1920px screen every image was fetched
// about 1.33x too small and looked blurry. This wrapper turns `sizes` (written in canvas pixels) into
// window units before handing it to next/image; use it in place of next/image everywhere.

const DESKTOP_CANVAS = 1440;
const MOBILE_ZOOM_MAX = 1.1;
const LENGTH = /^(\d+(?:\.\d+)?)(px|vw)$/;

/** The length `sizes` resolves to at a given window width, or null when it holds something unexpected. */
function pick(sizes: string, width: number): string | null {
  for (const raw of sizes.split(",")) {
    const entry = raw.trim();
    if (!entry.startsWith("(")) return LENGTH.test(entry) ? entry : null;
    const m = entry.match(/^\((max|min)-width:\s*(\d+(?:\.\d+)?)px\)\s+(\S+)$/);
    if (!m || !LENGTH.test(m[3])) return null;
    const limit = Number(m[2]);
    if (m[1] === "max" ? width <= limit : width >= limit) return m[3];
  }
  return null;
}

const round = (n: number) => Math.round(n * 1000) / 1000;

/** Canvas-pixel `sizes` to window units: phones get the 1.1x zoom headroom, desktop px become vw of the 1440 canvas. */
export function zoomSizes(sizes: string): string {
  const mobile = pick(sizes, 390)?.match(LENGTH);
  const desktop = pick(sizes, DESKTOP_CANVAS)?.match(LENGTH);
  if (!mobile || !desktop) return sizes;
  const m = mobile[2] === "px" ? `${round(Number(mobile[1]) * MOBILE_ZOOM_MAX)}px` : mobile[0];
  const d = desktop[2] === "px" ? `${round((Number(desktop[1]) * 100) / DESKTOP_CANVAS)}vw` : desktop[0];
  return `(max-width: 767px) ${m}, ${d}`;
}

export default function Image({ sizes, quality, ...props }: ComponentProps<typeof NextImage>) {
  // A fixed-width image without `sizes` would get 1x/2x candidates, which ignore the zoom too.
  const base = sizes ?? (!props.fill && typeof props.width === "number" ? `${props.width}px` : undefined);
  return <NextImage {...props} sizes={base ? zoomSizes(base) : undefined} quality={quality ?? 85} />;
}

export { getImageProps } from "next/image";
