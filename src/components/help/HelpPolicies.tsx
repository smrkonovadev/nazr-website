"use client";

import Link from "next/link";
import { ArrowRight, Lock, TriangleAlert } from "lucide-react";
import { ANTON, INTER, Eyebrow, Icon, PRIMARY_BUTTON, scrollToId } from "./ui";
import { RETURNS_POLICY_HREF, SECTION, SHIPPING_POLICY_HREF } from "./helpData";
import { NazrLabel } from "@/components/home/shared";

// Figma "00 Safety Strip (new)" (node 426:17673): 1440 x 38 pink bar above the site header.
// Desktop only: the mobile design (node 426:18265) starts with the navbar.
export function HelpSafetyStrip() {
  return (
    <a
      href="tel:112"
      className={`${INTER} hidden w-full items-center justify-center gap-[10px] bg-[#E6007E] py-[10px] text-[15px] leading-[1.2] font-semibold text-white md:flex`}
    >
      <Icon icon={TriangleAlert} size={16} />
      In danger right now? Call 112.
    </a>
  );
}

const POLICIES = [
  { label: "Shipping Policy", href: SHIPPING_POLICY_HREF },
  { label: "Returns and Refunds", href: RETURNS_POLICY_HREF },
  { label: "Terms and Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

// Figma "08 Policies Row" (node 426:17925, 1440 x 158, desktop only) and "Still Need Help"
// (desktop strip node 426:17941, 1440 x 122; mobile "07 Final CTA" node 426:18504).
export function HelpPolicies() {
  return (
    <>
      <nav
        aria-label="Policies"
        className={`${INTER} hidden min-h-[158px] w-full items-center gap-4 border-y border-[#E2E2E2] bg-white px-[120px] py-[28px] md:flex`}
      >
        <p className="m-0 flex items-center gap-[16px] text-[12px] font-semibold leading-[1.2] tracking-[0.14em] uppercase text-[#5C5C5C]">
          <Icon icon={Lock} size={18} className="text-[#E6007E]" />
          Policies
        </p>
        <ul className="m-0 ml-auto flex flex-wrap items-center justify-between gap-4 p-0 lg:justify-end">
          {POLICIES.map((p) => (
            <li key={p.label}>
              <Link
                href={p.href}
                className="group flex items-center gap-[6px] rounded-[4px] border border-[#E2E2E2] px-4 py-[10px] text-[14px] leading-[1.4] font-medium text-[#111111] transition-colors hover:border-[#111111]"
              >
                {p.label}
                <Icon icon={ArrowRight} size={14} className="text-[#E6007E] transition-transform group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile */}
      <div className={`${INTER} flex w-full flex-col items-center gap-6 bg-[#111111] px-4 py-14 text-center md:hidden`}>
        <div className="flex flex-col items-center gap-4">
          <Eyebrow className="translate-y-[0px] md:translate-y-[0px] ">We&apos;re just a message away</Eyebrow>
          <h2 className={`${ANTON} m-0 text-[40px] leading-none text-white`}>
            STILL NEED <span className="text-[#E6007E]">HELP?</span>
          </h2>
        </div>
        <p className="m-0 text-[16px] leading-[22px] md:leading-[1.5] text-white/72">
          Our team is here to help you find the right answers, whenever you need it.
        </p>
        <button type="button" onClick={() => scrollToId(SECTION.contact)} className={`${PRIMARY_BUTTON} w-full`}>
          <NazrLabel text="Contact NAZR Support" />
        </button>
      </div>

      {/* Desktop */}
      <div className={`${INTER} hidden w-full items-center justify-between bg-[#111111] px-[120px] py-[36px] md:flex`}>
        <p className="m-0 flex items-center gap-4">
          <span className={`${ANTON} text-[30px] leading-none text-white`}>STILL NEED HELP?</span>
          <span className="text-[16px] leading-[1.6] md:leading-[22px] text-[#BDBDBD]">We&apos;re just a message away.</span>
        </p>
        <button type="button" onClick={() => scrollToId(SECTION.contact)} className={PRIMARY_BUTTON}>
          <NazrLabel text="Contact NAZR Support" />
        </button>
      </div>
    </>
  );
}
