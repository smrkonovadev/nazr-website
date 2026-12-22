"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Site-wide button arrows (see "CTA arrows" in globals.css). In any button (an <a> or <button>) that ends in an
// arrow, the arrow gets data-ba, so it only pops in on hover, and the label stays centred, at rest and on hover:
// the button gets data-bp and --bp, a left padding of its right padding plus the arrow's room, so the arrow
// appears with the button's own padding after it. An icon before the label (data-ba="start") instead gets --ba,
// which the CSS gives back with a negative margin on the left.

const ARROW_TEXT = /^[→↗➜]$/;

function isButtonLike(cs: CSSStyleDeclaration) {
  const filled = cs.backgroundColor !== "rgba(0, 0, 0, 0)" && cs.backgroundColor !== "transparent";
  const outlined = parseFloat(cs.borderTopWidth) > 0 && cs.borderTopColor !== "rgba(0, 0, 0, 0)";
  return filled || outlined;
}

/** The last child that is actually shown (responsive arrows come in md:hidden / hidden md:block pairs). */
function lastShown(el: Element) {
  for (let c = el.lastElementChild; c; c = c.previousElementSibling) {
    if (getComputedStyle(c).display !== "none") return c as HTMLElement | SVGElement;
  }
  return null;
}

/** The first child that is shown, for an icon placed before the label. */
function firstShown(el: Element) {
  for (let c = el.firstElementChild; c; c = c.nextElementSibling) {
    if (getComputedStyle(c).display !== "none") return c as HTMLElement | SVGElement;
  }
  return null;
}

const isArrow = (el: Element, text: string) =>
  el.classList.contains("btn-arrow") || el.matches("svg, img") || (!text && !!el.querySelector("svg, img")) || ARROW_TEXT.test(text);

function tagArrows() {
  // Start from the page as written, so a resize re-measures the real padding.
  for (const el of document.querySelectorAll<HTMLElement>("[data-bp]")) el.removeAttribute("data-bp");
  for (const el of document.querySelectorAll<HTMLElement | SVGElement>("[data-ba]")) el.style.setProperty("--ba", "0px");
  for (const button of document.querySelectorAll<HTMLElement>("a, button")) {
    const cs = getComputedStyle(button);
    if (!cs.display.includes("flex") || cs.flexDirection.startsWith("column")) continue;
    if (parseFloat(cs.fontSize) < 14) continue;
    const label = button.textContent?.trim() ?? "";
    let arrow = lastShown(button);
    let start = false;
    // Nothing but whitespace may follow the arrow.
    if (arrow && button.lastChild && button.lastChild !== arrow && button.lastChild.textContent?.trim()) {
      // ...unless it is a .btn-arrow icon placed before the label.
      const first = firstShown(button);
      arrow = first?.classList.contains("btn-arrow") && button.firstChild === first ? first : null;
      start = !!arrow;
    }
    if (!arrow) continue;
    const arrowText = arrow.textContent?.trim() ?? "";
    if (!isArrow(arrow, arrowText)) continue;
    if (!label.replace(arrowText, "").trim()) continue;
    const acs = getComputedStyle(arrow);
    if (acs.position === "absolute" || acs.position === "fixed") continue;
    const width = parseFloat(acs.width) || 0;
    if (!width || width > (start ? 36 : 28)) continue;
    const pl = parseFloat(cs.paddingLeft) || 0;
    const pr = parseFloat(cs.paddingRight) || 0;
    const gap = parseFloat(cs.columnGap) || 0;
    if (start && cs.justifyContent === "center") {
      arrow.setAttribute("data-ba", "start");
      // The icon gives its room back on the left, so the label stays centred when it pops in.
      arrow.style.setProperty("--ba", `${width + gap + (parseFloat(acs.marginInlineEnd) || 0) + (pl - pr)}px`);
      continue;
    }
    // Otherwise a centred button, or a short filled or outlined pill (not a card link that happens to end in an arrow).
    if (start || cs.justifyContent === "space-between") continue;
    if (cs.justifyContent !== "center" && (!isButtonLike(cs) || label.length > 30 || button.offsetHeight > 72)) continue;
    const room = width + gap + (parseFloat(acs.marginInlineStart) || 0);
    arrow.setAttribute("data-ba", "");
    // Pad the left by the arrow's room, so the label is centred and the arrow pops in with the button's own
    // right padding after it (as in the Figma), instead of squeezing against the edge.
    const range = document.createRange();
    range.setStartBefore(button.firstChild!);
    range.setEndBefore(arrow);
    const zoom = button.offsetWidth ? button.getBoundingClientRect().width / button.offsetWidth : 1;
    const labelWidth = range.getBoundingClientRect().width / (zoom || 1);
    // A button as wide as its content simply grows; a fixed-width one must still fit the label and arrow.
    const free = button.clientWidth - pl - pr - labelWidth - room;
    if (free < 1 || button.clientWidth - (pr + room) - pr >= labelWidth + room - 0.5) {
      arrow.style.setProperty("--ba", "0px");
      button.setAttribute("data-bp", "");
      button.style.setProperty("--bp", `${pr + room}px`);
    } else {
      // A fixed width too narrow for that: give the room back past the end instead.
      arrow.style.setProperty("--ba", `${room - (pl - pr)}px`);
    }
  }
}

export function ButtonArrows() {
  const pathname = usePathname();
  useEffect(() => {
    let frame = 0;
    let last = 0;
    const run = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        last = performance.now();
        tagArrows();
      });
    };
    run();
    // New buttons appear as sections mount or swap (tabs, carousels); re-check at most twice a second.
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new MutationObserver(() => {
      if (timer) return;
      timer = setTimeout(() => {
        timer = undefined;
        if (performance.now() - last > 400) run();
      }, 500);
    });
    observer.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", run);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener("resize", run);
    };
  }, [pathname]);
  return null;
}
