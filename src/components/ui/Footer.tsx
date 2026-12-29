"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "@/components/ui/ZoomImage";
import { usePathname } from "next/navigation";
import { NOTICES } from "@/lib/consentNotices";
import { leadSource, newSubmissionId } from "@/lib/leadSource";
import { submitForm } from "@/lib/submitForm";
import { contactKind, validateContact } from "@/lib/validateContact";
import { ANTON, INTER, SHOP_LINKS, SmallArrow } from "@/components/home/shared";
import { FooterSequence } from "./FooterSequence";

// Figma WebReDesign "NAZR_Cinematic_Footer_Desktop_1440" (node 986:42680), 1445px tall.
// Desktop values are Figma px on the 1440 canvas (the footer sits in a DesktopScaler).
// Mobile follows the home "Footer" (node 168:933): a 580px photo banner, then a #111 column.
// The photo is a scroll-driven frame sequence (FooterSequence): the women turn to face the camera as it scrolls in.

const CREAM = "text-[#F7F1E8]";

type FooterLink = { label: string; href: string };

const COLUMNS: { title: string; x: string; links: FooterLink[] }[] = [
  {
    title: "SHOP",
    x: "md:left-[651px]",
    links: [
      { label: "On Me", href: SHOP_LINKS.onMe },
      { label: "Sip Check", href: SHOP_LINKS.sipCheck },
      { label: "Nazr 360°", href: SHOP_LINKS.bundle },
      { label: "Shop all", href: "/shop" },
    ],
  },
  {
    title: "CAMPUS & BUSINESS",
    x: "md:left-[813px]",
    links: [
      { label: "College Safety Zones", href: "/support" },
      { label: "For Businesses", href: "/#for-businesses" },
      { label: "Community", href: "/community" },
      { label: "Resources", href: "/resources" },
    ],
  },
  {
    title: "HELP",
    x: "md:left-[1027px]",
    links: [
      { label: "Help centre", href: "/help" },
      { label: "Track order", href: "/help#track-order" },
      { label: "Shipping & returns", href: "/shipping#shipping" },
      { label: "Contact us", href: "/help#contact" },
    ],
  },
  {
    title: "LEGAL",
    x: "md:left-[1210px]",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Grievance Officer", href: "/privacy-policy#grievance-officer" },
    ],
  },
];

const SOCIALS = [
  { label: "YouTube", href: "https://www.youtube.com/@NAZR.360" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/nazrco/" },
  { label: "Instagram", href: "https://www.instagram.com/nazr_360/" },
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
  "linear-gradient(180deg, rgba(11,11,11,0) 718px, rgba(11,11,11,0.72) 857px, #0B0B0B 970px)",
  "linear-gradient(180deg, rgba(11,11,11,0.6) 0px, rgba(11,11,11,0) 122px)",
  "radial-gradient(1080px 727px at 720px 407px, rgba(0,0,0,0) 55%, rgba(0,0,0,0.6) 100%)",
  "linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2))",
].join(", ");

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [footerVisible, setFooterVisible] = useState(false);
  const pathname = usePathname();
  const [contactInput, setContactInput] = useState("");
  const [consent, setConsent] = useState(false);
  const [joinStatus, setJoinStatus] = useState<"idle" | "sending" | "joined">("idle");
  const [contactError, setContactError] = useState<string | null>(null);
  // Set at once, unlike `joinStatus`, so two quick taps can't join twice.
  const joining = useRef(false);
  // Kept for a retry, and renewed when the email or number changes.
  const submissionId = useRef<string | null>(null);
  const kind = contactInput.trim() ? contactKind(contactInput) : null;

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

  const handleContactChange = (value: string) => {
    // Permission is for one channel, so it is asked again if an email becomes a number or the other way round.
    if (contactKind(value) !== kind) setConsent(false);
    setContactInput(value);
    setContactError(null);
    setJoinStatus("idle");
    submissionId.current = null;
  };

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (joining.current || joinStatus === "joined") return;
    const error = validateContact(contactInput) ?? (consent ? null : "Please tick the box so we can message you.");
    setContactError(error);
    if (error) return;

    joining.current = true;
    setJoinStatus("sending");
    try {
      await submitForm(
        "/api/join",
        {
          contact: contactInput.trim(),
          consent,
          submissionId: (submissionId.current ??= newSubmissionId()),
          source: leadSource(),
        },
        "We couldn't add you right now. Please try again in a few minutes.",
      );
      submissionId.current = null;
      setContactInput("");
      setConsent(false);
      setJoinStatus("joined");
    } catch (err) {
      setJoinStatus("idle");
      setContactError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      joining.current = false;
    }
  };

  if (
    pathname === "/girls-powered" ||
    pathname?.startsWith("/girls-powered") ||
    pathname === "/event" ||
    pathname === "/events" ||
    pathname?.startsWith("/fight-club") ||
    pathname?.startsWith("/fight-social") ||
    // The link-in-bio page carries its own compact footer.
    pathname === "/links"
  ) {
    return null;
  }

  return (
    <footer ref={footerRef} className={`relative z-20 w-full overflow-hidden bg-[#111111] md:bg-[#0B0B0B] ${CREAM} pb-7 md:pb-0 md:h-[1445px] motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:blur-none md:opacity-100 md:translate-y-0 md:blur-none md:transition-none transition-[opacity,transform,filter] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${footerVisible ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-5 blur-[8px]"}`}>
      {/* ---------- Cinematic photo + scrim (Figma 1440 x 930.3 at the top) ---------- */}
      <div className="absolute left-0 top-0 w-full h-[580px] md:w-[1440px] md:h-[968px]">
        {/* Desktop: Figma places the full frame at 1480 x 833, x -84, y 24. The mask softens its right and bottom edges. */}
        <div className="absolute inset-0 md:inset-auto md:left-[-84px] md:top-[24px] md:w-[1480px] md:h-[833px] md:[mask-image:linear-gradient(to_bottom,#000_84%,transparent),linear-gradient(to_right,#000_94%,transparent)] md:[mask-composite:intersect]">
          <FooterSequence alt="Rows of women in saris and white sunglasses staring at the camera" />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 md:hidden bg-[linear-gradient(180deg,rgba(11,11,11,0.15)_0%,rgba(11,11,11,0.25)_45%,rgba(11,11,11,0.95)_100%)]"
        />
      </div>
      <div aria-hidden="true" className="hidden md:block absolute left-0 top-0 w-[1440px] h-[970px]" style={{ background: DESKTOP_SCRIM }} />

      {/* ---------- Title card ---------- */}
      <div className="relative z-10 h-[580px] flex flex-col items-center justify-end gap-[14px] px-4 pb-[44px] text-center md:h-auto md:block md:static md:m-0 md:p-0">
        <p
          className={`${ANTON} m-0 self-stretch text-[44px] leading-[44px] md:absolute md:left-[11px] md:top-[823px] md:w-[1440px] md:text-[68px] md:leading-[102px] md:whitespace-nowrap`}
        >
          <span className="text-[#F7F1E8] max-md:block">THE WORLD STARES. </span>
          <span className="text-[#E6007E] max-md:block">STARE BACK.</span>
        </p>
        <p
          className={`${INTER} m-0 text-[14px] leading-[20.3px] text-[rgba(247,241,232,0.85)] md:absolute md:left-[12px] md:top-[918px] md:w-[1440px] md:text-[16px] md:leading-[normal] md:whitespace-nowrap`}
        >
          India&apos;s first human safety ecosystem. Tools you&apos;ll actually want to carry.
        </p>

        <div className="self-stretch flex flex-wrap items-center justify-center gap-x-[10px] gap-y-[14px] md:m-0 md:block">
          <Link
            href="/shop"
            aria-label="Shop women's safety products"
            className={`${INTER} relative flex flex-1 items-center justify-center gap-[8px] h-[48px] rounded-[4px] bg-[#E6007E] hover:bg-[#cc0070] text-white text-[15px] leading-[normal] font-bold transition-colors md:absolute md:left-[394px] md:top-[967px] md:w-[214px] md:h-[56px] md:p-0 md:text-[16px]`}
          >
            <span className="md:relative md:-top-[1.5px]">Shop the tools</span>
            <SmallArrow strokeWidth={1.7} className="btn-arrow w-[13.7px] h-[11.7px]" />
          </Link>
          <Link
            href="/nazrapp"
            aria-label="Get the NAZR safety app"
            className={`${INTER} relative flex flex-1 items-center justify-center gap-[8px] h-[48px] rounded-[4px] border border-[#F7F1E8] md:border-[1.2px] md:border-[rgba(247,241,232,0.7)] md:bg-[rgba(0,0,0,0.35)] hover:bg-[rgba(247,241,232,0.12)] text-white md:text-[#F7F1E8] text-[15px] leading-[normal] font-bold transition-colors md:absolute md:left-[622px] md:top-[967px] md:w-[183px] md:h-[56px] md:p-0 md:text-[16px]`}
          >
            <span className="md:relative md:-top-[1.5px]">Get the App</span>
            <SmallArrow strokeWidth={1.7} className="btn-arrow w-[13.7px] h-[11.7px]" />
          </Link>
          <Link
            href="/business"
            aria-label="Campus safety programme for colleges"
            className={`${INTER} group relative inline-flex items-center gap-[8px] py-[6px] w-full justify-center text-[#F7F1E8] text-[15px] leading-[normal] font-bold md:m-0 md:py-0 md:w-auto md:absolute md:left-[829px] md:top-[984px] md:gap-[13px] md:text-[16px]`}
          >
            <span className="relative inline-block pb-[2px] md:pb-0">
              Bring NAZR to your campus
              <span
                aria-hidden="true"
                className="absolute left-0 bottom-0 w-full h-[1.2px] bg-[#F7F1E8] md:bg-[#E6007E] md:top-[24px] md:bottom-auto"
              />
            </span>
            <SmallArrow
              strokeWidth={1.7}
              className="btn-arrow w-[13.7px] h-[11.7px] text-[#EC008C] transition-transform group-hover:translate-x-[3px]"
            />
          </Link>
        </div>
      </div>

      {/* ---------- Divider ---------- */}
      <div aria-hidden="true" className="hidden md:block h-px bg-[rgba(247,241,232,0.14)] md:absolute md:left-[81px] md:top-[1071px] md:w-[1302px]" />

      {/* ---------- Brand column ---------- */}
      <div className="flex flex-col px-4 pt-9 md:m-0 md:p-0 md:absolute md:left-[81px] md:top-[1102px] md:w-[428px]">
        <Link href="/" aria-label="NAZR home" className="block w-fit">
          <Image
            unoptimized
            src="/images/footer/nazr-lockup.svg"
            alt="NAZR"
            width={166}
            height={50}
            className="block w-[142.2px] h-auto md:w-[169px] md:h-[50.6px]"
          />
        </Link>
        <div className="mt-3 flex flex-col md:mt-[14px]">
          <p
            className={`${INTER} m-0 text-[14px] leading-[20.3px] text-[rgba(247,241,232,0.75)] md:text-[15.1px] md:leading-[21px]`}
          >
            The world stares. We give you the tools to stare back.
          </p>

          <p className={`${INTER} m-0 mt-6 text-[11px] leading-[13px] tracking-[0.66px] font-bold text-[#E6007E] md:mt-[21px] md:text-[12px] md:leading-[14.5px] md:tracking-normal`}>
            GET DROPS AND EVENTS
          </p>
        </div>
        {contactError && (
          <p
            role="alert"
            className={`${INTER} m-0 mt-2 text-[12px] leading-[16px] text-[#FF5FB2]`}
          >
            {contactError}
          </p>
        )}
        <form
          onSubmit={handleJoin}
          noValidate
          className="relative mt-[10px] w-full max-w-[428px] h-[50px] md:mt-[12px] rounded-[4px] border border-[rgba(247,241,232,0.25)] bg-[#1B1B1B] md:h-[52px] md:border-[rgba(247,241,232,0.35)] md:bg-[rgba(247,241,232,0.08)] focus-within:border-[rgba(247,241,232,0.7)] transition-colors"
        >
          <label htmlFor="footer-contact" className="sr-only">
            Email or WhatsApp number
          </label>
          <input
            id="footer-contact"
            type="text"
            value={contactInput}
            onChange={(e) => handleContactChange(e.target.value)}
            placeholder={joinStatus === "joined" ? "Thanks, you're on the list." : "Email or WhatsApp number"}
            readOnly={joinStatus === "sending"}
            aria-invalid={!!contactError}
            maxLength={100}
            required
            className={`${INTER} absolute inset-y-0 left-[18px] right-[88px] md:left-[23.5px] md:right-[100px] bg-transparent text-[16px] md:text-[14px] text-[#F7F1E8] placeholder:text-[14px] placeholder:text-[rgba(247,241,232,0.55)] focus:outline-none`}
          />
          <button
            type="submit"
            disabled={joinStatus === "sending"}
            aria-label={joinStatus === "joined" ? "Joined NAZR drops and events" : "Join NAZR drops and events"}
            className={`${INTER} absolute right-[4px] top-[4px] px-[22px] md:px-0 md:right-[4.5px] md:top-[4.5px] md:w-[87px] h-[40px] md:h-[41px] rounded-[4px] bg-[#E6007E] hover:bg-[#cc0070] text-[14px] leading-[normal] font-bold text-white cursor-pointer disabled:cursor-default disabled:opacity-70 transition-colors`}
          >
            {joinStatus === "joined" ? "Joined ✓" : joinStatus === "sending" ? "Joining…" : "Join"}
          </button>
        </form>
        <p role="status" className="sr-only">
          {joinStatus === "joined" ? "Thanks, you're on the list." : ""}
        </p>
        {/* Permission for the channel being typed. On desktop it takes the badges' place, as the footer's height is fixed. */}
        {kind && (
          <label
            className={`${INTER} mt-3 flex w-full max-w-[428px] cursor-pointer items-start gap-[10px] text-[12px] leading-[17px] text-[rgba(247,241,232,0.85)]`}
          >
            <input
              id="footer-consent"
              type="checkbox"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                setContactError(null);
              }}
              className="mt-[1px] size-4 shrink-0 cursor-pointer accent-[#E6007E]"
            />
            <span>
              {kind === "email" ? NOTICES.emailMarketing : NOTICES.whatsappMarketing}{" "}
              <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-[#EC008C]">
                Privacy Policy
              </Link>
            </span>
          </label>
        )}

        {/* Badges */}
        <div className={`mt-6 flex w-full max-w-[428px] items-center gap-3 md:mt-[17px] md:gap-[15px] ${kind ? "md:hidden" : ""}`}>
          <div className="relative shrink-0 w-[86px] h-[44px] rounded-[6px] bg-white md:w-[113px] md:h-[61px] md:bg-[#F5F5F5]">
            <Image
              src="/images/footer/make-in-india.png"
              alt="Make in India"
              fill
              sizes="98px"
              className="object-contain p-[4px] md:p-[4px_7px]"
            />
          </div>
          <div
            className={`${INTER} flex items-center justify-center gap-2 h-[36px] md:flex-1 px-[14px] rounded-full border border-[rgba(247,241,232,0.3)] md:h-[37px] md:border-[rgba(247,241,232,0.35)] md:bg-[rgba(0,0,0,0.25)]`}
          >
            <span className="flex">
              <IndiaFlag />
            </span>
            <span className="text-[11px] md:text-[12px] leading-[normal] font-bold text-[#F7F1E8] whitespace-nowrap">
              PROUDLY MADE IN INDIA
            </span>
          </div>
        </div>
      </div>

      {/* ---------- Link columns ---------- */}
      <div aria-hidden="true" className="md:hidden mx-4 my-6 h-px bg-[rgba(247,241,232,0.12)]" />
      <nav aria-label="Footer" className="px-4 mt-6 grid grid-cols-2 items-start gap-x-4 gap-y-7 md:m-0 md:p-0 md:block">
        {COLUMNS.map((col) => (
          <div key={col.title} className={`min-w-0 md:absolute md:top-[1118px] ${col.x}`}>
            <p className={`${INTER} m-0 text-[11px] leading-[13.3px] tracking-[0.66px] md:text-[12px] md:leading-[14.5px] md:tracking-normal font-bold text-[#E6007E] whitespace-nowrap`}>{col.title}</p>
            <ul className="list-none m-0 p-0 mt-3 flex flex-col gap-3 md:mt-[20.5px] md:gap-[15.3px]">
              {col.links.map((link) => (
                <li key={link.label}>
                  <FooterAnchor
                    href={link.href}
                    className={`${INTER} block text-[14px] leading-[17px] text-[rgba(247,241,232,0.9)] md:text-[15px] md:leading-[18px] hover:text-[#EC008C] transition-colors whitespace-nowrap`}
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
      <div aria-hidden="true" className="mx-4 mt-6 h-px bg-[rgba(247,241,232,0.12)] md:bg-[rgba(247,241,232,0.14)] md:m-0 md:absolute md:left-[81px] md:top-[1389px] md:w-[1302px]" />
      <div className="px-4 mt-6 flex flex-col-reverse gap-3 md:m-0 md:p-0 md:block">
        <p className={`${INTER} m-0 text-[12px] leading-[18px] text-[#BDBDBD] md:absolute md:left-[82px] md:top-[1411px] md:text-[13px] md:leading-[normal] md:whitespace-nowrap`}>
          © 2026 Lumina Hospitality Private Limited · Supreme Business Park, Hiranandani Gardens, Powai, Mumbai 400076
        </p>
        <ul className="list-none m-0 p-0 flex gap-5 md:absolute md:right-[58px] md:top-[1411px] md:gap-[30px]">
          {SOCIALS.map((s) => (
            <li key={s.label}>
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
