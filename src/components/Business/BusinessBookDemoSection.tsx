"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ANTON, INTER } from "@/components/home/shared";
import { validateContact, validateName } from "@/lib/validateContact";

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
  { label: "Safety Products", mobileLabel: "Safety Products" },
  { label: "The NAZR App", mobileLabel: "The NAZR App" },
  { label: "Partner Dashboard", mobileLabel: "Partner Dashboard" },
  { label: "Safety Programmes", mobileLabel: "Programmes" },
  { label: "Workshops and Sessions", mobileLabel: "Workshops" },
  { label: "Not sure yet", mobileLabel: "Not sure yet" },
] as const;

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

  const handleSubmit = async (e: FormEvent) => {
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

    const isDesktop = typeof window === "undefined" || window.innerWidth >= 768;
    if (!orgName.trim() || !orgType || (isDesktop && !city.trim())) {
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
      className="w-full bg-[#F5F5F5] md:bg-[#EFEFEF] text-[#111111] opacity-100 px-[16px] py-[48px] flex items-center justify-center md:w-[1440px] md:min-h-[1211px] md:p-[120px] md:gap-[48px]"
    >
      <div className="w-full md:w-[1200px] md:min-h-[971px] rounded-[16px] md:rounded-[24px] overflow-hidden bg-white shadow-[0_8px_40px_rgba(0,0,0,0.06)] flex flex-col md:flex-row">
        {/* ---------- Left / Top Pink Column ---------- */}
        <div className="w-full md:w-[460px] shrink-0 bg-[#E6007E] md:bg-[#EC008C] text-white py-[28px] px-[20px] md:p-[48px] flex flex-col justify-between gap-[16px] md:gap-10">
          <div className="flex flex-col items-start gap-[16px] md:gap-0">
            <p
              className={`${INTER} m-0 flex items-center gap-3 font-medium md:font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-white`}
            >
              <span aria-hidden="true" className="block w-7 h-[2px] bg-white" />
              BOOK A DEMO
            </p>

            <h2
              id="book-demo-heading"
              className={`${ANTON} m-0 md:mt-5 font-normal text-[40px] leading-[1.05] tracking-[0] uppercase text-white md:text-[64px] md:leading-[68px]`}
            >
              <span className="md:hidden">
                LET&apos;S BUILD YOUR
                <br />
                SAFETY PLAN.
              </span>
              <span className="hidden md:inline">
                LET&apos;S BUILD
                <br />
                YOUR SAFETY
                <br />
                PLAN.
              </span>
            </h2>

            <p
              className={`${INTER} md:hidden m-0 font-[400] text-[14px] leading-[1.55] text-white`}
            >
              Tell us about your organisation. We reply within 2 to 5 working days.
            </p>

            <p
              className={`${INTER} hidden md:block m-0 mt-5 font-[400] text-[15px] leading-[1.6] text-white/90`}
            >
              Tell us a little about your organisation, and we&apos;ll get back to you
              within 2 to 5 working days to set up a call or demo.
            </p>

            <div className="w-full flex flex-col gap-[10px] md:gap-0">
              <p
                className={`${INTER} m-0 md:mt-9 md:mb-4 font-medium md:font-semibold text-[12px] md:text-[11px] leading-[1.2] tracking-[0.14em] uppercase text-white`}
              >
                WHAT HAPPENS NEXT
              </p>

              <ol className={`${INTER} list-none m-0 p-0 flex flex-col gap-[10px] md:gap-3.5`}>
                {[
                  "We review your details",
                  "A short call or demo",
                  "Your tailored proposal",
                ].map((step, index) => (
                  <li key={step} className="flex items-center gap-[12px] md:gap-3.5 text-[14px] font-normal md:font-medium text-white">
                    <span className="inline-flex items-center justify-center w-[28px] h-[28px] rounded-[14px] md:w-[26px] md:h-[26px] md:rounded-full bg-white text-[#E6007E] md:text-[#EC008C] font-semibold md:font-bold text-[14px] md:text-[12px] leading-none shrink-0">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="rounded-[14px] md:rounded-[16px] md:border md:border-white/30 bg-white/15 md:bg-white/10 px-[16px] py-[14px] md:px-5 md:py-4 flex items-center gap-[12px] md:gap-3.5">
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

        {/* ---------- Right / Bottom White Form Panel ---------- */}
        <div className="flex-1 bg-white py-[28px] px-[20px] md:p-[48px] flex flex-col">
          <div className="flex flex-col gap-[4px] mb-[16px] md:mb-6">
            <h3 className={`${INTER} m-0 font-semibold md:font-bold text-[18px] md:text-[22px] leading-[1.3] text-[#111111]`}>
              Your details
            </h3>
            <p className={`${INTER} m-0 text-[12px] leading-[1.5] md:leading-[1.4] text-[#1111117A] md:text-[#8A8A8A]`}>
              Fields marked * are required.
            </p>
          </div>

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
            <form onSubmit={handleSubmit} className={`${INTER} flex flex-col gap-[16px] md:gap-4`} noValidate>
              {/* Row 1: Full name & Work email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px] md:gap-4">
                <label className="flex flex-col gap-[8px] md:gap-1.5">
                  <span className="text-[14px] md:text-[12px] font-medium md:font-semibold leading-[1.4] text-[#111111]">
                    Full name *
                  </span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="h-[48px] md:h-[44px] rounded-[12px] md:rounded-[10px] border border-[#1111111F] md:border-[#E0E0E0] px-[14px] text-[14px] text-[#111111] placeholder:text-[#1111117A] md:placeholder:text-[#9E9E9E] focus:outline-none focus:border-[#EC008C]"
                  />
                </label>

                <label className="flex flex-col gap-[8px] md:gap-1.5">
                  <span className="text-[14px] md:text-[12px] font-medium md:font-semibold leading-[1.4] text-[#111111]">
                    Work email *
                  </span>
                  <input
                    type="email"
                    required
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    placeholder="name@organisation.com"
                    className="h-[48px] md:h-[44px] rounded-[12px] md:rounded-[10px] border border-[#1111111F] md:border-[#E0E0E0] px-[14px] text-[14px] text-[#111111] placeholder:text-[#1111117A] md:placeholder:text-[#9E9E9E] focus:outline-none focus:border-[#EC008C]"
                  />
                </label>
              </div>

              {/* Row 2: Phone & Organisation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px] md:gap-4">
                <label className="flex flex-col gap-[8px] md:gap-1.5">
                  <span className="text-[14px] md:text-[12px] font-medium md:font-semibold leading-[1.4] text-[#111111]">
                    Phone *
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 00000 00000"
                    className="h-[48px] md:h-[44px] rounded-[12px] md:rounded-[10px] border border-[#1111111F] md:border-[#E0E0E0] px-[14px] text-[14px] text-[#111111] placeholder:text-[#1111117A] md:placeholder:text-[#9E9E9E] focus:outline-none focus:border-[#EC008C]"
                  />
                </label>

                <label className="flex flex-col gap-[8px] md:gap-1.5">
                  <span className="text-[14px] md:text-[12px] font-medium md:font-semibold leading-[1.4] text-[#111111]">
                    <span className="md:hidden">Organisation *</span>
                    <span className="hidden md:inline">Organisation name *</span>
                  </span>
                  <input
                    type="text"
                    required
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="Your organisation"
                    className="h-[48px] md:h-[44px] rounded-[12px] md:rounded-[10px] border border-[#1111111F] md:border-[#E0E0E0] px-[14px] text-[14px] text-[#111111] placeholder:text-[#1111117A] md:placeholder:text-[#9E9E9E] focus:outline-none focus:border-[#EC008C]"
                  />
                </label>
              </div>

              {/* WhatsApp Opt-in (Desktop only) */}
              <label className="hidden md:inline-flex items-center gap-2.5 cursor-pointer w-fit">
                <input
                  type="checkbox"
                  checked={whatsappOptIn}
                  onChange={(e) => setWhatsappOptIn(e.target.checked)}
                  className="w-4 h-4 rounded border-[#D0D0D0] accent-[#EC008C] cursor-pointer"
                />
                <span className="text-[12px] text-[#333333]">Contact me on WhatsApp</span>
              </label>

              {/* Row 3: Organisation type & City */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px] md:gap-4">
                <label className="flex flex-col gap-[8px] md:gap-1.5">
                  <span className="text-[14px] md:text-[12px] font-medium md:font-semibold leading-[1.4] text-[#111111]">
                    Organisation type *
                  </span>
                  <div className="relative">
                    <select
                      required
                      value={orgType}
                      onChange={(e) => setOrgType(e.target.value)}
                      className={`w-full h-[48px] md:h-[44px] appearance-none rounded-[12px] md:rounded-[10px] border border-[#1111111F] md:border-[#E0E0E0] bg-white pl-[14px] pr-9 text-[14px] focus:outline-none focus:border-[#EC008C] ${
                        orgType ? "text-[#111111]" : "text-[#1111117A] md:text-[#9E9E9E]"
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

                <label className="hidden md:flex flex-col gap-1.5">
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

              {/* Row 4: Headcount / Number of people & Timeframe */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px] md:gap-4">
                <label className="flex flex-col gap-[8px] md:gap-1.5">
                  <span className="text-[14px] md:text-[12px] font-medium md:font-semibold leading-[1.4] text-[#111111]">
                    <span className="md:hidden">Headcount</span>
                    <span className="hidden md:inline">Number of people</span>
                  </span>
                  <div className="relative">
                    <select
                      value={peopleCount}
                      onChange={(e) => setPeopleCount(e.target.value)}
                      className={`w-full h-[48px] md:h-[44px] appearance-none rounded-[12px] md:rounded-[10px] border border-[#1111111F] md:border-[#E0E0E0] bg-white pl-[14px] pr-9 text-[14px] focus:outline-none focus:border-[#EC008C] ${
                        peopleCount ? "text-[#111111]" : "text-[#1111117A] md:text-[#9E9E9E]"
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

                <label className="hidden md:flex flex-col gap-1.5">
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

              {/* Interests / Interested in Checkbox Pills */}
              <div className="flex flex-col gap-[10px] md:gap-2 md:pt-1">
                <span className="text-[14px] md:text-[12px] font-medium md:font-semibold leading-[1.4] text-[#111111]">
                  <span className="md:hidden">Interests</span>
                  <span className="hidden md:inline">Interested in</span>
                </span>
                <div className="flex flex-wrap gap-[8px]">
                  {INTEREST_OPTIONS.map((option) => {
                    const checked = interests.includes(option.label);
                    return (
                      <label
                        key={option.label}
                        className={`inline-flex items-center gap-[8px] h-[36px] md:h-auto rounded-[999px] border py-[8px] px-[12px] md:px-3.5 text-[12px] leading-[1.5] cursor-pointer transition-colors ${
                          checked
                            ? "border-[#EC008C] bg-[#FFEDF7] text-[#111111] font-medium"
                            : "border-[#1111111F] md:border-[#E0E0E0] bg-white text-[#111111] md:text-[#333333] hover:border-[#EC008C]/50"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleInterest(option.label)}
                          className="w-[14px] h-[14px] rounded-[3px] border-[1.5px] border-[#1111113D] accent-[#EC008C] cursor-pointer"
                        />
                        <span className="md:hidden">{option.mobileLabel}</span>
                        <span className="hidden md:inline">{option.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Notes / Message Textarea */}
              <label className="flex flex-col gap-[8px] md:gap-1.5 md:pt-1">
                <span className="text-[14px] md:text-[12px] font-medium md:font-semibold leading-[1.4] text-[#111111]">
                  <span className="md:hidden">Notes</span>
                  <span className="hidden md:inline">Message</span>
                </span>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what you're looking for."
                  className="h-[100px] md:h-auto rounded-[12px] md:rounded-[10px] border border-[#1111111F] md:border-[#E0E0E0] p-[14px] text-[14px] text-[#111111] placeholder:text-[#1111117A] md:placeholder:text-[#9E9E9E] focus:outline-none focus:border-[#EC008C] resize-y"
                />
              </label>

              {/* Privacy Consent */}
              <label className="inline-flex items-start md:items-center gap-[10px] md:gap-2.5 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={privacyAgreed}
                  onChange={(e) => setPrivacyAgreed(e.target.checked)}
                  className="mt-0.5 md:mt-0 w-[18px] h-[18px] md:w-4 md:h-4 rounded-[4px] border-[1.5px] border-[#1111113D] accent-[#EC008C] cursor-pointer shrink-0"
                />
                <span className="text-[12px] leading-[1.5] text-[#111111] md:text-[#4A4A4A]">
                  I agree to NAZR contacting me about my enquiry.{" "}
                  <Link href="/privacy-policy" className="text-[#111111] md:text-[#EC008C] hover:underline">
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
                className="mt-1 md:mt-2 w-full h-[54px] md:h-[52px] py-[16px] px-[20px] md:p-0 rounded-[4px] md:rounded-[999px] bg-[#E6007E] md:bg-[#EC008C] hover:bg-[#cc0070] disabled:opacity-60 text-white font-semibold text-[18px] md:text-[15px] leading-[1.2] inline-flex items-center justify-center gap-[10px] transition-colors cursor-pointer"
              >
                <span className="md:hidden">
                  {status === "submitting" ? "Submitting..." : "Request a Custom Proposal"}
                </span>
                <span className="hidden md:inline">
                  {status === "submitting" ? "Submitting..." : "Book My Demo"}
                </span>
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
