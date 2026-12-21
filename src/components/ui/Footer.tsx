"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { validateContact } from "@/lib/validateContact";
import { ANTON, INTER, SHOP_LINKS, SmallArrow } from "@/components/home/shared";
import { FooterSequence } from "./FooterSequence";

// Figma WebReDesign "NAZR_Cinematic_Footer_Desktop_1440" (node 245:2102), 1440 x 1390.
// Desktop values are Figma px on the 1440 canvas (the footer sits in a DesktopScaler).
// Mobile follows the home "Footer" (node 168:933): a 580px photo banner, then a #111 column.
// The photo is a scroll-driven frame sequence (FooterSequence): the women turn to face the camera as it scrolls in.

const CREAM = "text-[#F7F1E8]";

type FooterLink = { label: string; href: string };

const COLUMNS: { title: string; x: string; links: FooterLink[] }[] = [
  {
    title: "SHOP",
    x: "md:left-[640px]",
    links: [
      { label: "On Me", href: SHOP_LINKS.onMe },
      { label: "Sip Check", href: SHOP_LINKS.sipCheck },
      { label: "Nazr 360°", href: SHOP_LINKS.bundle },
      { label: "Shop all", href: "/shop" },
    ],
  },
  {
    title: "CAMPUS & BUSINESS",
    x: "md:left-[800px]",
    links: [
      { label: "College Safety Zones", href: "/support" },
      { label: "For Businesses", href: "/#for-businesses" },
      { label: "Community", href: "/community" },
      { label: "Resources", href: "/resources" },
    ],
  },
  {
    title: "HELP",
    x: "md:left-[1010px]",
    links: [
      { label: "Help centre", href: "/help" },
      { label: "Track order", href: "/help#track-order" },
      { label: "Shipping & returns", href: "/shipping#shipping" },
      { label: "Contact us", href: "/help#contact" },
    ],
  },
  {
    title: "LEGAL",
    x: "md:left-[1190px]",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Grievance Officer", href: "/privacy-policy#grievance-officer" },
    ],
  },
];

const SOCIALS = [
  { label: "YouTube", href: "https://www.youtube.com/@nazr", x: "md:left-[1137px]" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/nazrco/", x: "md:left-[1218px]" },
  { label: "Instagram", href: "https://www.instagram.com/nazr.360/", x: "md:left-[1298px]" },
];

function FooterAnchor({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return href.startsWith("http") ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function IndiaFlag() {
  return (
    <svg viewBox="0 0 18 12" className="w-[18px] h-[12px] shrink-0" aria-hidden="true">
      <path d="M17 0H1C.45 0 0 .45 0 1V3C0 3.55.45 4 1 4H17C17.55 4 18 3.55 18 3V1C18 .45 17.55 0 17 0Z" fill="#FF9933" fillOpacity="0.9" />
      <path d="M18 4H0V8H18V4Z" fill="#F7F1E8" />
      <path d="M17 8H1C.45 8 0 8.45 0 9V11C0 11.55.45 12 1 12H17C17.55 12 18 11.55 18 11V9C18 8.45 17.55 8 17 8Z" fill="#138808" fillOpacity="0.9" />
      <circle cx="9" cy="6" r="1.3" fill="none" stroke="#1F3A93" strokeWidth="0.6" />
    </svg>
  );
}

// Figma "Layer 2: Gradient scrim": 20% tint, an edge vignette, a top fade and a long bottom fade into the base.
const DESKTOP_SCRIM = [
  "linear-gradient(180deg, rgba(11,11,11,0) 690px, rgba(11,11,11,0.72) 823.3px, #0B0B0B 932.3px)",
  "linear-gradient(180deg, rgba(11,11,11,0.6) 0px, rgba(11,11,11,0) 120px)",
  "radial-gradient(1080px 697.7px at 720px 390.7px, rgba(0,0,0,0) 55%, rgba(0,0,0,0.6) 100%)",
  "linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2))",
].join(", ");

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [footerVisible, setFooterVisible] = useState(false);
  const pathname = usePathname();
  const [contactInput, setContactInput] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 767px)");
    if (reducedMotion.matches || !mobile.matches) {
      setFooterVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setFooterVisible(true);
      observer.disconnect();
    }, { threshold: 0.1 });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateContact(contactInput);
    setContactError(error);
    if (error) return;
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setContactInput("");
    }, 3000);
  };

  if (
    pathname === "/girls-powered" ||
    pathname?.startsWith("/girls-powered") ||
    pathname === "/event" ||
    pathname === "/events" ||
    pathname?.startsWith("/fight-club") ||
    pathname?.startsWith("/fight-social")
  ) {
    return null;
  }

  return (
    <footer ref={footerRef} className={`relative z-20 w-full overflow-hidden bg-[#111111] md:bg-[#0B0B0B] ${CREAM} pb-[26px] md:pb-12 md:h-[1412px] motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:blur-none md:opacity-100 md:translate-y-0 md:blur-none md:transition-none transition-[opacity,transform,filter] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${footerVisible ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-5 blur-[8px]"}`}>
      {/* ---------- Cinematic photo + scrim (Figma 1440 x 930.3 at the top) ---------- */}
      <div className="absolute left-0 top-0 w-full h-[580px] md:w-[1440px] md:h-[930.3px]">
        <FooterSequence alt="Rows of women in saris and white sunglasses staring at the camera" />
        <div
          aria-hidden="true"
          className="absolute inset-0 md:hidden bg-[linear-gradient(180deg,rgba(11,11,11,0.15)_0%,rgba(11,11,11,0.25)_45%,rgba(11,11,11,0.95)_100%)]"
        />
      </div>
      <div aria-hidden="true" className="hidden md:block absolute left-0 top-0 w-[1440px] h-[932.3px]" style={{ background: DESKTOP_SCRIM }} />

      {/* ---------- Title card ---------- */}
      <div className="relative z-10 h-[580px] flex flex-col items-center justify-end gap-[14px] px-4 pb-[44px] text-center md:h-auto md:block md:static md:m-0 md:p-0">
        <p
          className={`${ANTON} m-0 self-stretch text-[48px] leading-[48px] md:absolute md:left-0 md:top-[794px] md:w-[1440px] md:text-[64px] md:leading-[96.4px] md:whitespace-nowrap`}
        >
          <span className="text-white md:text-[#F7F1E8] max-md:block">THE WORLD STARES. </span>
          <span className="text-[#E6007E] max-md:block">STARE BACK.</span>
        </p>
        <p
          className={`${INTER} m-0 text-[14px] leading-[20.3px] text-white md:text-[rgba(247,241,232,0.85)] md:absolute md:left-0 md:top-[883px] md:w-[1440px] md:text-[17px] md:leading-[normal] md:whitespace-nowrap`}
        >
          India&apos;s first human safety ecosystem. Tools you&apos;ll actually want to carry.
        </p>

        <div className="self-stretch flex flex-wrap items-center justify-center gap-x-[10px] gap-y-[14px] md:m-0 md:block">
          <Link
            href="/shop"
            aria-label="Shop women's safety products"
            className={`${INTER} relative flex flex-1 items-center justify-center gap-[8px] h-[48px] rounded-full bg-[#E6007E] hover:bg-[#cc0070] text-white text-[16px] leading-[normal] font-bold transition-colors md:absolute md:left-[388px] md:top-[930px] md:w-[210px] md:h-[54px] md:p-0 md:block md:text-[16px]`}
          >
            <span className="md:absolute md:left-[38.5px] md:top-[15.8px]">Shop the tools</span>
            <SmallArrow strokeWidth={1.7} className="btn-arrow w-[13.7px] h-[11.7px] md:absolute md:left-[157.65px] md:top-[21.15px]" />
          </Link>
          <Link
            href="/nazrapp"
            aria-label="Get the NAZR safety app"
            className={`${INTER} relative flex flex-1 items-center justify-center gap-[8px] h-[48px] rounded-full border border-[#F7F1E8] md:border-[1.2px] md:border-[rgba(247,241,232,0.7)] md:bg-[rgba(0,0,0,0.35)] hover:bg-[rgba(247,241,232,0.12)] text-[#F7F1E8] text-[16px] leading-[normal] font-bold transition-colors md:absolute md:left-[611.4px] md:top-[929.4px] md:w-[181.2px] md:h-[55.2px] md:p-0 md:block md:text-[16px]`}
          >
            <span className="md:absolute md:left-[32.4px] md:top-[15.2px]">Get the App</span>
            <SmallArrow strokeWidth={1.7} className="btn-arrow w-[13.7px] h-[11.7px] md:absolute md:left-[132.45px] md:top-[20.55px]" />
          </Link>
          <Link
            href="/business"
            aria-label="Campus safety programme for colleges"
            className={`${INTER} group relative inline-flex items-center gap-[8px] py-[6px] w-full justify-center text-white md:text-[#F7F1E8] text-[16px] leading-[normal] font-bold md:m-0 md:py-0 md:w-auto md:absolute md:left-[820px] md:top-[946px] md:block md:text-[16px]`}
          >
            <span className="relative inline-block pb-[2px] md:pb-0">
              Bring NAZR to your campus
              <span
                aria-hidden="true"
                className="absolute left-0 bottom-0 w-full h-[1.2px] bg-white md:bg-[#E6007E] md:top-[24px] md:bottom-auto md:w-[213.8px]"
              />
            </span>
            <SmallArrow
              strokeWidth={1.7}
              className="btn-arrow w-[13.7px] h-[11.7px] text-[#EC008C] transition-transform group-hover:translate-x-[3px] md:absolute md:left-[220.95px] md:top-[6.15px]"
            />
          </Link>
        </div>
      </div>

      {/* ---------- Divider ---------- */}
      <div aria-hidden="true" className="hidden md:block h-px bg-[rgba(247,241,232,0.14)] md:absolute md:left-[80px] md:top-[1030px] md:w-[1280px]" />

      {/* ---------- Brand column ---------- */}
      <div className="flex flex-col gap-3 px-4 pt-9 md:m-0 md:p-0 md:absolute md:left-[80px] md:top-[1070px] md:w-[421px]">
        <Link href="/" aria-label="NAZR home" className="block w-fit">
          <Image
            unoptimized
            src="/images/footer/nazr-lockup.svg"
            alt="NAZR"
            width={166}
            height={50}
            className="block w-[142.2px] h-auto md:w-[165.82px] md:h-[49.65px]"
          />
        </Link>
        <div className="flex flex-col gap-1">
          <p
            className={`${INTER} m-0 text-[14px] leading-[20.3px] text-white md:text-[15px] md:leading-[21px] md:text-[rgba(247,241,232,0.75)]`}
          >
            The world stares. We give you the tools to stare back.
          </p>

          <p className={`${INTER} m-0 mt-[21px] text-[12px] font-bold leading-none tracking-[0.06em] text-[#E6007E] md:mt-8 md:text-[16px] md:tracking-normal`}>
            GET DROPS AND EVENTS
          </p>
        </div>
        {contactError && (
          <p
            role="alert"
            className={`${INTER} m-0 text-[12px] leading-[16px] text-[#FF5FB2]`}
          >
            {contactError}
          </p>
        )}
        <form
          onSubmit={handleJoin}
          noValidate
          className="relative w-full max-w-[421px] h-[50px] rounded-full border border-[rgba(247,241,232,0.25)] bg-[#1B1B1B] md:h-[51px] md:border-[rgba(247,241,232,0.35)] md:bg-[rgba(247,241,232,0.08)] focus-within:border-[rgba(247,241,232,0.7)] transition-colors"
        >
          <label htmlFor="footer-contact" className="sr-only">
            Email or WhatsApp number
          </label>
          <input
            id="footer-contact"
            type="text"
            value={contactInput}
            onChange={(e) => {
              setContactInput(e.target.value);
              if (contactError) setContactError(null);
            }}
            placeholder="Email or WhatsApp number"
            aria-invalid={!!contactError}
            maxLength={100}
            required
            className={`${INTER} absolute inset-y-0 left-[20px] right-[88px] md:left-[23.5px] md:right-[100px] bg-transparent text-[16px] md:text-[14px] text-[#F7F1E8] placeholder:text-[rgba(247,241,232,0.55)] focus:outline-none`}
          />
          <button
            type="submit"
            aria-label={isSubmitted ? "Joined NAZR drops and events" : "Join NAZR drops and events"}
            className={`${INTER} absolute right-[5px] top-[5px] px-[23px] md:px-0 md:right-[4.5px] md:top-[4.5px] md:w-[85px] h-[40px] rounded-full bg-[#E6007E] hover:bg-[#cc0070] text-[16px] md:text-[14px] leading-[normal] font-bold text-white cursor-pointer transition-colors`}
          >
            {isSubmitted ? "Joined ✓" : "Join"}
          </button>
        </form>

        {/* Badges */}
        <div className="flex w-full max-w-[421px] items-center gap-3 max-md:mt-3">
          <div className="relative shrink-0 w-[86px] h-[44px] rounded-[6px] bg-white md:w-[112px] md:h-[59px] md:bg-[#F5F5F5]">
            <Image
              src="/images/footer/make-in-india.png"
              alt="Make in India"
              fill
              sizes="98px"
              className="object-contain p-[4px] md:p-[4px_7px]"
            />
          </div>
          <div
            className={`${INTER} flex md:flex-1 items-center justify-center gap-2 h-[35px] px-[14px] rounded-full border border-[rgba(247,241,232,0.3)] md:gap-3 md:h-[37px] md:border-[rgba(247,241,232,0.35)] md:bg-[rgba(0,0,0,0.25)]`}
          >
            <span className="flex">
              <IndiaFlag />
            </span>
            <span className="text-[12px] leading-[normal] font-bold text-[#F7F1E8] whitespace-nowrap">
              PROUDLY MADE IN INDIA
            </span>
          </div>
        </div>
      </div>

      {/* ---------- Link columns ---------- */}
      <div aria-hidden="true" className="md:hidden mx-4 my-6 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <nav aria-label="Footer" className="px-4 mt-6 grid grid-cols-2 items-start gap-x-4 gap-y-7 md:m-0 md:p-0 md:grid md:grid-cols-4 md:gap-x-12 md:top-[1074px] md:left-[640px] md:absolute">
        {COLUMNS.map((col) => (
          <div key={col.title} className="min-w-0">
            <p className={`${INTER} m-0 text-[11px] leading-[13.3px] tracking-[0.66px] md:text-[12px] md:leading-[14.5px] md:tracking-normal font-bold text-[#E6007E] whitespace-nowrap`}>{col.title}</p>
            <ul className="list-none m-0 p-0 mt-3 flex flex-col gap-3 md:mt-[20.5px] md:gap-[14px]">
              {col.links.map((link) => (
                <li key={link.label}>
                  <FooterAnchor
                    href={link.href}
                    className={`${INTER} block text-[14px] leading-[17px] text-white md:text-[15px] md:leading-[18px] md:text-[rgba(247,241,232,0.9)] hover:text-[#EC008C] transition-colors whitespace-nowrap`}
                  >
                    {link.label}
                  </FooterAnchor>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* ---------- Bottom bar ---------- */}
      <div aria-hidden="true" className="mx-4 mt-6 h-px bg-[rgba(247,241,232,0.12)] md:bg-[rgba(247,241,232,0.14)] md:m-0 md:absolute md:left-[80px] md:top-[1358px] md:w-[1280px]" />
      <div className="px-4 mt-6 flex flex-col-reverse gap-3 md:m-0 md:p-0 md:block">
        <p className={`${INTER} m-0 text-[12px] leading-[18px] text-[#BDBDBD] md:absolute md:left-[80px] md:top-[1379px] md:text-[13px] md:leading-[normal] md:whitespace-nowrap`}>
          © 2026 Lumina Hospitality Private Limited · Supreme Business Park, Hiranandani Gardens, Powai, Mumbai 400076
        </p>
        <ul className="list-none m-0 p-0 flex w-full justify-start gap-5 md:w-auto md:justify-start md:block">
          {SOCIALS.map((s) => (
            <li key={s.label} className={`md:absolute md:top-[1379px] ${s.x}`}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${INTER} block text-[13px] leading-[16px] text-[rgba(247,241,232,0.9)] hover:text-[#EC008C] transition-colors`}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
