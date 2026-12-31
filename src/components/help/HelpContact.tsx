"use client";

import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Check, FileText, Mail, MessageCircle } from "lucide-react";
import { ANTON, INTER, Icon, OUTLINE_BUTTON, PRIMARY_BUTTON, ButtonArrow, scrollToId } from "./ui";
import { RESPONSE_TIME, SECTION, SUPPORT_EMAIL, WHATSAPP_DISPLAY, WHATSAPP_URL } from "./helpData";
import { submitForm } from "@/lib/submitForm";

// Figma "Contact Us": desktop node 426:17894 (1440 x 767 on #F5F5F5), mobile node 426:18461.
// The form posts to the existing /api/support route, which takes name, email and message.

function Channel({
  icon,
  title,
  detail,
  cta,
  href,
  external,
}: {
  icon: LucideIcon;
  title: string;
  detail: string;
  cta: string;
  href: string;
  external?: boolean;
}) {
  return (
    <div className="flex w-full flex-wrap items-center gap-[14px] rounded-[16px] bg-white p-6 md:flex-1 md:flex-nowrap md:p-[18px]">
      <span className="icon-grad flex shrink-0 rounded-[12px] bg-[#E6007E] p-[10px] text-white">
        <Icon icon={icon} size={20} />
      </span>
      <div className="flex min-w-0 flex-[1_1_140px] flex-col gap-[2px] md:flex-1">
        <p className="m-0 text-[18px] leading-[1.4] font-semibold">{title}</p>
        <p className="m-0 truncate text-[12px] leading-[1.5] text-[#5C5C5C]">{detail}</p>
      </div>
      <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={OUTLINE_BUTTON}>
        {cta}
        <ButtonArrow />
      </a>
    </div>
  );
}

const INPUT =
  "w-full rounded-[10px] border border-[#E2E2E2] bg-white px-4 text-[14px] leading-[1.55] text-[#111111] outline-none placeholder:text-[#8A8A8A] focus:border-[#E6007E]";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex min-w-0 flex-1 flex-col gap-2">
      <span className="text-[14px] leading-[1.4] font-medium">{label}</span>
      {children}
    </label>
  );
}

type Status = "idle" | "sending" | "sent" | "error";

const EMPTY = { name: "", email: "", orderId: "", subject: "", message: "" };

// Mobile (node 426:18466): three numbered ways to reach us above the form.
function MobileOption({
  n,
  icon,
  title,
  detail,
  dark,
  children,
}: {
  n: string;
  icon: LucideIcon;
  title: string;
  detail: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li className={`flex flex-col items-start gap-[14px] rounded-[16px] p-5 ${dark ? "bg-[#111111] text-white" : "bg-white"}`}>
      <div className="flex w-full items-center justify-between">
        <span className="icon-grad flex rounded-[12px] bg-[#E6007E] p-[10px] text-white">
          <Icon icon={icon} size={20} />
        </span>
        <span aria-hidden="true" className={`${ANTON} text-[32px] leading-none ${dark ? "text-[#8A8A8A]" : "text-[#BDBDBD]"}`}>
          {n}
        </span>
      </div>
      <h3 className="m-0 text-[18px] leading-[1.3] font-bold">{title}</h3>
      <p className={`m-0 text-[14px] leading-[1.55] ${dark ? "text-[#BDBDBD]" : "text-[#5C5C5C]"}`}>{detail}</p>
      {children}
    </li>
  );
}

export function HelpContact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    const orderLine = form.orderId.trim() ? `\nOrder ID: ${form.orderId.trim()}` : "";
    try {
      await submitForm(
        "/api/support",
        {
          name: form.name.trim(),
          email: form.email.trim(),
          message: `Subject: ${form.subject.trim()}${orderLine}\n\n${form.message.trim()}`,
        },
        "Your message didn't send.",
      );
      setStatus("sent");
      setForm(EMPTY);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Your message didn't send.");
      setStatus("error");
    }
  };

  return (
    <section id={SECTION.contact} aria-labelledby="contact-heading" className={`${INTER} w-full scroll-mt-4 bg-[#F5F5F5] text-[#111111] px-4 py-14 md:px-[120px]`}>
      {/* Mobile: centred header and the three contact options */}
      <div className="flex flex-col gap-6 md:hidden">
        <div className="flex flex-col items-center text-center">
          <p className="sec-eyebrow sec-dash-mobile">Need Personal Assistance?</p>
          <h2 className="sec-title">WE&apos;RE HERE TO HELP.</h2>
          <p className="sec-sub text-[#111111]/64">
            Can&apos;t find your answer? Get in touch with the NAZR support team.
          </p>
        </div>
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          <MobileOption n="01" icon={FileText} title="Contact Form" detail="Send us a message and we will get back to you." dark>
            <button
              type="button"
              className={`${PRIMARY_BUTTON} w-full`}
              onClick={() => {
                scrollToId("contact-form");
                document.getElementById("contact-name")?.focus({ preventScroll: true });
              }}
            >
              Fill the Form
              <ButtonArrow />
            </button>
          </MobileOption>
          <MobileOption n="02" icon={MessageCircle} title="WhatsApp Support" detail={WHATSAPP_DISPLAY}>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={`${OUTLINE_BUTTON} w-full`}>
              Chat With Us
              <ButtonArrow />
            </a>
          </MobileOption>
          <MobileOption n="03" icon={Mail} title="Email Support" detail={SUPPORT_EMAIL}>
            <a href={`mailto:${SUPPORT_EMAIL}`} className={`${OUTLINE_BUTTON} w-full`}>
              Email Us
              <ButtonArrow />
            </a>
          </MobileOption>
        </ul>
      </div>

      <div className="mt-6 flex flex-col md:mt-0 md:grid md:grid-cols-[440px_minmax(0,1fr)] md:items-stretch md:gap-16">
        {/* Desktop: heading and channels beside the form; the two channel cards share the height left, down to its bottom edge */}
        <div className="hidden flex-col items-stretch gap-5 md:flex md:w-[440px] md:shrink-0">
          <div className="flex flex-col items-start">
            <p className="sec-eyebrow sec-dash-mobile">Contact Us</p>
            <h2 id="contact-heading" className="sec-title">
              WE&apos;RE HERE TO HELP.
            </h2>
          <p className="sec-sub text-[#5C5C5C]">
            For general questions. Order problems go to Raise a Request above, so we can sort them faster.
          </p>
          </div>
          <p className="m-0 flex w-full items-center justify-center gap-2 rounded-full bg-white px-[14px] py-[10px] text-[12px] leading-[1.5]">
            <Icon icon={Check} size={16} className="text-[#E6007E]" />
            {RESPONSE_TIME}
          </p>
          <Channel icon={MessageCircle} title="WhatsApp" detail={WHATSAPP_DISPLAY} cta="Chat With Us" href={WHATSAPP_URL} external />
          <Channel icon={Mail} title="Email" detail={SUPPORT_EMAIL} cta="Email Us" href={`mailto:${SUPPORT_EMAIL}`} />
        </div>

        <form
          id="contact-form"
          onSubmit={submit}
          className="flex scroll-mt-4 flex-col gap-4 rounded-[16px] bg-white px-5 py-6 md:flex-1 md:gap-[18px] md:rounded-[24px] md:px-10 md:pt-10 md:pb-9"
        >
          <h3 className="m-0 text-[18px] leading-[1.3] font-bold md:text-[22px]">Send us a message</h3>
          <div className="flex flex-col gap-4 md:flex-row">
            <Field label="Full name *">
              <input
                id="contact-name"
                required
                maxLength={100}
                value={form.name}
                onChange={set("name")}
                placeholder="Your full name"
                autoComplete="name"
                className={`${INPUT} h-12`}
              />
            </Field>
            <Field label="Email address *">
              <input
                required
                type="email"
                value={form.email}
                onChange={set("email")}
                placeholder="you@example.com"
                autoComplete="email"
                className={`${INPUT} h-12`}
              />
            </Field>
          </div>
          <div className="md:hidden">
            <Field label="Order ID (optional)">
              <input maxLength={64} value={form.orderId} onChange={set("orderId")} placeholder="If about an order" className={`${INPUT} h-12`} />
            </Field>
          </div>
          <Field label="Subject *">
            <input required maxLength={150} value={form.subject} onChange={set("subject")} placeholder="What is this about?" className={`${INPUT} h-12`} />
          </Field>
          <Field label="Message *">
            <textarea
              required
              maxLength={4500}
              value={form.message}
              onChange={set("message")}
              placeholder="Tell us how we can help."
              className={`${INPUT} h-[120px] resize-none py-[14px]`}
            />
          </Field>
          <div className="flex flex-col gap-3">
            <button type="submit" disabled={status === "sending"} className={`${PRIMARY_BUTTON} w-full`}>
              {status === "sending" ? "Sending..." : "Send Message"}
              <ButtonArrow />
            </button>
            <p
              role="status"
              aria-live="polite"
              className={`m-0 flex items-center gap-[10px] text-[12px] leading-[1.5] md:text-[14px] ${
                status === "error" ? "text-[#E6007E]" : "text-[#5C5C5C]"
              } empty:hidden`}
            >
              {status === "sent" && (
                <>
                  <Icon icon={Check} size={16} className="text-[#E6007E]" />
                  Thanks, your message has been sent.
                </>
              )}
              {status === "error" && `${error} You can also reach us on WhatsApp.`}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
