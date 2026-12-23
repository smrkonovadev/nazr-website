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
  // Some outlines are drawn with an inset box-shadow instead of a border.
  const ring = /inset/.test(cs.boxShadow);
  return filled || outlined || ring;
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

/** Every text node inside the element sits on one line (two-line badges and tabs are not buttons here). */
function oneLine(el: HTMLElement) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let min = Infinity;
  let max = -Infinity;
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (!n.textContent?.trim() || n.parentElement?.closest(".sr-only")) continue;
    range.selectNodeContents(n);
    for (const r of range.getClientRects()) {
      if (r.width < 1 || r.height < 1) continue;
      const mid = r.top + r.height / 2;
      min = Math.min(min, mid);
      max = Math.max(max, mid);
    }
  }
  return max - min < 8;
}

/** Site-wide buttons ("Buttons" in globals.css): every real button gets data-btn, so its label is Inter 16px medium
 *  and it grows a little on hover. A button is a filled or outlined link or button, 28 to 80px tall, with a one-line
 *  label of up to 40 characters that has words in it (a lone step number is not a label). The site menu, accordion
 *  toggles, cards and two-line badges or tabs are left alone. */
function tagButtons() {
  for (const el of document.querySelectorAll<HTMLElement>("a, button")) {
    // The visible label: hidden and screen-reader-only text does not count towards its length.
    let label = "";
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const parent = n.parentElement;
      if (parent && !parent.closest(".sr-only") && parent.getClientRects().length) label += n.textContent ?? "";
    }
    label = label.trim();
    // Opt-out: anything inside [data-no-btn] keeps its own type. data-no-btn="mobile" opts out below 768px only,
    // so a row of tabs whose hover background makes it look button-like does not swap type under the finger.
    const optOut = el.closest("[data-no-btn]");
    const optedOut = !!optOut && (optOut.getAttribute("data-no-btn") !== "mobile" || window.innerWidth < 768);
    const ok =
      !optedOut &&
      !el.closest('header, nav[aria-label="Primary"]') &&
      !el.hasAttribute("aria-expanded") &&
      el.offsetHeight >= 28 &&
      el.offsetHeight <= 80 &&
      el.offsetWidth <= 800 &&
      /[a-z]/i.test(label) &&
      label.length <= 40 &&
      isButtonLike(getComputedStyle(el)) &&
      oneLine(el);
    el.toggleAttribute("data-btn", ok);
  }
  // A label that will not fit its button at 16px (a narrow tab, say) keeps its own size rather than spill out, and
  // so do its sibling buttons, so a row of tabs stays one size.
  const spill = [...document.querySelectorAll<HTMLElement>("[data-btn]")].filter((el) => el.scrollWidth > el.clientWidth + 1);
  for (const el of spill) {
    const row = el.parentElement?.children ?? [el];
    for (const sib of row) sib.removeAttribute("data-btn");
  }
}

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
        tagButtons();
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

  // While the page scrolls, <html data-scrolling> lets the button owls wobble (.owl-hover in globals.css).
  useEffect(() => {
    const root = document.documentElement;
    let idle: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      if (!root.hasAttribute("data-scrolling")) root.setAttribute("data-scrolling", "");
      clearTimeout(idle);
      idle = setTimeout(() => root.removeAttribute("data-scrolling"), 180);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(idle);
      root.removeAttribute("data-scrolling");
    };
  }, []);
  return null;
}
