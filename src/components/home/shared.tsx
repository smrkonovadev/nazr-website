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
