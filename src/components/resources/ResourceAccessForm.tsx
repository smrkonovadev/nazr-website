"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { ORG_RESOURCES, ORG_TYPES } from "./resourcesData";
import { Arrow, INTER } from "./ui";
import { leadSource, newSubmissionId } from "@/lib/leadSource";
import { submitForm } from "@/lib/submitForm";
import { trackLead } from "@/lib/tracking";

// The "Get your safety resources" card from "06 Resources for Organisations" (Figma desktop 1022:48857, the md:
// classes; mobile 1022:48884, the base classes), shown inside ResourceAccessPanel. Sending it unlocks that
// article for the session.

const LABEL = `${INTER} text-[14px] leading-[17px] font-medium text-[#111111] md:leading-[1.4]`;
// Text colour and right padding are set per control (inputs, and selects with or without a choice).
const CONTROL = `${INTER} h-[47px] w-full rounded-[8px] border border-[#111111]/[0.12] bg-white pl-4 text-[14px] leading-normal outline-none placeholder:text-[#111111]/[0.48] focus:border-[#E6007E] md:h-12 md:rounded-[10px] md:border-[#E2E2E2] md:leading-[1.55] md:placeholder:text-[#8A8A8A]`;
const INPUT = `${CONTROL} pr-[14px] text-[#111111]`;
const SUBMIT = `${INTER} group inline-flex h-[50px] w-full items-center justify-center gap-[10px] rounded-[4px] bg-[#E6007E] px-6 text-[18px] leading-none font-semibold text-white transition-colors hover:bg-[#C4006B] disabled:opacity-60 md:h-auto md:py-4 md:pr-6 md:pl-7 md:text-[15px] md:leading-[1.2]`;

export const unlockKey = (slug: string) => `nazr-resource-access:${slug}`;

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex min-w-0 flex-col gap-2">
      <span className={LABEL}>{label}</span>
      {children}
    </label>
  );
}

function Select({
  name,
  placeholder,
  options,
  required,
  value,
  onChange,
}: {
  name: string;
  placeholder: string;
  options: string[];
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <span className="relative block">
      <select
        name={name}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${CONTROL} cursor-pointer appearance-none pr-10 ${value ? "text-[#111111]" : "text-[#111111]/[0.48] md:text-[#8A8A8A]"}`}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="text-[#111111]">
            {o}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        size={18}
        strokeWidth={2}
        className="pointer-events-none absolute top-1/2 right-[14px] -translate-y-1/2 text-[#111111]/[0.64] md:text-[#5C5C5C]"
      />
    </span>
  );
}

export function ResourceAccessForm({
  slug,
  topic,
  title,
  headingId,
  headingAs: Heading = "h2",
  nameInputId,
  autoFocus = false,
  onSuccess,
}: {
  slug: string;
  topic: string;
  title: string;
  headingId?: string;
  headingAs?: "h2" | "h3";
  nameInputId?: string;
  autoFocus?: boolean;
  onSuccess: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [orgType, setOrgType] = useState("");
  const [resource, setResource] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  // Kept for a retry, and renewed when anything in the form changes.
  const submissionId = useRef<string | null>(null);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");
    try {
      await submitForm(
        "/api/resources-request",
        {
          name: name.trim(),
          email: email.trim(),
          org: org.trim(),
          orgType,
          // "Resource of interest" is optional; without a pick the request names the article.
          resource: resource || `${topic.toUpperCase()}: ${title}`,
          articleSlug: slug,
          category: topic,
          submissionId: (submissionId.current ??= newSubmissionId()),
          source: leadSource(),
        },
        "We couldn't send your request. Please try again.",
      );
      try {
        sessionStorage.setItem(unlockKey(slug), "unlocked");
      } catch {
        // Private mode can block storage; the article still opens for this visit.
      }
      trackLead("resources", "b2b", { resource: slug });
      setStatus("sent");
      onSuccess();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="flex w-full flex-col gap-[14px] rounded-[16px] bg-white p-5 md:gap-4 md:rounded-[24px] md:px-10 md:pt-10 md:pb-9">
      <Heading id={headingId} className={`${INTER} m-0 text-[length:min(20px,5.05vw)] leading-[24px] font-semibold uppercase text-[#111111] md:text-[22px] md:leading-[1.3] md:font-bold`}>
        Get your safety resources
      </Heading>
      {status === "sent" ? (
        <p role="status" className={`${INTER} m-0 text-[14px] leading-[1.5] text-[#111111]/[0.64] md:text-[16px] md:leading-[22px]`}>
          Thank you. We have your request and will reply to {email.trim()}. Opening your article…
        </p>
      ) : (
        <form
          onSubmit={submit}
          onChange={() => {
            submissionId.current = null;
          }}
          className="flex flex-col gap-[14px] md:gap-4"
        >
          <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2 md:gap-4">
            <Field label="Full name *">
              <input
                id={nameInputId}
                name="name"
                required
                autoFocus={autoFocus}
                autoComplete="name"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={INPUT}
              />
            </Field>
            <Field label="Work email *">
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="name@organisation.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={INPUT}
              />
            </Field>
            <Field label="Organisation name *">
              <input
                name="organisation"
                required
                autoComplete="organization"
                placeholder="Your organisation"
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                className={INPUT}
              />
            </Field>
            <Field label="Organisation type *">
              <Select
                name="organisationType"
                required
                placeholder="College, company, institution"
                options={ORG_TYPES}
                value={orgType}
                onChange={setOrgType}
              />
            </Field>
          </div>
          <Field label="Resource of interest">
            <Select name="resource" placeholder="Select a resource" options={ORG_RESOURCES} value={resource} onChange={setResource} />
          </Field>
          {status === "error" && (
            <p role="alert" className={`${INTER} m-0 text-[14px] leading-[1.4] text-[#C4006B]`}>
              {error}
            </p>
          )}
          <button type="submit" disabled={status === "sending"} className={SUBMIT}>
            {status === "sending" ? "Sending…" : "Get Resources"}
            <Arrow className="max-md:-mx-1 max-md:size-[22px] transition-transform group-hover:translate-x-0.5" />
          </button>
          <p className={`${INTER} m-0 text-center text-[12px] leading-[1.5] text-[#5C5C5C]`}>
            We&apos;ll only use these details to reply to your request.{" "}
            <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-[#E6007E]">
              Privacy Policy
            </Link>
          </p>
        </form>
      )}
    </div>
  );
}
