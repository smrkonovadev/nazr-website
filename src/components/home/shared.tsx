// Shared bits for the redesigned home page sections (Figma: WebReDesign / home).

export const ANTON = "font-[family-name:var(--font-anton)] font-normal";
export const INTER = "font-[family-name:var(--font-inter)]";

export const PINK = "#E6007E";
export const PINK_TEXT = "#EC008C";

export const SHOP_LINKS = {
  onMe: "https://shop.nazrco.in/products/on-me-spray",
  sipCheck: "https://shop.nazrco.in/products/sip-check",
  bundle: "https://shop.nazrco.in/products/bundle",
};

export function ArrowRight({ className = "w-4 h-4", strokeWidth = 2 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path
        d="M2.5 8h10.5M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// The Figma 12 x 10 arrow, drawn with round caps; the viewBox grows by the stroke width.
export function SmallArrow({ strokeWidth = 1.8, className }: { strokeWidth?: number; className: string }) {
  const p = strokeWidth / 2;
  return (
    <svg viewBox={`0 0 ${12 + strokeWidth} ${10 + strokeWidth}`} fill="none" aria-hidden="true" className={className}>
      <path
        d={`M${p} ${5 + p}H${12 + p}M${7 + p} ${p}L${12 + p} ${5 + p}L${7 + p} ${10 + p}`}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Stars({ size = 15, gap = 8, color = PINK }: { size?: number; gap?: number; color?: string }) {
  return (
    <span className="inline-flex items-center" style={{ gap }} aria-label="5 out of 5 stars" role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
          <path
            fill={color}
            d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
          />
        </svg>
      ))}
    </span>
  );
}

/** Shopping cart icon for "Add to cart" buttons; pops in before the label on hover (global .btn-arrow rule). */
export function CartIcon() {
  return (
    <svg viewBox="0 0 23 20.5" className="w-[20px] h-[18px] md:w-[23px] md:h-[20.5px]" aria-hidden="true">
      <path d="M0 0.85H4L7 14.85H19L22 4.85H5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="9" cy="18.85" r="1.6" fill="currentColor" />
      <circle cx="17" cy="18.85" r="1.6" fill="currentColor" />
    </svg>
  );
}

const OWL_MASK = 'url("/images/logosvg.svg") no-repeat center / contain';

/** The NAZR owl for buttons whose label says NAZR: drawn in the button's text colour, it pops on hover
 *  (.owl-hover in globals.css). Buttons use it through NazrLabel. */
export function OwlIcon({ className = "w-[23px] h-[16px] md:w-[26px] md:h-[18px]" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`owl-hover inline-block shrink-0 bg-current ${className}`}
      style={{ WebkitMask: OWL_MASK, mask: OWL_MASK }}
    />
  );
}

/** A NAZR button's label, as in the Figma: "Shop", 6px, then the owl joined to the word NAZR like the logo
 *  ("Shop [owl]NAZR"), Inter SemiBold 15px. With pop (every button but the home hero's) the owl waits hidden on
 *  desktop and pops in on hover as the words part; without it the owl always shows (.nazr-label in globals.css). */
export function NazrLabel({ text, pop = true }: { text: string; pop?: boolean }) {
  const at = text.search(/nazr/i);
  const before = at > 0 ? text.slice(0, at).trimEnd() : "";
  const after = at >= 0 ? text.slice(at) : text;
  // Screen readers get the label as one phrase; the split version is only visual.
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className={`nazr-label inline-flex items-center${pop ? " nl-pop" : ""}`}>
        {before && <span className="nl-before">{before}</span>}
        <span className="nl-after">
          <OwlIcon className="w-[18px] h-[12.83px]" />
          <span className="nl-word">{after}</span>
        </span>
      </span>
    </>
  );
}
