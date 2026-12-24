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

/** The extra sideways nudge an icon gets on hover from its own classes (hover:/group-hover:translate-x-*), in px. */
function hoverNudge(el: Element): number {
  const cls = el.getAttribute("class") || "";
  const wide = window.matchMedia("(min-width: 768px)").matches;
  let px = 0;
  for (const m of cls.matchAll(/(?:^|\s)(md:)?(?:group-hover|hover):(-?)translate-x-(?:\[(-?[\d.]+)px\]|([\d.]+))(?=\s|$)/g)) {
    if (m[1] && !wide) continue;
    const v = m[3] !== undefined ? parseFloat(m[3]) : parseFloat(m[4]) * 4;
    px = m[2] ? -v : v;
  }
  return px;
}

/** On hover, shift the padding so the label and the icon that pops in sit centred together. Measures where the
 *  label is and where the icon will be, then moves padding from one side to the other (the width stays the same,
 *  unless one side has no padding left to give). */
function centreOnHover(button: HTMLElement, arrow: HTMLElement | SVGElement, start: boolean) {
  const bcs = getComputedStyle(button);
  if (!button.hasAttribute("data-bp") && bcs.justifyContent !== "center") return;
  const br = button.getBoundingClientRect();
  const W = button.offsetWidth;
  const z = W ? br.width / W : 1;
  const range = document.createRange();
  if (start) {
    range.setStartAfter(arrow);
    range.setEndAfter(button.lastChild!);
  } else {
    range.setStartBefore(button.firstChild!);
    range.setEndBefore(arrow);
  }
  const rects = [...range.getClientRects()].filter((r) => r.width > 0);
  if (!rects.length || !z) return;
  const L = (Math.min(...rects.map((r) => r.left)) - br.left) / z;
  const R = (Math.max(...rects.map((r) => r.right)) - br.left) / z;
  const acs = getComputedStyle(arrow);
  const w = parseFloat(acs.width) || 0;
  const gap = parseFloat(bcs.columnGap) || 0;
  const tx = hoverNudge(arrow);
  const left = start ? L - gap - (parseFloat(acs.marginInlineEnd) || 0) - w + tx : L;
  const right = start ? R : R + gap + (parseFloat(acs.marginInlineStart) || 0) + w + tx;
  const shift = (left + right) / 2 - W / 2; // > 0: the pair sits right of centre, so move it left
  if (Math.abs(shift) < 0.25) return;
  const pl = parseFloat(bcs.paddingLeft) || 0;
  const pr = parseFloat(bcs.paddingRight) || 0;
  // Moving the content by `shift` takes 2 x shift of padding change in total, split across both sides.
  const give = Math.min(Math.abs(shift), shift > 0 ? pl : pr);
  const take = 2 * Math.abs(shift) - give;
  const plh = shift > 0 ? pl - give : pl + take;
  const prh = shift > 0 ? pr + take : pr - give;
  button.setAttribute("data-bs", "");
  button.style.setProperty("--plh", `${plh}px`);
  button.style.setProperty("--prh", `${prh}px`);
}

function tagArrows() {
  // Measure with transitions off, so padding mid-animation (hover, or our own resets) never reads as real.
  const root = document.documentElement;
  root.setAttribute("data-bm", "");
  try {
    measureArrows();
    centreNazrLabels(window.matchMedia("(min-width: 768px)").matches);
  } finally {
    root.removeAttribute("data-bm");
  }
}

/** Whether the element is (inside) a button under the pointer or keyboard focus. */
const busy = (el: Element) => !!el.closest("a, button")?.matches(":hover, :focus-visible");

/** A NAZR button whose owl waits hidden (NazrLabel pop, desktop): even out its padding so the words sit dead
 *  centre at rest, and so (as they slide apart evenly) with the owl on hover. The width stays the same. */
function centreNazrLabels(wide: boolean) {
  for (const el of document.querySelectorAll<HTMLElement>("[data-np]")) if (!busy(el)) el.removeAttribute("data-np");
  if (!wide) return;
  for (const pop of document.querySelectorAll<HTMLElement>(".nl-pop")) {
    const button = pop.closest<HTMLElement>("a, button");
    const W = button?.offsetWidth;
    if (!button || !W || busy(button)) continue;
    const br = button.getBoundingClientRect();
    const z = br.width / W;
    const parts = [...pop.querySelectorAll(".nl-before, .nl-after")].map((e) => e.getBoundingClientRect());
    if (!parts.length || !z) continue;
    const L = (Math.min(...parts.map((r) => r.left)) - br.left) / z;
    const R = (Math.max(...parts.map((r) => r.right)) - br.left) / z;
    const shift = (L + R) / 2 - W / 2; // > 0: the words sit right of centre
    if (Math.abs(shift) < 0.25) continue;
    const cs = getComputedStyle(button);
    const pl = (parseFloat(cs.paddingLeft) || 0) - shift;
    const pr = (parseFloat(cs.paddingRight) || 0) + shift;
    if (pl < 0 || pr < 0) continue;
    button.setAttribute("data-np", "");
    button.style.setProperty("--npl", `${pl}px`);
    button.style.setProperty("--npr", `${pr}px`);
  }
}

function measureArrows() {
  // Start from the page as written, so a resize re-measures the real padding.
  // (A button under the pointer is left exactly as it is, so its hover animation never jumps.)
  for (const el of document.querySelectorAll<HTMLElement>("[data-bp]")) if (!busy(el)) el.removeAttribute("data-bp");
  for (const el of document.querySelectorAll<HTMLElement | SVGElement>("[data-ba]")) if (!busy(el)) el.style.setProperty("--ba", "0px");
  for (const el of document.querySelectorAll<HTMLElement>("[data-bs]")) if (!busy(el)) el.removeAttribute("data-bs");
  // A desktop-only owl icon shows again if the window narrows to the phone layout (on desktop it stays tagged,
  // so a re-measure never flashes it).
  const wide = window.matchMedia("(min-width: 768px)").matches;
  if (!wide) for (const el of document.querySelectorAll<HTMLElement>(".owl-lead[data-ba]")) el.removeAttribute("data-ba");
  for (const button of document.querySelectorAll<HTMLElement>("a, button")) {
    // The site menu is left alone here too: its More toggle keeps its chevron and its padding, so the menu row never moves.
    if (busy(button) || button.closest('header, nav[aria-label="Primary"]')) continue;
    const cs = getComputedStyle(button);
    if (!cs.display.includes("flex") || cs.flexDirection.startsWith("column")) continue;
    if (parseFloat(cs.fontSize) < 14) continue;
    const label = button.textContent?.trim() ?? "";
    let arrow = lastShown(button);
    let start = false;
    const first = firstShown(button);
    const owl = wide && !!first?.classList.contains("owl-lead");
    const lead = !!first && button.firstChild === first && (first.classList.contains("btn-arrow") || owl);
    // Nothing but whitespace may follow the arrow.
    if (arrow && button.lastChild && button.lastChild !== arrow && button.lastChild.textContent?.trim()) {
      // ...unless it is a .btn-arrow icon placed before the label.
      arrow = lead ? first : null;
      start = !!arrow;
    } else if (lead && owl && first !== arrow) {
      // On desktop an owl before a label in its own span ("[owl] Get the app") waits hidden and pops in too.
      arrow = first;
      start = true;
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
      centreOnHover(button, arrow, true);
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
    let padded = false;
    if (free < 1 || button.clientWidth - (pr + room) - pr >= labelWidth + room - 0.5) {
      const tall = range.getBoundingClientRect().height;
      arrow.style.setProperty("--ba", "0px");
      button.setAttribute("data-bp", "");
      button.style.setProperty("--bp", `${pr + room}px`);
      // A width set by its row (flex-1) cannot grow: if the extra padding wraps the label, undo it.
      padded = range.getBoundingClientRect().height <= tall + 1;
      if (!padded) button.removeAttribute("data-bp");
    }
    if (padded) {
      centreOnHover(button, arrow, false);
    } else {
      // A fixed width too narrow for that: give the room back past the end instead.
      arrow.style.setProperty("--ba", `${room - (pl - pr)}px`);
      centreOnHover(button, arrow, false);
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

  return null;
}
