"use client";

import { useRef, useState, FormEvent } from "react";
import Image from "@/components/ui/ZoomImage";
import Link from "next/link";
import { ANTON, INTER } from "@/components/home/shared";
import { NOTICES } from "@/lib/consentNotices";
import { leadSource, newSubmissionId } from "@/lib/leadSource";
import { submitForm } from "@/lib/submitForm";
import { trackLead } from "@/lib/tracking";
import {
  INTEREST_OPTIONS,
  MAX_FIELD,
  MAX_NOTES,
  ORG_TYPES,
  PEOPLE_RANGES,
  TIMEFRAMES,
  validateBookDemo,
  type BookDemoDetails,
} from "./bookDemoData";

type ErrorField = keyof BookDemoDetails | "privacy" | "form";

const CHECKBOX =
  "appearance-none border-[1.5px] border-[#1111113D] bg-white bg-center bg-no-repeat bg-contain checked:border-[#EC008C] checked:bg-[#EC008C] checked:bg-[url(/images/Business/check-white.svg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC008C] cursor-pointer shrink-0";

function MailIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-[20px] h-[20px] shrink-0" aria-hidden="true">
      <rect x="1.67" y="3.33" width="16.66" height="13.34" rx="1.67" stroke="white" strokeWidth="1.6" />
      <path d="M1.67 5.83L9.14 10.58C9.66 10.91 10.34 10.91 10.86 10.58L18.33 5.83" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className="w-[18px] h-[18px] text-[#666666] pointer-events-none"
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

// Figma: desktop "11 Book a Demo (split card)" 986:46218, mobile "10 Contact Form" 986:45529.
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
  const [errorField, setErrorField] = useState<ErrorField>("form");
  // Set at once, unlike `status`, so two quick taps can't send the request twice.
  const sending = useRef(false);
  // Kept for a retry, and renewed when anything in the form changes.
  const submissionId = useRef<string | null>(null);

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const fail = (field: ErrorField, message: string) => {
    setStatus("error");
    setErrorField(field);
    setErrorMsg(message);
    const el = document.getElementById(`demo-${field}`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    el?.focus({ preventScroll: true });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending.current) return;

    const details = {
      name: fullName.trim(),
      email: workEmail.trim(),
      phone: phone.trim(),
      orgName: orgName.trim(),
      orgType,
      city: city.trim(),
      peopleCount,
      timeframe,
    };
    const problem = validateBookDemo(details);
    if (problem) return fail(problem.field, problem.message);
    if (!privacyAgreed) return fail("privacy", "Please agree to the Privacy Policy before submitting.");

    sending.current = true;
    setStatus("submitting");
    try {
      await submitForm(
        "/api/business-demo",
        {
          ...details,
          whatsappOptIn,
          interests,
          message: message.trim(),
          submissionId: (submissionId.current ??= newSubmissionId()),
          source: leadSource(),
        },
        "We couldn't send your request. Please try again.",
      );
      submissionId.current = null;
      trackLead("business", "b2b");
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorField("form");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      sending.current = false;
    }
  };

  // The error shows under the field it is about, so it is in view on a phone.
  const errorFor = (field: ErrorField) =>
    status === "error" && errorField === field ? (
      <span id="demo-error" role="alert" className="text-[13px] font-medium leading-[1.4] text-[#D90429]">
        {errorMsg}
      </span>
    ) : null;
  const errorProps = (field: ErrorField) => ({
    id: `demo-${field}`,
    "aria-invalid": status === "error" && errorField === field ? true : undefined,
    "aria-describedby": status === "error" && errorField === field ? "demo-error" : undefined,
  });

  return (
    <section
      id="book-a-demo"
      aria-labelledby="book-demo-heading"
      className="w-full bg-[#F5F5F5] text-[#111111] opacity-100 px-[16px] py-12 flex items-center justify-center md:w-[1440px] md:px-[120px] md:py-[120px] md:gap-10"
    >
      <div className="w-full md:w-[1200px] md:min-h-[971px] rounded-[16px] md:rounded-[28px] overflow-hidden bg-white flex flex-col md:flex-row">
        {/* ---------- Left / Top Pink Column ---------- */}
        <div className="w-full md:w-[460px] shrink-0 bg-[#E6007E] md:bg-[#EC008C] text-white py-[28px] px-[20px] md:px-[48px] md:py-[56px] flex flex-col justify-between gap-[16px] md:gap-10">
          <div className="flex flex-col items-center md:items-start">
            <p className="sec-eyebrow sec-dash-mobile text-white">
              BOOK A DEMO
            </p>

            <h2
              id="book-demo-heading"
              className="sec-title text-center md:text-left text-white"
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
              className="sec-sub md:hidden text-center text-white"
            >
              Tell us about your organisation. We reply within 2 to 5 working days.
            </p>

            <p
              className="sec-sub hidden md:block text-white"
            >
              Tell us a little about your organisation, and we&apos;ll get back to you
              within 2 to 5 working days to set up a call or demo.
            </p>

            <div className="mt-4 md:mt-0 w-full flex flex-col gap-[10px] md:gap-0">
              <p
                className={`${INTER} m-0 md:mt-[36px] md:mb-4 font-medium md:font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-white`}
              >
                WHAT HAPPENS NEXT
              </p>

              <ol className={`${INTER} list-none m-0 p-0 flex flex-col gap-[10px] md:gap-4`}>
                {[
                  "We review your details",
                  "A short call or demo",
                  "Your tailored proposal",
                ].map((step, index) => (
                  <li key={step} className="flex items-center gap-[12px] md:gap-3.5 text-[14px] md:text-[16px] leading-[1.5] md:leading-[22px] font-normal text-white">
                    <span className="inline-flex items-center justify-center w-[28px] h-[28px] rounded-[14px] md:w-[32px] md:h-[32px] md:rounded-full bg-white text-[#E6007E] md:text-[#EC008C] font-semibold text-[14px] md:text-[15px] leading-none shrink-0">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="rounded-[14px] bg-[#FFFFFF2E] px-[16px] py-[12px] md:pl-[16px] md:pr-[20px] md:py-[14px] flex items-center gap-[12px]">
            <MailIcon />
            <div className={`${INTER} flex flex-col gap-[2px]`}>
              <span className="text-[12px] leading-[1.5] text-white">Prefer email?</span>
              <a
                href="mailto:partners@nazrco.in"
                className="text-[15px] leading-[1.2] font-semibold text-white hover:underline"
              >
                partners@nazrco.in
              </a>
            </div>
          </div>
        </div>

        {/* ---------- Right / Bottom White Form Panel ---------- */}
        <div className="flex-1 bg-white py-[28px] px-[20px] md:px-[48px] md:pt-[48px] md:pb-[44px] flex flex-col">
          <div className="flex flex-col gap-[4px] md:gap-[6px] mb-[16px] md:mb-[18px] text-center md:text-left">
            <h3 className={`${INTER} m-0 font-semibold md:font-bold text-[18px] md:text-[22px] leading-[1.3] text-[#111111]`}>
              Your details
            </h3>
            <p className={`${INTER} m-0 text-[12px] leading-[1.5] text-[#1111117A] md:text-[#8A8A8A]`}>
              Fields marked * are required.
            </p>
          </div>

          {status === "success" ? (
            <div className="my-auto rounded-[16px] border border-[#EC008C]/40 bg-[#FFEDF7] p-8 flex flex-col items-start gap-3">
              <span className={`${INTER} text-[12px] font-semibold leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}>
                REQUEST RECEIVED
              </span>
              <h4 className={`${ANTON} m-0 text-[32px] leading-[1.1] uppercase text-[#111111]`}>
                WE&apos;LL BE IN TOUCH SOON.
              </h4>
              <p className={`${INTER} m-0 text-[15px] leading-[1.6] text-[#333333]`}>
                Thank you, <span data-private>{fullName}</span>. Our partnerships team will review your details
                and reach out within 2 to 5 working days.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setMessage("");
                  // Permissions are asked again for each enquiry.
                  setWhatsappOptIn(false);
                  setPrivacyAgreed(false);
                }}
                className={`${INTER} mt-2 text-[14px] font-semibold text-[#EC008C] hover:underline cursor-pointer`}
              >
                Submit another enquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              onChange={() => {
                submissionId.current = null;
                if (status === "error") setStatus("idle");
              }}
              className={`${INTER} flex flex-col gap-[16px] md:gap-[18px]`}
              noValidate
            >
              {/* Row 1: Full name & Work email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px] md:gap-4">
                <label className="flex flex-col gap-[8px]">
                  <span className="text-[14px] font-medium leading-[1.4] text-[#111111]">
                    Full name *
                  </span>
                  <input
                    {...errorProps("name")}
                    type="text"
                    required
                    maxLength={MAX_FIELD}
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="h-[48px] rounded-[12px] md:rounded-[10px] border border-[#1111111F] md:border-[#E2E2E2] px-[14px] md:pl-[16px] text-[14px] text-[#111111] placeholder:text-[#1111117A] md:placeholder:text-[#8A8A8A] focus:outline-none focus:border-[#EC008C]"
                  />
                  {errorFor("name")}
                </label>

                <label className="flex flex-col gap-[8px]">
                  <span className="text-[14px] font-medium leading-[1.4] text-[#111111]">
                    Work email *
                  </span>
                  <input
                    {...errorProps("email")}
                    type="email"
                    required
                    maxLength={MAX_FIELD}
                    autoComplete="email"
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    placeholder="name@organisation.com"
                    className="h-[48px] rounded-[12px] md:rounded-[10px] border border-[#1111111F] md:border-[#E2E2E2] px-[14px] md:pl-[16px] text-[14px] text-[#111111] placeholder:text-[#1111117A] md:placeholder:text-[#8A8A8A] focus:outline-none focus:border-[#EC008C]"
                  />
                  {errorFor("email")}
                </label>
              </div>

              {/* Row 2: Phone & Organisation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px] md:gap-4">
                <label className="flex flex-col gap-[8px]">
                  <span className="text-[14px] font-medium leading-[1.4] text-[#111111]">
                    Phone *
                  </span>
                  <input
                    {...errorProps("phone")}
                    type="tel"
                    required
                    maxLength={MAX_FIELD}
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 00000 00000"
                    className="h-[48px] rounded-[12px] md:rounded-[10px] border border-[#1111111F] md:border-[#E2E2E2] px-[14px] md:pl-[16px] text-[14px] text-[#111111] placeholder:text-[#1111117A] md:placeholder:text-[#8A8A8A] focus:outline-none focus:border-[#EC008C]"
                  />
                  {errorFor("phone")}
                </label>

                <label className="flex flex-col gap-[8px]">
                  <span className="text-[14px] font-medium leading-[1.4] text-[#111111]">
                    <span className="md:hidden">Organisation *</span>
                    <span className="hidden md:inline">Organisation name *</span>
                  </span>
                  <input
                    {...errorProps("orgName")}
                    type="text"
                    required
                    maxLength={MAX_FIELD}
                    autoComplete="organization"
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="Your organisation"
                    className="h-[48px] rounded-[12px] md:rounded-[10px] border border-[#1111111F] md:border-[#E2E2E2] px-[14px] md:pl-[16px] text-[14px] text-[#111111] placeholder:text-[#1111117A] md:placeholder:text-[#8A8A8A] focus:outline-none focus:border-[#EC008C]"
                  />
                  {errorFor("orgName")}
                </label>
              </div>

              {/* WhatsApp permission: optional, never pre-ticked */}
              <label className="inline-flex items-center gap-2.5 cursor-pointer w-fit">
                <input
                  type="checkbox"
                  checked={whatsappOptIn}
                  onChange={(e) => setWhatsappOptIn(e.target.checked)}
                  className={`${CHECKBOX} w-[18px] h-[18px] rounded-[4px]`}
                />
                <span className="text-[14px] leading-[1.55] text-[#111111]">{NOTICES.enquiryWhatsapp}</span>
              </label>

              {/* Row 3: Organisation type & City */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px] md:gap-4">
                <label className="flex flex-col gap-[8px]">
                  <span className="text-[14px] font-medium leading-[1.4] text-[#111111]">
                    Organisation type *
                  </span>
                  <div className="relative">
                    <select
                      {...errorProps("orgType")}
                      required
                      value={orgType}
                      onChange={(e) => setOrgType(e.target.value)}
                      className={`w-full h-[48px] appearance-none rounded-[12px] md:rounded-[10px] border border-[#1111111F] md:border-[#E2E2E2] bg-white pl-[14px] md:pl-[16px] pr-9 text-[14px] focus:outline-none focus:border-[#EC008C] ${
                        orgType ? "text-[#111111]" : "text-[#1111117A] md:text-[#8A8A8A]"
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
                  {errorFor("orgType")}
                </label>

                <label className="flex flex-col gap-[8px]">
                  <span className="text-[14px] font-medium leading-[1.4] text-[#111111]">City *</span>
                  <input
                    {...errorProps("city")}
                    type="text"
                    required
                    maxLength={MAX_FIELD}
                    autoComplete="address-level2"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Your city"
                    className="h-[48px] rounded-[12px] md:rounded-[10px] border border-[#1111111F] md:border-[#E2E2E2] px-[14px] md:pl-[16px] text-[14px] text-[#111111] placeholder:text-[#1111117A] md:placeholder:text-[#8A8A8A] focus:outline-none focus:border-[#EC008C]"
                  />
                  {errorFor("city")}
                </label>
              </div>

              {/* Row 4: Headcount / Number of people & Timeframe */}
              <div className="grid grid-cols-1 sm:grid-cols-2 items-end gap-[16px] md:gap-4">
                <label className="flex flex-col gap-[8px]">
                  <span className="text-[14px] font-medium leading-[1.4] text-[#111111]">
                    <span className="md:hidden">Headcount</span>
                    <span className="hidden md:inline">Number of people</span>
                  </span>
                  <div className="relative">
                    <select
                      value={peopleCount}
                      onChange={(e) => setPeopleCount(e.target.value)}
                      className={`w-full h-[48px] appearance-none rounded-[12px] md:rounded-[10px] border border-[#1111111F] md:border-[#E2E2E2] bg-white pl-[14px] md:pl-[16px] pr-9 text-[14px] focus:outline-none focus:border-[#EC008C] ${
                        peopleCount ? "text-[#111111]" : "text-[#1111117A] md:text-[#8A8A8A]"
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

                <label className="flex flex-col gap-[8px]">
                  <span className="text-[14px] font-medium leading-[1.4] text-[#111111]">
                    When are you looking to start?
                  </span>
                  <div className="relative">
                    <select
                      value={timeframe}
                      onChange={(e) => setTimeframe(e.target.value)}
                      className={`w-full h-[48px] appearance-none rounded-[12px] md:rounded-[10px] border border-[#1111111F] md:border-[#E2E2E2] bg-white pl-[14px] md:pl-[16px] pr-9 text-[14px] focus:outline-none focus:border-[#EC008C] ${
                        timeframe ? "text-[#111111]" : "text-[#1111117A] md:text-[#8A8A8A]"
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
              <div className="flex flex-col gap-[10px] md:pt-[3px]">
                <span className="text-[14px] font-medium leading-[1.4] text-[#111111]">
                  <span className="md:hidden">Interests</span>
                  <span className="hidden md:inline">Interested in</span>
                </span>
                <div className="flex flex-wrap gap-[8px]">
                  {INTEREST_OPTIONS.map((option) => {
                    const checked = interests.includes(option.label);
                    return (
                      <label
                        key={option.label}
                        className={`inline-flex items-center gap-[8px] h-[36px] md:h-auto rounded-[999px] border py-[8px] px-[12px] md:pr-3.5 text-[12px] md:text-[14px] leading-[1.5] md:leading-[1.55] cursor-pointer transition-colors ${
                          checked
                            ? "border-[#EC008C] bg-[#FFEDF7] text-[#111111] font-medium"
                            : "border-[#1111111F] md:border-[#E2E2E2] bg-white text-[#111111] hover:border-[#EC008C]/50"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleInterest(option.label)}
                          className={`${CHECKBOX} w-[14px] h-[14px] md:w-4 md:h-4 rounded-[3px] md:rounded-[4px]`}
                        />
                        <span className="md:hidden">{option.mobileLabel}</span>
                        <span className="hidden md:inline">{option.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Notes / Message Textarea */}
              <label className="flex flex-col gap-[8px]">
                <span className="text-[14px] font-medium leading-[1.4] text-[#111111]">
                  <span className="md:hidden">Notes</span>
                  <span className="hidden md:inline">Message</span>
                </span>
                <textarea
                  rows={4}
                  maxLength={MAX_NOTES}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what you're looking for."
                  ref={(el) => {
                    // The desktop design has room for the longer prompt.
                    if (el && window.matchMedia("(min-width: 768px)").matches) {
                      el.placeholder = "Tell us what you're looking for, or anything we should know.";
                    }
                  }}
                  className="h-[100px] md:h-[120px] rounded-[12px] md:rounded-[10px] border border-[#1111111F] md:border-[#E2E2E2] p-[14px] md:px-4 text-[14px] leading-[1.55] text-[#111111] placeholder:text-[#1111117A] md:placeholder:text-[#8A8A8A] focus:outline-none focus:border-[#EC008C] resize-y"
                />
              </label>

              {/* Privacy Consent */}
              <label className="inline-flex items-center gap-[10px] cursor-pointer">
                <input
                  {...errorProps("privacy")}
                  type="checkbox"
                  checked={privacyAgreed}
                  onChange={(e) => setPrivacyAgreed(e.target.checked)}
                  className={`${CHECKBOX} w-[18px] h-[18px] rounded-[4px]`}
                />
                <span className="text-[12px] md:text-[14px] leading-[1.5] md:leading-[1.55] text-[#111111]">
                  {NOTICES.enquiryContact}{" "}
                  <Link href="/privacy-policy" className="text-[#111111] md:text-[#EC008C] hover:underline underline-offset-2">
                    Privacy Policy
                  </Link>{" "}
                  *
                </span>
              </label>

              {errorFor("privacy")}
              {errorFor("form")}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-1 md:mt-0 w-full h-[54px] md:h-[50px] py-[16px] px-[20px] md:p-0 rounded-[4px] bg-[#E6007E] md:bg-[#EC008C] hover:bg-[#cc0070] disabled:opacity-60 text-white font-semibold text-[18px] md:text-[15px] leading-[1.2] inline-flex items-center justify-center gap-[10px] transition-colors cursor-pointer"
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
