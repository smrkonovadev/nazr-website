import Image from "@/components/ui/ZoomImage";
import Link from "next/link";
import type { ReactNode } from "react";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";

// Shared pieces for the Business page MOBILE layout
// (Figma WebReDesign "BusinessPage - Mobile", node 986:44955, 393 wide).
// Every block that uses these is wrapped in `md:hidden`; desktop never renders them.

export const MOBILE_ASSETS = "/images/Business/mobile";

// Figma "Eyebrow" (e.g. 986:45013, 986:45082, 986:45142): 28px rule, 12px gap,
// Inter Medium 12px / 1.2, 14% letter-spacing, uppercase. Section headers centre it;
// pass `center` when it sits on its own in a centred block.
export function MobileEyebrow({
  children,
  light = false,
  center = false,
}: {
  children: ReactNode;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <p
      className={`${INTER} m-0 flex items-center gap-[12px] text-[12px] font-medium leading-[1.2] tracking-[0.14em] uppercase ${
        center ? "w-fit mx-auto" : ""
      } ${light ? "text-white" : "text-[#E6007E]"}`}
    >
      <span aria-hidden="true" className={`block w-7 h-[2px] shrink-0 ${light ? "bg-white" : "bg-[#E6007E]"}`} />
      {children}
    </p>
  );
}

export function MobileSectionHeader({
  eyebrow,
  title,
  intro,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  dark?: boolean;
}) {
  return (
    // Figma section "Header" (e.g. 986:45012, 986:45081, 986:45141): centred column, 16px gaps.
    <div className="flex flex-col items-center gap-4 text-center">
      <MobileEyebrow>{eyebrow}</MobileEyebrow>
      <h2 className={`${ANTON} m-0 w-full text-[40px] leading-[1.05] uppercase ${dark ? "text-white" : "text-[#111111]"}`}>
        {title}
      </h2>
      <p className={`${INTER} m-0 w-full text-[14px] leading-[1.55] ${dark ? "text-white/72" : "text-[#111111]/64"}`}>
        {intro}
      </p>
    </div>
  );
}

// Figma "Button/…" (e.g. 986:44992 lg, 986:45078 md): label + "  →" in Inter Semi Bold, 4px corners.
// lg = 18px text, 16px vertical padding (54 tall); md = 15px text, 14px vertical padding (46 tall).
export function MobileButton({
  href,
  children,
  size = "lg",
  variant = "pink",
  fullWidth = true,
}: {
  href: string;
  children: ReactNode;
  size?: "lg" | "md";
  variant?: "pink" | "outline";
  fullWidth?: boolean;
}) {
  const sizeClass =
    size === "lg" ? "gap-[11px] px-5 py-4 text-[18px]" : "gap-[9px] px-5 py-[14px] text-[15px]";
  const variantClass =
    variant === "pink"
      ? "bg-[#E6007E] hover:bg-[#cc0070] text-white"
      : "border-[1.5px] border-white text-white hover:bg-white/10";
  return (
    <Link
      href={href}
      className={`${INTER} flex items-center justify-center rounded-[4px] font-semibold leading-[1.2] whitespace-nowrap transition-colors ${sizeClass} ${variantClass} ${
        fullWidth ? "w-full" : "w-fit"
      }`}
    >
      {children}
      <MobileArrow size={size} />
    </Link>
  );
}

export function MobileArrow({ size = "lg", className = "" }: { size?: "lg" | "md"; className?: string }) {
  return (
    <SmallArrow
      strokeWidth={1.8}
      className={`${size === "lg" ? "w-[13px] h-[11px] shrink-0" : "w-[11px] h-[9px] shrink-0"} ${className}`}
    />
  );
}

// Figma "Icon Box": pink rounded square (40px, or 44px) holding a white icon (20px unless given).
export function MobileIconBox({
  icon,
  width = 20,
  height = 20,
  boxClass = "w-10 h-10",
}: {
  icon: string;
  width?: number;
  height?: number;
  boxClass?: string;
}) {
  return (
    <span className={`icon-grad flex items-center justify-center shrink-0 rounded-[12px] bg-[#E6007E] ${boxClass}`}>
      <Image
        src={`${MOBILE_ASSETS}/${icon}`}
        alt=""
        width={Math.ceil(width)}
        height={Math.ceil(height)}
        style={{ width, height }}
        className="block"
      />
    </span>
  );
}
