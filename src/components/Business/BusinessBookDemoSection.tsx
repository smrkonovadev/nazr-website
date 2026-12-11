"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ANTON, INTER } from "@/components/home/shared";
import { validateContact, validateName } from "@/lib/validateContact";
import { MOBILE_ASSETS, MobileArrow, MobileEyebrow } from "./BusinessMobile";

const ORG_TYPES = [
  "Colleges & Universities",
  "Corporates & Offices",
  "Hotels, Hostels & Resorts",
  "Bars, Clubs & Restaurants",
  "Events, Festivals & Concerts",
  "Gyms & Fitness Studios",
  "Brands, Clubs & Communities",
  "Something else",
] as const;

const PEOPLE_RANGES = [
  "Under 100",
  "100 – 500",
  "500 – 2,000",
  "2,000 – 10,000",
  "10,000+",
] as const;

const TIMEFRAMES = [
  "Immediately",
  "Within 1 month",
  "Within 3 months",
  "Next semester / quarter",
  "Just exploring",
] as const;

const INTEREST_OPTIONS = [
  "Safety Products",
  "The NAZR App",
  "Partner Dashboard",
  "Safety Programmes",
  "Workshops and Sessions",
  "Not sure yet",
] as const;

// Mobile "Interests" chips (Figma 426:16431); values map onto INTEREST_OPTIONS so both forms send the same data.
const MOBILE_INTERESTS: { label: string; value: (typeof INTEREST_OPTIONS)[number] }[] = [
  { label: "Safety Products", value: "Safety Products" },
  { label: "The NAZR App", value: "The NAZR App" },
  { label: "Partner Dashboard", value: "Partner Dashboard" },
  { label: "Programmes", value: "Safety Programmes" },
  { label: "Workshops", value: "Workshops and Sessions" },
  { label: "Not sure yet", value: "Not sure yet" },
];

const MOBILE_FIELD =
  "h-12 w-full rounded-[12px] border border-[#111111]/12 bg-white px-3.5 text-[14px] leading-[1.55] text-[#111111] placeholder:text-[#111111]/48 focus:outline-none focus:border-[#E6007E]";

// Figma "Box": 1.5px outlined square; filled pink with a white tick once checked (the checked state is not drawn in Figma).
function MobileCheckBox({ checked, sizeClass }: { checked: boolean; sizeClass: string }) {
  return (
    <span
      aria-hidden="true"
      className={`flex items-center justify-center shrink-0 border-[1.5px] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#E6007E] ${sizeClass} ${
        checked ? "border-[#E6007E] bg-[#E6007E]" : "border-[#111111]/24 bg-white"
      }`}
    >
      {checked && (
        <svg viewBox="0 0 12 12" fill="none" className="w-[75%] h-[75%]">
          <path d="M2.5 6.2L5 8.5L9.5 3.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-[20px] h-[20px] shrink-0" aria-hidden="true">
      <rect x="2" y="4" width="16" height="12" rx="2" stroke="white" strokeWidth="1.6" />
      <path d="M2.5 5.5L10 11L17.5 5.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className="w-4 h-4 text-[#666666] pointer-events-none"
      aria-hidden="true"
    >
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BusinessBookDemoSection() {
  const [fullName, setFullName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [orgName, setOrgName] = useState("");
  const [whatsappOptIn, setWhatsappOptIn] = useState(false);
  const [orgType, setOrgType] = useState("");
  const [city, setCity] = useState("");
  const [peopleCount, setPeopleCount] = useState("");
  const [timeframe, setTimeframe] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [privacyAgreed, setPrivacyAgreed] = useState(false);

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  // The mobile form (Figma 426:16397) has no City field, so it is only required on desktop.
  const handleSubmit = async (e: FormEvent, requireCity = true) => {
    e.preventDefault();
    setErrorMsg("");

    const nameErr = validateName(fullName);
    if (nameErr) {
      setStatus("error");
      setErrorMsg(nameErr);
      return;
    }

    const emailErr = validateContact(workEmail);
    if (emailErr || !workEmail.includes("@")) {
      setStatus("error");
      setErrorMsg("Please enter a valid work email address.");
      return;
    }

    const phoneErr = validateContact(phone);
    if (phoneErr) {
      setStatus("error");
      setErrorMsg(phoneErr);
      return;
    }

    if (!orgName.trim() || !orgType || (requireCity && !city.trim())) {
      setStatus("error");
      setErrorMsg("Please complete all required fields marked with *.");
      return;
    }

    if (!privacyAgreed) {
      setStatus("error");
      setErrorMsg("Please agree to the Privacy Policy before submitting.");
      return;
    }

    setStatus("submitting");

    const formattedMessage = [
      `Business Demo Request`,
      `Organisation: ${orgName.trim()}`,
      `Organisation Type: ${orgType}`,
      `City: ${city.trim() || "Not specified"}`,
      `Phone: ${phone.trim()} (WhatsApp: ${whatsappOptIn ? "Yes" : "No"})`,
      `Number of People: ${peopleCount || "Not specified"}`,
      `Target Start Timeframe: ${timeframe || "Not specified"}`,
      `Interested In: ${interests.length > 0 ? interests.join(", ") : "Not specified"}`,
      `Message: ${message.trim() || "No additional notes"}`,
    ].join("\n");

    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fullName.trim(),
          email: workEmail.trim(),
          message: formattedMessage,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Unable to submit request right now.");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <section
      id="book-demo"
      aria-labelledby="book-demo-heading"
      className="w-full bg-[#F5F5F5] md:bg-[#EFEFEF] text-[#111111] opacity-100 px-4 py-12 flex items-center justify-center md:w-[1440px] md:min-h-[1211px] md:p-[120px] md:gap-[48px]"
    >
      {/* ---------- Mobile (Figma "10 Contact Form", node 426:16369) ---------- */}
      <div className={`${INTER} md:hidden w-full flex flex-col overflow-hidden rounded-[16px] bg-white`}>
        <div className="flex flex-col gap-4 bg-[#E6007E] px-5 py-7 text-white">
          <MobileEyebrow light>Book a Demo</MobileEyebrow>
          <h2 className={`${ANTON} m-0 text-[40px] leading-[1.05] uppercase text-white`}>
            Let&apos;s build your safety plan.
          </h2>
          <p className="m-0 text-[14px] leading-[1.55] text-white">
            Tell us about your organisation. We reply within 2 to 5 working days.
          </p>
          <div className="flex flex-col gap-2.5">
            <p className="m-0 font-medium text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-white">
              What happens next
            </p>
            <ol className="list-none m-0 p-0 flex flex-col gap-2.5">
              {["We review your details", "A short call or demo", "Your tailored proposal"].map((step, index) => (
                <li key={step} className="flex items-center gap-3 text-[14px] leading-[1.5] text-white">
                  <span className="flex items-center justify-center w-7 h-7 shrink-0 rounded-full bg-white font-semibold text-[14px] leading-none text-[#E6007E]">
                    {index + 1}
                  </span>
                  <span className="flex-1 min-w-0">{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex items-center gap-3 rounded-[14px] bg-white/18 px-4 py-3">
            <Image src={`${MOBILE_ASSETS}/icon-mail.svg`} alt="" width={20} height={20} className="w-5 h-5 shrink-0" />
            <div className="flex-1 min-w-0 flex flex-col gap-0.5 text-white">
              <span className="text-[12px] leading-[1.5]">Prefer email?</span>
              <a href="mailto:partners@nazrco.in" className="font-semibold text-[15px] leading-[1.2] hover:underline">
                partners@nazrco.in
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 px-5 py-7">
          <div className="flex flex-col gap-1">
            <h3 className="m-0 font-semibold text-[18px] leading-[1.3] text-[#111111]">Your details</h3>
            <p className="m-0 text-[12px] leading-[1.5] text-[#111111]/48">Fields marked * are required.</p>
          </div>

          {status === "success" ? (
            <div className="rounded-[14px] border border-[#E6007E]/40 bg-[#FFEDF7] p-5 flex flex-col items-start gap-3">
              <span className="font-medium text-[12px] tracking-[0.14em] uppercase text-[#E6007E]">Request received</span>
              <h4 className={`${ANTON} m-0 text-[28px] leading-[1.1] uppercase text-[#111111]`}>
                We&apos;ll be in touch soon.
              </h4>
              <p className="m-0 text-[14px] leading-[1.55] text-[#333333]">
                Thank you, {fullName}. Our partnerships team will review your details and reach out within 2 to
                5 working days.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setMessage("");
                }}
                className="text-[14px] font-semibold text-[#E6007E] hover:underline cursor-pointer"
              >
                Submit another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={(e) => handleSubmit(e, false)} className="flex flex-col gap-4" noValidate>
              <label className="flex flex-col gap-2">
                <span className="font-medium text-[14px] leading-[1.4] text-[#111111]">Full name *</span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className={MOBILE_FIELD}
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="font-medium text-[14px] leading-[1.4] text-[#111111]">Work email *</span>
                <input
                  type="email"
                  required
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  placeholder="name@organisation.com"
                  className={MOBILE_FIELD}
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="font-medium text-[14px] leading-[1.4] text-[#111111]">Phone *</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 00000 00000"
                  className={MOBILE_FIELD}
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="font-medium text-[14px] leading-[1.4] text-[#111111]">Organisation *</span>
                <input
                  type="text"
                  required
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  placeholder="Your organisation"
                  className={MOBILE_FIELD}
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="font-medium text-[14px] leading-[1.4] text-[#111111]">Organisation type *</span>
                <span className="relative block">
                  <select
                    required
                    value={orgType}
                    onChange={(e) => setOrgType(e.target.value)}
                    className={`${MOBILE_FIELD} appearance-none pr-10 ${orgType ? "" : "text-[#111111]/48"}`}
                  >
                    <option value="">Select organisation type</option>
                    {ORG_TYPES.map((t) => (
                      <option key={t} value={t} className="text-[#111111]">
                        {t}
                      </option>
                    ))}
                  </select>
                  <Image
                    src={`${MOBILE_ASSETS}/icon-chev.svg`}
                    alt=""
                    width={18}
                    height={18}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] pointer-events-none"
                  />
                </span>
              </label>
              <label className="flex flex-col gap-2">
                <span className="font-medium text-[14px] leading-[1.4] text-[#111111]">Headcount</span>
                <span className="relative block">
                  <select
                    value={peopleCount}
                    onChange={(e) => setPeopleCount(e.target.value)}
                    className={`${MOBILE_FIELD} appearance-none pr-10 ${peopleCount ? "" : "text-[#111111]/48"}`}
                  >
                    <option value="">Select a range</option>
                    {PEOPLE_RANGES.map((r) => (
                      <option key={r} value={r} className="text-[#111111]">
                        {r}
                      </option>
                    ))}
                  </select>
                  <Image
                    src={`${MOBILE_ASSETS}/icon-chev.svg`}
                    alt=""
                    width={18}
                    height={18}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] pointer-events-none"
                  />
                </span>
              </label>

              <div role="group" aria-labelledby="book-demo-interests-mobile" className="flex flex-col gap-2.5">
                <span id="book-demo-interests-mobile" className="font-medium text-[14px] leading-[1.4] text-[#111111]">
                  Interests
                </span>
                <div className="flex flex-wrap gap-2">
                  {MOBILE_INTERESTS.map((option) => {
                    const checked = interests.includes(option.value);
                    return (
                      <label
                        key={option.value}
                        className={`inline-flex items-center gap-2 rounded-[999px] border px-3 py-2 text-[12px] leading-[1.5] text-[#111111] cursor-pointer transition-colors ${
                          checked ? "border-[#E6007E] bg-[#FFEDF7]" : "border-[#111111]/12"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleInterest(option.value)}
                          className="peer sr-only"
                        />
                        <MobileCheckBox checked={checked} sizeClass="w-3.5 h-3.5 rounded-[3px]" />
                        <span className="whitespace-nowrap">{option.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <label className="flex flex-col gap-2">
                <span className="font-medium text-[14px] leading-[1.4] text-[#111111]">Notes</span>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what you're looking for."
                  className="h-[100px] w-full rounded-[12px] border border-[#111111]/12 bg-white p-3.5 text-[14px] leading-[1.55] text-[#111111] placeholder:text-[#111111]/48 focus:outline-none focus:border-[#E6007E] resize-none"
                />
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={privacyAgreed}
                  onChange={(e) => setPrivacyAgreed(e.target.checked)}
                  className="peer sr-only"
                />
                <MobileCheckBox checked={privacyAgreed} sizeClass="w-[18px] h-[18px] rounded-[4px]" />
                <span className="flex-1 min-w-0 text-[12px] leading-[1.5] text-[#111111]">
                  I agree to NAZR contacting me about my enquiry.{" "}
                  <Link href="/privacy-policy" className="hover:underline">
                    Privacy Policy
                  </Link>{" "}
                  *
                </span>
              </label>

              {status === "error" && errorMsg && (
                <p role="alert" className="m-0 text-[13px] font-medium text-[#D90429]">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="flex w-full items-center justify-center gap-[11px] rounded-[4px] bg-[#E6007E] hover:bg-[#cc0070] disabled:opacity-60 px-5 py-4 font-semibold text-[18px] leading-[1.2] text-white transition-colors cursor-pointer"
              >
                {status === "submitting" ? "Submitting..." : "Request a Custom Proposal"}
                <MobileArrow />
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="max-md:hidden w-full md:w-[1200px] md:min-h-[971px] rounded-[24px] overflow-hidden bg-white shadow-[0_8px_40px_rgba(0,0,0,0.06)] flex flex-col md:flex-row">
        {/* ---------- Left Pink Column ---------- */}
        <div className="w-full md:w-[460px] shrink-0 bg-[#EC008C] text-white p-7 md:p-[48px] flex flex-col justify-between gap-10">
          <div className="flex flex-col items-start">
            <p
              className={`${INTER} m-0 flex items-center gap-3 font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-white`}
            >
              <span aria-hidden="true" className="block w-7 h-[2px] bg-white" />
              BOOK A DEMO
            </p>

            <h2
              id="book-demo-heading"
              className={`${ANTON} m-0 mt-5 font-normal text-[44px] leading-[1.06] tracking-[0] uppercase text-white md:text-[64px] md:leading-[68px]`}
            >
              LET&apos;S BUILD
              <br />
              YOUR SAFETY
              <br />
              PLAN.
            </h2>

            <p
              className={`${INTER} m-0 mt-5 font-normal text-[15px] leading-[1.6] text-white/90`}
            >
              Tell us a little about your organisation, and we&apos;ll get back to you
              within 2 to 5 working days to set up a call or demo.
            </p>

            <p
              className={`${INTER} m-0 mt-9 mb-4 font-semibold text-[11px] leading-[1.2] tracking-[0.14em] uppercase text-white`}
            >
              WHAT HAPPENS NEXT
            </p>

            <ol className={`${INTER} list-none m-0 p-0 flex flex-col gap-3.5`}>
              {[
                "We review your details",
                "A short call or demo",
                "Your tailored proposal",
              ].map((step, index) => (
                <li key={step} className="flex items-center gap-3.5 text-[14px] font-medium text-white">
                  <span className="inline-flex items-center justify-center w-[26px] h-[26px] rounded-full bg-white text-[#EC008C] font-bold text-[12px] shrink-0">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-[16px] border border-white/30 bg-white/10 px-5 py-4 flex items-center gap-3.5">
            <MailIcon />
            <div className={`${INTER} flex flex-col`}>
              <span className="text-[12px] leading-[1.4] text-white/85">Prefer email?</span>
              <a
                href="mailto:partners@nazrco.in"
                className="text-[14px] leading-[1.4] font-bold text-white hover:underline"
              >
                partners@nazrco.in
              </a>
            </div>
          </div>
        </div>

        {/* ---------- Right White Form Panel ---------- */}
        <div className="flex-1 bg-white p-6 md:p-[48px] flex flex-col">
          <h3 className={`${INTER} m-0 font-bold text-[22px] leading-[1.3] text-[#111111]`}>
            Your details
          </h3>
          <p className={`${INTER} m-0 mt-1 mb-6 text-[12px] leading-[1.4] text-[#8A8A8A]`}>
            Fields marked * are required.
          </p>

          {status === "success" ? (
            <div className="my-auto rounded-[16px] border border-[#EC008C]/40 bg-[#FFEDF7] p-8 flex flex-col items-start gap-3">
              <span className={`${INTER} font-semibold text-[12px] tracking-[0.14em] uppercase text-[#EC008C]`}>
                REQUEST RECEIVED
              </span>
              <h4 className={`${ANTON} m-0 text-[32px] leading-[1.1] uppercase text-[#111111]`}>
                WE&apos;LL BE IN TOUCH SOON.
              </h4>
              <p className={`${INTER} m-0 text-[15px] leading-[1.6] text-[#333333]`}>
                Thank you, {fullName}. Our partnerships team will review your details
                and reach out within 2 to 5 working days.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setMessage("");
                }}
                className={`${INTER} mt-2 text-[14px] font-semibold text-[#EC008C] hover:underline cursor-pointer`}
              >
                Submit another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={`${INTER} flex flex-col gap-4`} noValidate>
              {/* Row 1: Full name & Work email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-semibold text-[#111111]">
                    Full name *
                  </span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="h-[44px] rounded-[10px] border border-[#E0E0E0] px-3.5 text-[14px] text-[#111111] placeholder:text-[#9E9E9E] focus:outline-none focus:border-[#EC008C]"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-semibold text-[#111111]">
                    Work email *
                  </span>
                  <input
                    type="email"
                    required
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    placeholder="name@organisation.com"
                    className="h-[44px] rounded-[10px] border border-[#E0E0E0] px-3.5 text-[14px] text-[#111111] placeholder:text-[#9E9E9E] focus:outline-none focus:border-[#EC008C]"
                  />
                </label>
              </div>

              {/* Row 2: Phone & Organisation name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-semibold text-[#111111]">Phone *</span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 00000 00000"
                    className="h-[44px] rounded-[10px] border border-[#E0E0E0] px-3.5 text-[14px] text-[#111111] placeholder:text-[#9E9E9E] focus:outline-none focus:border-[#EC008C]"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-semibold text-[#111111]">
                    Organisation name *
                  </span>
                  <input
                    type="text"
                    required
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="Your organisation"
                    className="h-[44px] rounded-[10px] border border-[#E0E0E0] px-3.5 text-[14px] text-[#111111] placeholder:text-[#9E9E9E] focus:outline-none focus:border-[#EC008C]"
                  />
                </label>
              </div>

              {/* WhatsApp Opt-in */}
              <label className="inline-flex items-center gap-2.5 cursor-pointer w-fit">
                <input
                  type="checkbox"
                  checked={whatsappOptIn}
                  onChange={(e) => setWhatsappOptIn(e.target.checked)}
                  className="w-4 h-4 rounded border-[#D0D0D0] accent-[#EC008C] cursor-pointer"
                />
                <span className="text-[12px] text-[#333333]">Contact me on WhatsApp</span>
              </label>

              {/* Row 3: Organisation type & City */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-semibold text-[#111111]">
                    Organisation type *
                  </span>
                  <div className="relative">
                    <select
                      required
                      value={orgType}
                      onChange={(e) => setOrgType(e.target.value)}
                      className={`w-full h-[44px] appearance-none rounded-[10px] border border-[#E0E0E0] bg-white pl-3.5 pr-9 text-[14px] focus:outline-none focus:border-[#EC008C] ${
                        orgType ? "text-[#111111]" : "text-[#9E9E9E]"
                      }`}
                    >
                      <option value="">Select organisation type</option>
                      {ORG_TYPES.map((t) => (
                        <option key={t} value={t} className="text-[#111111]">
                          {t}
                        </option>
                      ))}
                    </select>
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <ChevronDownIcon />
                    </span>
                  </div>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-semibold text-[#111111]">City *</span>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Your city"
                    className="h-[44px] rounded-[10px] border border-[#E0E0E0] px-3.5 text-[14px] text-[#111111] placeholder:text-[#9E9E9E] focus:outline-none focus:border-[#EC008C]"
                  />
                </label>
              </div>

              {/* Row 4: Number of people & Timeframe */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-semibold text-[#111111]">
                    Number of people
                  </span>
                  <div className="relative">
                    <select
                      value={peopleCount}
                      onChange={(e) => setPeopleCount(e.target.value)}
                      className={`w-full h-[44px] appearance-none rounded-[10px] border border-[#E0E0E0] bg-white pl-3.5 pr-9 text-[14px] focus:outline-none focus:border-[#EC008C] ${
                        peopleCount ? "text-[#111111]" : "text-[#9E9E9E]"
                      }`}
                    >
                      <option value="">Select a range</option>
                      {PEOPLE_RANGES.map((r) => (
                        <option key={r} value={r} className="text-[#111111]">
                          {r}
                        </option>
                      ))}
                    </select>
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <ChevronDownIcon />
                    </span>
                  </div>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-semibold text-[#111111]">
                    When are you looking to start?
                  </span>
                  <div className="relative">
                    <select
                      value={timeframe}
                      onChange={(e) => setTimeframe(e.target.value)}
                      className={`w-full h-[44px] appearance-none rounded-[10px] border border-[#E0E0E0] bg-white pl-3.5 pr-9 text-[14px] focus:outline-none focus:border-[#EC008C] ${
                        timeframe ? "text-[#111111]" : "text-[#9E9E9E]"
                      }`}
                    >
                      <option value="">Select a timeframe</option>
                      {TIMEFRAMES.map((tf) => (
                        <option key={tf} value={tf} className="text-[#111111]">
                          {tf}
                        </option>
                      ))}
                    </select>
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <ChevronDownIcon />
                    </span>
                  </div>
                </label>
              </div>

              {/* Interested In Checkbox Pills */}
              <div className="flex flex-col gap-2 pt-1">
                <span className="text-[12px] font-semibold text-[#111111]">Interested in</span>
                <div className="flex flex-wrap gap-2">
                  {INTEREST_OPTIONS.map((option) => {
                    const checked = interests.includes(option);
                    return (
                      <label
                        key={option}
                        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12px] cursor-pointer transition-colors ${
                          checked
                            ? "border-[#EC008C] bg-[#FFEDF7] text-[#111111] font-medium"
                            : "border-[#E0E0E0] bg-white text-[#333333] hover:border-[#EC008C]/50"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleInterest(option)}
                          className="w-3.5 h-3.5 rounded border-[#D0D0D0] accent-[#EC008C] cursor-pointer"
                        />
                        <span>{option}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Message Textarea */}
              <label className="flex flex-col gap-1.5 pt-1">
                <span className="text-[12px] font-semibold text-[#111111]">Message</span>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what you're looking for, or anything we should know."
                  className="rounded-[10px] border border-[#E0E0E0] p-3.5 text-[14px] text-[#111111] placeholder:text-[#9E9E9E] focus:outline-none focus:border-[#EC008C] resize-y"
                />
              </label>

              {/* Privacy Consent */}
              <label className="inline-flex items-center gap-2.5 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={privacyAgreed}
                  onChange={(e) => setPrivacyAgreed(e.target.checked)}
                  className="w-4 h-4 rounded border-[#D0D0D0] accent-[#EC008C] cursor-pointer shrink-0"
                />
                <span className="text-[12px] text-[#4A4A4A]">
                  I agree to NAZR contacting me about my enquiry.{" "}
                  <Link href="/privacy-policy" className="text-[#EC008C] hover:underline">
                    Privacy Policy
                  </Link>{" "}
                  *
                </span>
              </label>

              {status === "error" && errorMsg && (
                <p role="alert" className="m-0 text-[13px] font-medium text-[#D90429]">
                  {errorMsg}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-2 w-full h-[52px] rounded-[999px] bg-[#EC008C] hover:bg-[#cc0070] disabled:opacity-60 text-white font-semibold text-[15px] leading-[1.2] inline-flex items-center justify-center gap-[10px] transition-colors cursor-pointer"
              >
                <span>{status === "submitting" ? "Submitting..." : "Book My Demo"}</span>
                <Image
                  src="/images/Business/ArrowRight.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="w-[16px] h-[16px] shrink-0"
                />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
