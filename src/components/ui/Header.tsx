"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useNavigation } from "@/context/NavigationContext";
import { ANTON, INTER } from "@/components/home/shared";
import { isHiddenPage } from "./hiddenPages";

// Site-wide nav, Figma WebReDesign "01 Nav" (inside node 245:1426). Every page renders it inside a
// 1440 DesktopScaler, so desktop positions are Figma px. Mobile keeps a compact bar + the menu drawer.

type NavLink = { label: string; href: string; isActive?: (path: string) => boolean };

const ALL_NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/", isActive: (p) => p === "/" },
  { label: "Shop", href: "/shop", isActive: (p) => p.startsWith("/shop") },
  { label: "The App", href: "/nazrapp", isActive: (p) => p.startsWith("/nazrapp") },
  { label: "For Businesses", href: "/business", isActive: (p) => p.startsWith("/business") },
  { label: "Community", href: "/community", isActive: (p) => p.startsWith("/community") },
  { label: "About", href: "/about", isActive: (p) => p.startsWith("/about") || p.startsWith("/whynazrexists") },
];
// Pages in hiddenPages.ts stay out of the bar until they are switched back on.
const NAV_LINKS = ALL_NAV_LINKS.filter((l) => !isHiddenPage(l.href));

// Tabs sit about 40px apart, centred where the Figma row was; "More" follows About with the same gap, and its dropdown holds the pages that aren't in the bar.
const ALL_MORE_LINKS = [
  { label: "Help Centre", href: "/help", note: "Orders, returns and FAQs" },
  { label: "Resources", href: "/resources", note: "Safety guides and downloads" },
  { label: "Blog", href: "/blog", note: "Stories, insights and safety tips" },
];
const MORE_LINKS = ALL_MORE_LINKS.filter((l) => !isHiddenPage(l.href));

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
    <a href={SHOP_URLS.cart} aria-label="Cart" className={`text-white hover:text-[#EC008C] transition-colors ${className}`}>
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
      className="relative"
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
          active ? "-mx-[19px] px-[19px] rounded-full bg-[#E6007E] hover:bg-[#cc0070]" : open ? "text-[#EC008C]" : "hover:text-[#EC008C]"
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

// Figma Nazr mobile navbar (2:4286): the NAZR wordmark, 59.23 x 25.78.
const MOBILE_LOGO_PATH =
  "M0 25.7812V0H5.77275L8.3562 12.3486V0H13.7781V25.7812H8.29241L5.48567 12.8906V25.7812H0ZM15.5004 25.7812L18.2114 0H27.7316L30.3948 25.7812H25.0845L24.6858 21.621H21.3051L20.9542 25.7812H15.5004ZM21.7037 17.5048H24.2553L23.0273 4.3945H22.7721L21.7037 17.5048ZM31.3835 25.7812V21.0937L37.8101 4.746H32.0054V0H43.7264V4.5117L37.1881 21.0351H43.4553V25.7812H31.3835ZM45.5124 25.7812V0H54.1238C55.559 0 56.6434 0.302701 57.377 0.908201C58.1105 1.5039 58.5996 2.3437 58.8441 3.4277C59.0992 4.5019 59.2268 5.7666 59.2268 7.2216C59.2268 8.6279 59.0301 9.7509 58.6368 10.5908C58.254 11.4306 57.5258 12.0117 56.452 12.3339C57.3344 12.5 57.9511 12.9052 58.3019 13.5498C58.6634 14.1845 58.8441 15.0097 58.8441 16.0253V25.7812H53.3105V15.6884C53.3105 14.9365 53.1405 14.4726 52.8003 14.2968C52.4706 14.1113 51.9338 14.0185 51.1896 14.0185V25.7812H45.5124ZM51.2215 9.5507H52.577C53.3531 9.5507 53.7411 8.7744 53.7411 7.2216C53.7411 6.2158 53.656 5.5566 53.4859 5.2441C53.3158 4.9316 52.9969 4.7753 52.5291 4.7753H51.2215V9.5507Z";

// Figma Nazr mobile navbar (2:4304): the "0" on the cart badge.
const CART_ZERO_PATH =
  "M3.19735 7.532C2.53219 7.5296 1.95957 7.3793 1.48057 7.081C1.00374 6.7827 0.636875 6.3507 0.378867 5.7848C0.124124 5.219 -0.00214961 4.5384 2.76792e-05 3.7429C2.76792e-05 2.9499 0.12738 2.274 0.382122 1.7152C0.640131 1.1565 1.00809 0.731599 1.48492 0.440399C1.96392 0.146799 2.53437 0 3.19735 0C3.85925 0 4.42861 0.146799 4.90543 0.440399C5.38552 0.733899 5.75351 1.1601 6.01152 1.7188C6.26952 2.2751 6.39688 2.9499 6.39361 3.7429C6.39361 4.5408 6.26514 5.2226 6.00713 5.7884C5.75239 6.3542 5.38661 6.7863 4.90978 7.0846C4.43296 7.3829 3.86142 7.532 3.19735 7.532ZM3.19735 6.2571C3.65023 6.2571 4.01276 6.0476 4.28383 5.6286C4.55382 5.2096 4.68771 4.581 4.68553 3.7429C4.68553 3.1913 4.62349 2.732 4.49938 2.3651C4.37854 1.9981 4.20653 1.7223 3.98227 1.5377C3.76019 1.353 3.4989 1.2607 3.19735 1.2607C2.74556 1.2607 2.38523 1.4678 2.11416 1.8821C1.84417 2.2964 1.707 2.9167 1.70482 3.7429C1.70482 4.3017 1.76581 4.768 1.88665 5.1421C2.00966 5.5138 2.18382 5.7931 2.40808 5.9802C2.63234 6.1648 2.8958 6.2571 3.19735 6.2571Z";

export function Header({ overlay = false }: HeaderProps) {
  const { setIsMenuOpen } = useNavigation();
  const pathname = usePathname() ?? "/";

  return (
    <header
      className={`relative z-[60] w-full bg-[#111111] ${overlay ? "md:absolute md:left-0 md:top-0 md:bg-transparent" : ""}`}
    >
      {/* ---------- Mobile bar (Figma Nazr "Navbar 2", node 2:4284: 393 x 60) ----------
          Logo 59.23 x 25.78 at (18.66, 16.72); the icon group is 115.4 x 30, 15px from the top and 17.42px from
          the right. Each icon is Figma's own vector, placed at its Figma offset inside its slot. */}
      <div className="md:hidden relative h-[60px]">
        <Link href="/" aria-label="NAZR home" className="absolute left-[18.66px] top-[16.72px] block hover:opacity-85 transition-opacity">
          <svg viewBox="0 0 59.2268 25.7812" className="block w-[59.23px] h-[25.78px]" aria-hidden="true">
            <path fill="#E6007E" d={MOBILE_LOGO_PATH} />
          </svg>
        </Link>
        <div className="absolute right-[17.42px] top-[15px] w-[115.4px] h-[30px]">
          <a href={SHOP_URLS.search} aria-label="Search" className="absolute left-0 top-[5px] block text-white hover:text-[#EC008C] transition-colors">
            <svg viewBox="0 0 21.773 20" overflow="visible" className="block w-[21.77px] h-[20px]" aria-hidden="true">
              <path
                transform="translate(-0.009 -0.082)"
                d="M16.7354 8.1727C16.7354 12.1909 13.1919 15.4454 8.81771 15.4454C4.44354 15.4454 0.9 12.1909 0.9 8.1727C0.9 4.1545 4.44354 0.9 8.81771 0.9C13.1919 0.9 16.7354 4.1545 16.7354 8.1727Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path transform="translate(13.846 12.645)" d="M0.9 0.9L6.83746 6.35461" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </a>
          {/* 4px up, so the basket (handle to base) lines up with the search icon, top and bottom; the badge pokes above. */}
          <a href={SHOP_URLS.cart} aria-label="Cart" style={{ top: -4 }} className="absolute left-[41.37px] block text-white hover:text-[#EC008C] transition-colors">
            <svg viewBox="0 0 30.48 29" overflow="visible" className="block w-[30.48px] h-[29px]" aria-hidden="true">
              <path
                transform="translate(0.079 17.1)"
                d="M0.9 0.9H22.6729L20.4956 10.9H3.07729L0.9 0.9Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path transform="translate(4.433 9)" d="M0.9 9V6C0.9 2.7 3.83934 0.9 7.43186 0.9C11.0244 0.9 13.9637 2.7 13.9637 6V9" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <ellipse cx="22.317" cy="7.5" rx="8.165" ry="7.5" fill="#EC008C" />
              <path transform="translate(19.118 4.128)" fill="white" d={CART_ZERO_PATH} />
            </svg>
          </a>
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open menu"
            className="absolute left-[91.45px] top-[7px] block text-white hover:text-[#EC008C] transition-colors"
          >
            <svg viewBox="0 0 23.95 16" overflow="visible" className="block w-[23.95px] h-[16px]" aria-hidden="true">
              <path transform="translate(0.189 0.1)" d="M0.9 0.9H22.6729M0.9 7.9H22.6729M0.9 14.9H22.6729" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* ---------- Desktop nav (Figma "01 Nav", 1440 x 100) ---------- */}
      <nav aria-label="Primary" className="hidden md:block relative w-[1440px] h-[100px]">
        <Link
          href="/"
          aria-label="NAZR home"
          className={`${ANTON} absolute left-[78px] top-[34px] text-[40px] leading-[60px] text-[#E6007E] hover:opacity-85 transition-opacity`}
        >
          NAZR
        </Link>

        {/* One flex row, 40px between tabs, centred on 737.2 (the middle of the full Figma row, Home to More),
            so it stays balanced when pages are hidden. The active pill reaches 19px past each side without
            moving its neighbours. */}
        <ul className={`${INTER} list-none m-0 p-0 absolute top-[48px] left-[737.2px] -translate-x-1/2 flex items-start gap-[40px]`}>
          {NAV_LINKS.map((link) => {
            const active = link.isActive?.(pathname) ?? false;
            // The Figma pill is 88px wide around "Home" (21px each side); other labels get 19px side padding.
            const pill = link.label === "Home" ? "-mx-[21px] px-[21px]" : "-mx-[19px] px-[19px]";
            return (
              <li key={link.label}>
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
          aria-label="Search"
          className="absolute left-[1268px] top-[51px] text-white hover:text-[#EC008C] transition-colors"
        >
          <SearchIcon />
        </a>
        <a
          href={SHOP_URLS.account}
          aria-label="My account"
          className="absolute left-[1320px] top-[49px] text-white hover:text-[#EC008C] transition-colors"
        >
          <AccountIcon />
        </a>
        <CartLink className="absolute left-[1374px] top-[46px]" />
      </nav>
    </header>
  );
}
