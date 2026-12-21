// Shared pieces for the Help page sections (Figma WebReDesign "HelpPage - Desktop", node 426:17669,
// and "HelpPage - Mobile", node 426:18265). md: is the desktop layout, as on the other pages.
// Figma's icons are Lucide icons with a 2px stroke at every size, hence absoluteStrokeWidth.

import { useSyncExternalStore } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { ANTON, INTER } from "@/components/home/shared";

export { ANTON, INTER };

export const PINK = "#E6007E";

export function Icon({ icon: Glyph, size, className }: { icon: LucideIcon; size: number; className?: string }) {
  return <Glyph aria-hidden="true" size={size} strokeWidth={2} absoluteStrokeWidth className={`shrink-0 ${className ?? ""}`} />;
}

// 28 x 2 pink rule + 12px semibold caps with 14% letter-spacing.
export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={`${INTER} m-0 flex items-center gap-[12px] text-[12px] font-semibold leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] ${className}`}
    >
      <span aria-hidden="true" className="block w-7 h-[2px] bg-[#E6007E]" />
      {children}
    </p>
  );
}

export function scrollToId(id: string, block: ScrollLogicalPosition = "start") {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block });
}

// Buttons have 4px corners on mobile and pill corners on desktop (matching Figma HelpPage).
export const PRIMARY_BUTTON = `${INTER} inline-flex items-center justify-center gap-[10px] rounded-[4px] md:rounded-full bg-[#E6007E] pl-7 pr-6 py-4 text-[15px] leading-[1.2] font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#C4006B] disabled:opacity-60`;

export const OUTLINE_BUTTON = `${INTER} inline-flex items-center justify-center gap-[10px] rounded-[4px] md:rounded-full border-[1.5px] border-[#111111] pl-7 pr-6 py-4 text-[15px] leading-[1.2] font-semibold text-[#111111] whitespace-nowrap transition-colors hover:bg-[#111111] hover:text-white`;

export function ButtonArrow({ className = "" }: { className?: string }) {
  return <Icon icon={ArrowRight} size={16} className={className} />;
}

// For the few strings that differ between the mobile and desktop designs (placeholders).
// Matches the md: breakpoint; the server render uses the desktop strings.
const DESKTOP_QUERY = "(min-width: 768px)";
function subscribeDesktop(onChange: () => void) {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
export function useIsDesktop() {
  return useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => true,
  );
}
