"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ANTON, INTER } from "@/components/home/shared";
import { MobileButton, MobileSectionHeader } from "./BusinessMobile";

const STEPS = [
  {
    number: "01",
    label: "STEP 01",
    title: "Tell us about you",
    description: "Fill in the form or build your plan above. It takes two minutes.",
  },
  {
    number: "02",
    label: "STEP 02",
    title: "Meet the team",
    description:
      "A short call or demo to understand your space, your people and your goals.",
  },
  {
    number: "03",
    label: "STEP 03",
    title: "Get your proposal",
    description: "A customised plan and proposal, built only for your organisation.",
  },
  {
    number: "04",
    label: "STEP 04",
    title: "Start your pilot or first order",
    description: "We set everything up, onboard your team and launch with you.",
  },
  {
    number: "05",
    label: "STEP 05",
    title: "Review and grow",
    description:
      "We review what's working, share the results, and recommend what's next.",
  },
] as const;

const TIERS = [
  {
    title: "SINGLE ORDER",
    bestFor: "Best for: gifting, events, venues and trying our products.",
    description: "Products or co-branded kits, delivered to you.",
    featured: false,
  },
  {
    badge: "RECOMMENDED",
    title: "PILOT",
    bestFor: "Best for: testing NAZR with a group before rolling it out.",
    description:
      "A defined group, a set period, and a review at the end to show what worked.",
    featured: true,
  },
  {
    title: "ANNUAL PROGRAMME",
    bestFor: "Best for: organisations ready to make safety part of how they run.",
    description:
      "The full partnership, rolled out in phases, with ongoing support and a Safety Partner Certificate to show your commitment.",
    featured: false,
  },
] as const;

// ---------- Mobile (Figma "06 Process & Tiers", node 426:16163) ----------

const MOBILE_STEPS = [
  { title: "Tell us about you", description: "Two-minute form or the plan builder." },
  { title: "Meet the team", description: "A short call or demo." },
  { title: "Get your proposal", description: "A plan built only for your organisation." },
  { title: "Start your pilot or first order", description: "We set up, onboard and launch with you." },
  { title: "Review and grow", description: "Results shared, next steps recommended." },
] as const;

const MOBILE_TIERS = [
  {
    title: "Pilot Pack",
    bestFor: "Best for: testing with one group first.",
    description: "A defined group, a set period and a review at the end.",
    featured: false,
  },
  {
    title: "Campus Deployment",
    bestFor: "Best for: rolling out across your organisation.",
    description: "The full partnership in phases, with ongoing support.",
    featured: true,
  },
  {
    title: "Custom Programme",
    bestFor: "Best for: making safety how you run.",
    description: "Built to order, with a Safety Partner Certificate.",
    featured: false,
  },
] as const;

function HowItWorksMobile() {
  return (
    <div className={`${INTER} md:hidden w-full flex flex-col gap-6`}>
      <MobileSectionHeader
        eyebrow="How It Works"
        title="Your plan, built with you."
        intro="We listen first, then build a plan around you."
      />

      <ol className="list-none m-0 p-0 flex flex-col gap-4">
        {MOBILE_STEPS.map((step, index) => (
          <li key={step.title} className="flex items-start gap-3.5">
            <span className="flex items-center justify-center w-9 h-9 shrink-0 rounded-full bg-[#E6007E] font-semibold text-[14px] leading-none text-white">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex-1 min-w-0 flex flex-col gap-0.5">
              <h3 className="m-0 font-semibold text-[15px] leading-[1.35] text-[#111111]">{step.title}</h3>
              <p className="m-0 text-[12px] leading-[1.5] text-[#111111]/64">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="flex flex-col gap-3">
        {MOBILE_TIERS.map((tier) => (
          <article
            key={tier.title}
            className={`flex flex-col items-start gap-2 rounded-[14px] p-5 ${
              tier.featured ? "bg-[#111111] border-2 border-[#E6007E]" : "bg-[#F5F5F5]"
            }`}
          >
            {tier.featured && (
              <span className="rounded-[999px] border border-[#E6007E] px-3 py-1.5 font-medium text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] whitespace-nowrap">
                Recommended
              </span>
            )}
            <h3
              className={`${ANTON} m-0 w-full text-[24px] leading-[1.1] uppercase ${
                tier.featured ? "text-white" : "text-[#111111]"
              }`}
            >
              {tier.title}
            </h3>
            <p className="m-0 w-full font-semibold text-[14px] leading-[1.4] text-[#E6007E]">{tier.bestFor}</p>
            <p className={`m-0 w-full text-[12px] leading-[1.5] ${tier.featured ? "text-white/72" : "text-[#111111]/64"}`}>
              {tier.description}
            </p>
          </article>
        ))}
      </div>

      <MobileButton href="/support">Book a Demo</MobileButton>
    </div>
  );
}

export function BusinessHowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % STEPS.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="w-full bg-white text-[#111111] opacity-100 px-4 py-12 flex flex-col items-center gap-10 md:w-[1440px] md:min-h-[1079px] md:p-[120px] md:gap-[56px]"
    >
      <HowItWorksMobile />

      {/* ---------- Centered Header ---------- */}
      <div className="max-md:hidden flex flex-col items-center text-center gap-3 md:w-[1200px]">
        <p
          className={`${INTER} m-0 flex items-center justify-center gap-3 font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
        >
          <span aria-hidden="true" className="block w-7 h-[2px] bg-[#EC008C]" />
          HOW IT WORKS
        </p>

        <h2
          id="how-it-works-heading"
          className={`${ANTON} m-0 font-normal text-[40px] leading-[1.1] tracking-[0] uppercase text-[#111111] md:text-[64px] md:leading-[72px]`}
        >
          YOUR PLAN, BUILT WITH YOU.
        </h2>

        <p
          className={`${INTER} m-0 font-normal text-[15px] md:text-[16px] leading-[1.6] tracking-[0] text-[#4A4A4A]`}
        >
          Every partnership starts with a conversation. We listen first, then build a
          plan around you.
        </p>
      </div>

      {/* ---------- 5-Step Process Row ---------- */}
      <div className="max-md:hidden relative w-full md:w-[1200px]">
        <ol
          role="list"
          className="list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 md:gap-6"
        >
          {STEPS.map((step, index) => {
            const isActive = index === activeStep;
            return (
              <li
                key={step.number}
                className="relative flex flex-col items-center text-center"
              >
                {/* Desktop horizontal connector line between step circles */}
                {index < STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden md:block absolute top-[22px] left-[calc(50%+44px)] w-[calc(100%-64px)] h-px bg-[#D9D9D9]"
                  />
                )}

                <button
                  type="button"
                  onClick={() => setActiveStep(index)}
                  aria-current={isActive ? "step" : undefined}
                  className={`${ANTON} relative z-10 inline-flex items-center justify-center w-[44px] h-[44px] rounded-full text-[18px] leading-none transition-all duration-500 cursor-pointer ${
                    isActive
                      ? "bg-[#EC008C] text-white scale-110 shadow-[0_0_0_5px_rgba(236,0,140,0.18)]"
                      : "bg-[#111111] text-white hover:bg-[#2a2a2a]"
                  }`}
                >
                  {step.number}
                </button>

              <span
                className={`${INTER} mt-4 font-semibold text-[11px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
              >
                {step.label}
              </span>

              <h3
                className={`${INTER} m-0 mt-1.5 font-bold text-[16px] leading-[1.3] text-[#111111]`}
              >
                {step.title}
              </h3>

                <p
                  className={`${INTER} m-0 mt-2 font-normal text-[13px] leading-[1.55] text-[#666666] max-w-[210px]`}
                >
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>

      {/* ---------- 3 Engagement Tier Cards ---------- */}
      <div className="max-md:hidden grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-[24px] w-full md:w-[1200px]">
        {TIERS.map((tier) => (
          <article
            key={tier.title}
            className={`rounded-[20px] p-7 md:p-[32px] flex flex-col gap-3 md:min-h-[268px] ${
              tier.featured ? "bg-[#111111] text-white" : "bg-[#F5F5F5] text-[#111111]"
            }`}
          >
            {"badge" in tier && tier.badge && (
              <span
                className={`${INTER} inline-flex items-center justify-center w-fit px-[12px] py-[5px] rounded-[999px] border border-[#EC008C]/70 font-semibold text-[11px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
              >
                {tier.badge}
              </span>
            )}

            <h3
              className={`${ANTON} m-0 font-normal text-[24px] leading-[1.1] tracking-[0] uppercase ${
                tier.featured ? "text-white" : "text-[#111111]"
              }`}
            >
              {tier.title}
            </h3>

            <p
              className={`${INTER} m-0 font-semibold text-[13px] leading-[1.45] text-[#EC008C]`}
            >
              {tier.bestFor}
            </p>

            <p
              className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] ${
                tier.featured ? "text-[#BDBDBD]" : "text-[#4A4A4A]"
              }`}
            >
              {tier.description}
            </p>
          </article>
        ))}
      </div>

      {/* ---------- Bottom CTA ---------- */}
      <Link
        href="/support"
        className={`${INTER} max-md:hidden inline-flex items-center justify-center gap-[10px] h-[50px] pt-[16px] pr-[24px] pb-[16px] pl-[28px] rounded-[999px] bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold text-[15px] leading-[1.2] transition-colors whitespace-nowrap`}
      >
        <span>Book a Demo</span>
        <Image
          src="/images/Business/ArrowRight.svg"
          alt=""
          width={16}
          height={16}
          className="w-[16px] h-[16px] shrink-0"
        />
      </Link>
    </section>
  );
}
