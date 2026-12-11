"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { ORG_ACCESS_CONFIRMED, ORG_RESOURCES, ORG_TYPES } from "./resourcesData";
import { ANTON, Arrow, BUTTON_PRIMARY_FIT, Eyebrow, INTER } from "./ui";

// "06 Resources for Organisations": Figma desktop 426:18939 (the md: classes) and mobile 426:19996 (the base
// classes). Hidden until ORG_RESOURCES lists approved materials; the form also waits for ORG_ACCESS_CONFIRMED.

const FORM_ID = "org-resources-form";

const LABEL = `${INTER} text-[14px] leading-normal font-medium text-[#111111] md:leading-[1.4]`;
// Text colour and right padding are set per control (inputs, and selects with or without a choice).
const CONTROL = `${INTER} h-[47px] w-full rounded-[8px] border border-[#111111]/[0.12] bg-white pl-4 text-[14px] leading-normal outline-none placeholder:text-[#111111]/[0.48] focus:border-[#E6007E] md:h-12 md:rounded-[10px] md:border-[#E2E2E2] md:leading-[1.55] md:placeholder:text-[#8A8A8A]`;
const INPUT = `${CONTROL} pr-[14px] text-[#111111]`;
const SUBMIT = `${INTER} inline-flex h-[50px] w-full items-center justify-center gap-[10px] rounded-[4px] bg-[#E6007E] px-6 text-[18px] leading-none font-semibold text-white transition-colors hover:bg-[#C4006B] disabled:opacity-60 md:h-auto md:rounded-full md:py-4 md:pr-6 md:pl-7 md:text-[15px] md:leading-[1.2]`;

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
        strokeWidth={1.75}
        className="pointer-events-none absolute top-1/2 right-[14px] -translate-y-1/2 text-[#111111]/[0.64]"
      />
    </span>
  );
}

function OrgForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [orgType, setOrgType] = useState("");
  const [resource, setResource] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const message = [
      "Organisation Resources Request",
      `Organisation: ${org.trim()}`,
      `Organisation Type: ${orgType}`,
      `Resource of Interest: ${resource || "Not specified"}`,
    ].join("\n");
    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Unable to send your request right now.");
      }
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <div
      id={FORM_ID}
      className="flex w-full scroll-mt-4 flex-col gap-[14px] rounded-[16px] bg-white p-5 md:w-[668px] md:shrink-0 md:gap-4 md:rounded-[24px] md:px-10 md:pt-10 md:pb-9"
    >
      <h3 className={`${INTER} m-0 text-[20px] leading-normal font-semibold text-[#111111] md:text-[22px] md:leading-[1.3] md:font-bold`}>
        Get Business Resources
      </h3>
      {status === "sent" ? (
        <p role="status" className={`${INTER} m-0 text-[14px] leading-[1.5] text-[#111111]/[0.64] md:text-[16px] md:leading-[1.6]`}>
          Thank you. We have your request and will reply to {email.trim()}.
        </p>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-[14px] md:gap-4">
          <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2 md:gap-4">
            <Field label="Full name *">
              <input
                name="name"
                required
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
          <button type="submit" disabled={status === "sending"} className={`${SUBMIT} group`}>
            {status === "sending" ? "Sending…" : "Get Resources"}
            <Arrow className="transition-transform group-hover:translate-x-0.5" />
          </button>
        </form>
      )}
    </div>
  );
}

export function OrgResources() {
  if (ORG_RESOURCES.length === 0) return null;
  return (
    <section
      id="organisations"
      aria-labelledby="org-heading"
      className="flex w-full flex-col gap-8 bg-[#F5F5F5] px-4 py-14 md:flex-row md:items-start md:gap-[72px] md:p-[120px]"
    >
      <div className="flex flex-col items-start gap-4 md:w-[460px] md:shrink-0 md:gap-[22px]">
        <Eyebrow>Resources for Organisations</Eyebrow>
        <h2 id="org-heading" className={`${ANTON} m-0 text-[40px] leading-none uppercase text-[#111111] md:text-[64px] md:leading-[0.95]`}>
          Educational resources for your campus <span className="text-[#E6007E] md:text-[#EC008C]">or team.</span>
        </h2>
        <p className={`${INTER} m-0 text-[14px] leading-[1.5] text-[#111111]/[0.64] md:text-[16px] md:leading-[1.6] md:text-[#5C5C5C]`}>
          Approved materials for colleges, companies and institutions.
        </p>
        <ul className="m-0 flex list-none flex-col gap-3 p-0 md:gap-[22px]">
          {ORG_RESOURCES.map((r) => (
            <li key={r} className={`${INTER} flex items-center gap-3 text-[14px] leading-[1.3] text-[#111111] md:text-[16px] md:leading-[1.6]`}>
              <Check aria-hidden="true" size={18} strokeWidth={2} className="shrink-0 text-[#E6007E]" />
              {r}
            </li>
          ))}
        </ul>
        <Link href={ORG_ACCESS_CONFIRMED ? `#${FORM_ID}` : "/business#book-demo"} className={`${BUTTON_PRIMARY_FIT} group`}>
          Request Access
          <Arrow className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
      {ORG_ACCESS_CONFIRMED && <OrgForm />}
    </section>
  );
}
