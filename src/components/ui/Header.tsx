"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useNavigation } from "@/context/NavigationContext";
import { ANTON, INTER } from "@/components/home/shared";

// Site-wide nav, Figma WebReDesign "01 Nav" (inside node 245:1426). Every page renders it inside a
// 1440 DesktopScaler, so desktop positions are Figma px. Mobile keeps a compact bar + the menu drawer.

type NavLink = { label: string; href: string; x: number; isActive?: (path: string) => boolean };

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/", x: 328, isActive: (p) => p === "/" },
  { label: "Shop", href: "/shop", x: 443, isActive: (p) => p.startsWith("/shop") },
  { label: "The App", href: "/nazrapp", x: 559, isActive: (p) => p.startsWith("/nazrapp") },
  { label: "For Businesses", href: "/business", x: 676, isActive: (p) => p.startsWith("/business") },
  { label: "Community", href: "/community", x: 846, isActive: (p) => p.startsWith("/community") },
  { label: "About", href: "/about", x: 988, isActive: (p) => p.startsWith("/about") || p.startsWith("/whynazrexists") },
];

// "More" sits after About with the same ~51px gap; its dropdown holds the pages that aren't in the bar.
const MORE_X = 1088;
const MORE_LINKS = [
  { label: "Help Centre", href: "/help", note: "Orders, returns and FAQs" },
  { label: "Blog", href: "/resources", note: "Safety guides, insights and blogs" },
  { label: "Helpline Directory", href: "/helpline", note: "Emergency numbers across India" },
];

const SHOP_URLS = {
  search: "https://shop.nazrco.in/search",
  account: "https://shop.nazrco.in/account",
  cart: "https://shop.nazrco.in/cart",
};

const STROKE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

// The mobile wordmark (Figma "logo-nazr", 55 x 44).
const LOGO_PATH =
  "M1.12 34.47V9.26H6.3L8.62 21.33V9.26H13.49V34.47H8.57L6.04 21.86V34.47H1.12ZM15.04 34.47L17.47 9.26H26.02L28.42 34.47H23.65L23.29 30.4H20.25L19.94 34.47H15.04ZM20.61 26.37H22.9L21.8 13.56H21.57L20.61 26.37ZM29.3 34.47V29.88L35.08 13.9H29.86V9.26H40.39V13.67L34.52 29.83H40.15V34.47H29.3ZM41.99 34.47V9.26H49.73C51.02 9.26 51.99 9.55 52.65 10.15C53.31 10.73 53.75 11.55 53.97 12.61C54.2 13.66 54.31 14.9 54.31 16.32C54.31 17.69 54.14 18.79 53.78 19.61C53.44 20.44 52.78 21 51.82 21.32C52.61 21.48 53.17 21.88 53.48 22.51C53.81 23.13 53.97 23.93 53.97 24.93V34.47H49V24.6C49 23.86 48.85 23.41 48.54 23.24C48.24 23.06 47.76 22.97 47.09 22.97V34.47H41.99ZM47.12 18.6H48.34C49.04 18.6 49.39 17.84 49.39 16.32C49.39 15.34 49.31 14.69 49.16 14.39C49 14.08 48.72 13.93 48.3 13.93H47.12V18.6Z";

// Nav icons, drawn from the Figma vectors (1.8px strokes).
function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[24px] h-[24px]" aria-hidden="true">
      <circle {...STROKE} cx="9" cy="9" r="8" />
      <path {...STROKE} d="M15 15L21 21" />
    </svg>
  );
}

function AccountIcon() {
  return (
    <svg viewBox="0 0 23 25" className="w-[23px] h-[25px]" aria-hidden="true">
      <circle {...STROKE} cx="11" cy="6" r="5" />
      <path {...STROKE} d="M1.2 23C1.2 15 21.2 15 21.2 23" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg viewBox="0 0 23 29" className="w-[23px] h-[29px]" aria-hidden="true">
      <path {...STROKE} d="M1.1 10H21.1L19.1 27H3.1L1.1 10Z" />
      <path {...STROKE} d="M5 10V7A6 6 0 0117 7V10" />
    </svg>
  );
}

function CartLink({ className }: { className: string }) {
  return (
    <a href={SHOP_URLS.cart} aria-label="Your cart" className={`text-white hover:text-[#EC008C] transition-colors ${className}`}>
      <BagIcon />
      <span
        aria-hidden="true"
        className={`${INTER} absolute left-[15px] -top-[8px] flex items-center justify-center w-[16px] h-[16px] rounded-full bg-[#EC008C] text-[11px] leading-none font-bold text-white`}
      >
        0
      </span>
    </a>
  );
}

// Opens on mouse hover; tap and keyboard toggle it, Escape or a click outside closes it.
function MoreMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const pointerType = useRef("");
  const menuId = useId();
  const active = MORE_LINKS.some((l) => pathname.startsWith(l.href));

  const show = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 150);
  };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  return (
    <li
      ref={rootRef}
      className="absolute top-[48px]"
      style={{ left: MORE_X }}
      onPointerEnter={(e) => e.pointerType === "mouse" && show()}
      onPointerLeave={(e) => e.pointerType === "mouse" && hide()}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          e.currentTarget.querySelector("button")?.focus();
        }
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onPointerDown={(e) => {
          pointerType.current = e.pointerType;
        }}
        onClick={() => {
          // A mouse has already opened it on hover, so a click keeps it open instead of toggling.
          if (pointerType.current === "mouse") show();
          else setOpen((o) => !o);
          pointerType.current = "";
        }}
        className={`flex items-center gap-[6px] h-[32px] text-[16px] leading-[30px] font-bold text-white whitespace-nowrap transition-colors ${
          active ? "-ml-[19px] px-[19px] rounded-full bg-[#E6007E] hover:bg-[#cc0070]" : open ? "text-[#EC008C]" : "hover:text-[#EC008C]"
        }`}
      >
        More
        <svg viewBox="0 0 12 12" className={`w-[12px] h-[12px] transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true">
          <path {...STROKE} strokeWidth={2} d="M2.5 4.5L6 8L9.5 4.5" />
        </svg>
      </button>

      <div
        id={menuId}
        className={`absolute top-full pt-[14px] transition-[opacity,translate,visibility] duration-200 -left-[19px] ${
          open ? "visible opacity-100 translate-y-0" : "invisible opacity-0 -translate-y-1"
        }`}
      >
        <ul className="list-none m-0 w-[264px] rounded-[16px] border border-white/10 bg-[#111111] p-2 shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
          {MORE_LINKS.map((l) => {
            const current = pathname.startsWith(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={current ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="group/item flex flex-col gap-[2px] rounded-[10px] px-4 py-3 transition-colors hover:bg-[#252525] focus-visible:bg-[#252525] focus-visible:outline-none"
                >
                  <span
                    className={`text-[15px] leading-[1.3] font-semibold transition-colors ${
                      current ? "text-[#EC008C]" : "text-white group-hover/item:text-[#EC008C]"
                    }`}
                  >
                    {l.label}
                  </span>
                  <span className="text-[12px] leading-[1.4] font-normal text-[#BDBDBD]">{l.note}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
}

interface HeaderProps {
  /** Lay the desktop nav over the section below it (the home hero) instead of taking its own 100px. */
  overlay?: boolean;
}

export function Header({ overlay = false }: HeaderProps) {
  const { setIsMenuOpen } = useNavigation();
  const pathname = usePathname() ?? "/";

  return (
    <header
      className={`relative z-[200] w-full bg-[#111111] ${overlay ? "md:absolute md:left-0 md:top-0 md:bg-transparent" : ""}`}
    >
      {/* ---------- Mobile bar (Figma "Homepage - Mobile" nav, node 168:296: 393 x 68) ---------- */}
      <div className="md:hidden flex items-center justify-between px-4 py-3">
        <Link href="/" aria-label="NAZR home" className="block hover:opacity-85 transition-opacity">
          <svg viewBox="0 0 55 44" className="block w-[55px] h-[44px]" aria-hidden="true">
            <path fill="#E6007E" d={LOGO_PATH} />
          </svg>
        </Link>
        <div className="flex items-center gap-5">
          <a href={SHOP_URLS.search} aria-label="Search the shop" className="block text-white hover:text-[#EC008C] transition-colors">
            <svg viewBox="0 0 20 20" className="block w-[20px] h-[20px]" aria-hidden="true">
              <path {...STROKE} d="M15.36 8.09C15.36 12.11 12.11 15.36 8.09 15.36C4.07 15.36 0.82 12.11 0.82 8.09C0.82 4.07 4.07 0.82 8.09 0.82C12.11 0.82 15.36 4.07 15.36 8.09Z" />
              <path {...STROKE} d="M13.55 13.55L19 19" />
            </svg>
          </a>
          <a href={SHOP_URLS.cart} aria-label="Your cart" className="block text-white hover:text-[#EC008C] transition-colors">
            <svg viewBox="0 0 24 28" className="block w-[24px] h-[28px]" aria-hidden="true">
              <path {...STROKE} d="M0.7 14H16.18L14.63 27.22H2.25L0.7 14Z" />
              <path {...STROKE} d="M3.79 14V11.67C3.79 10.43 4.28 9.24 5.16 8.37C6.02 7.49 7.21 7 8.44 7C9.67 7 10.85 7.49 11.72 8.37C12.6 9.24 13.08 10.43 13.08 11.67V14" />
              <circle cx="17.73" cy="6.22" r="6.2" fill="#E6007E" />
              <text x="17.73" y="9.4" textAnchor="middle" fill="white" fontSize="9" fontWeight="700" className={INTER}>
                0
              </text>
            </svg>
          </a>
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open menu"
            className="flex flex-col gap-[5px] py-[4px] text-white hover:text-[#EC008C] transition-colors"
          >
            <span aria-hidden="true" className="block w-[22px] h-[2px] rounded-[1px] bg-current" />
            <span aria-hidden="true" className="block w-[22px] h-[2px] rounded-[1px] bg-current" />
            <span aria-hidden="true" className="block w-[22px] h-[2px] rounded-[1px] bg-current" />
          </button>
        </div>
      </div>

      {/* ---------- Desktop nav (Figma "01 Nav", 1440 x 100) ---------- */}
      <nav aria-label="Primary" className="hidden md:block relative w-[1440px] h-[100px]">
        <Link
          href="/"
          className={`${ANTON} absolute left-[78px] top-[34px] text-[40px] leading-[60px] text-[#E6007E] hover:opacity-85 transition-opacity`}
        >
          NAZR
        </Link>

        <ul className={`${INTER} list-none m-0 p-0`}>
          {NAV_LINKS.map((link) => {
            const active = link.isActive?.(pathname) ?? false;
            // The Figma pill is 88px wide around "Home"; other labels get the same 19px side padding.
            const pill = link.label === "Home" ? "-ml-[19px] w-[88px] text-center" : "-ml-[19px] px-[19px]";
            return (
              <li key={link.label} className="absolute top-[48px]" style={{ left: link.x }}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`block h-[32px] text-[16px] leading-[30px] font-bold text-white whitespace-nowrap transition-colors ${
                    active ? `${pill} rounded-full bg-[#E6007E] hover:bg-[#cc0070]` : "hover:text-[#EC008C]"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <MoreMenu pathname={pathname} />
        </ul>

        <a
          href={SHOP_URLS.search}
          aria-label="Search the shop"
          className="absolute left-[1268px] top-[51px] text-white hover:text-[#EC008C] transition-colors"
        >
          <SearchIcon />
        </a>
        <a
          href={SHOP_URLS.account}
          aria-label="Your account"
          className="absolute left-[1320px] top-[49px] text-white hover:text-[#EC008C] transition-colors"
        >
          <AccountIcon />
        </a>
        <CartLink className="absolute left-[1374px] top-[46px]" />
      </nav>
    </header>
  );
}
