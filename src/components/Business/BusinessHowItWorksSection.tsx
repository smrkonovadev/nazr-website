"use client";

import { useEffect, useState } from "react";
import Image from "@/components/ui/ZoomImage";
import Link from "next/link";
import { ANTON, INTER } from "@/components/home/shared";

const STEPS = [
  {
    number: "01",
    label: "STEP 01",
    title: "Tell us about you",
    description: "Fill in the form or build your plan above. It takes two minutes.",
    mobileDescription: "Two-minute form or the plan builder.",
  },
  {
    number: "02",
    label: "STEP 02",
    title: "Meet the team",
    description:
      "A short call or demo to understand your space, your people and your goals.",
    mobileDescription: "A short call or demo.",
  },
  {
    number: "03",
    label: "STEP 03",
    title: "Get your proposal",
    description: "A customised plan and proposal, built only for your organisation.",
    mobileDescription: "A plan built only for your organisation.",
  },
  {
    number: "04",
    label: "STEP 04",
    title: "Start your pilot or first order",
    description: "We set everything up, onboard your team and launch with you.",
    mobileDescription: "We set up, onboard and launch with you.",
  },
  {
    number: "05",
    label: "STEP 05",
    title: "Review and grow",
    description:
      "We review what's working, share the results, and recommend what's next.",
    mobileDescription: "Results shared, next steps recommended.",
  },
] as const;

const TIERS = [
  {
    title: "SINGLE ORDER",
    mobileTitle: "PILOT PACK",
    bestFor: "Best for: gifting, events, venues and trying our products.",
    mobileBestFor: "Best for: testing with one group first.",
    description: "Products or co-branded kits, delivered to you.",
    mobileDescription: "A defined group, a set period and a review at the end.",
    featured: false,
  },
  {
    badge: "RECOMMENDED",
    title: "PILOT",
    mobileTitle: "CAMPUS DEPLOYMENT",
    bestFor: "Best for: testing NAZR with a group before rolling it out.",
    mobileBestFor: "Best for: rolling out across your organisation.",
    description:
      "A defined group, a set period, and a review at the end to show what worked.",
    mobileDescription: "The full partnership in phases, with ongoing support.",
    featured: true,
  },
  {
    title: "ANNUAL PROGRAMME",
    mobileTitle: "CUSTOM PROGRAMME",
    bestFor: "Best for: organisations ready to make safety part of how they run.",
    mobileBestFor: "Best for: making safety how you run.",
    description:
      "The full partnership, rolled out in phases, with ongoing support and a Safety Partner Certificate to show your commitment.",
    mobileDescription: "Built to order, with a Safety Partner Certificate.",
    featured: false,
  },
] as const;

export function BusinessHowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % STEPS.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    // Figma: desktop "07 How It Works" 986:46079; mobile "06 Process & Tiers" 986:45323.
    <section
      aria-labelledby="how-it-works-heading"
      className="w-full bg-white text-[#111111] opacity-100 px-[16px] py-12 flex flex-col items-stretch md:items-center gap-6 md:w-[1440px] md:px-[120px] md:pt-[120px] md:pb-[152px] md:gap-14"
    >
      {/* ---------- Header (986:46080 / 986:45324) ---------- */}
      <div className="flex flex-col items-center text-center gap-[16px] md:gap-5 md:w-[1200px]">
        <p
          className={`translate-y-[0px] md:translate-y-[4px] ${INTER} m-0 flex items-center justify-center gap-[12px] text-[14px] font-medium leading-[1.2] tracking-[0.14em] md:font-semibold uppercase text-[#E6007E] md:text-[#EC008C]`}
        >
          <span aria-hidden="true" className="block w-7 h-[2px] bg-[#E6007E] md:bg-[#EC008C]" />
          HOW IT WORKS
        </p>

        <h2
          id="how-it-works-heading"
          className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] tracking-[0] uppercase text-[#111111] md:text-[64px] md:leading-[0.95]`}
        >
          YOUR PLAN, BUILT WITH YOU.
        </h2>

        <p
          className={`${INTER} md:hidden m-0 font-normal text-[16px] leading-[22px] md:leading-[1.55] tracking-[0] text-[#111111A3]`}
        >
          We listen first, then build a plan around you.
        </p>

        <p
          className={`${INTER} hidden md:block m-0 font-normal text-[16px] leading-[1.6] md:leading-[22px] tracking-[0] text-[#5C5C5C] whitespace-nowrap`}
        >
          Every partnership starts with a conversation. We listen first, then build a
          plan around you.
        </p>
      </div>

      {/* ---------- 5-Step Process Row (986:46084 / 986:45330) ---------- */}
      <div className="relative w-full md:w-[1200px]">
        <ol
          role="list"
          className="list-none m-0 p-0 flex flex-col gap-[16px] md:grid md:grid-cols-5 md:gap-[50px]"
        >
          {STEPS.map((step, index) => {
            const isActive = index === activeStep;
            return (
              <li
                key={step.number}
                className="relative flex flex-row items-start md:flex-col md:items-center text-left md:text-center gap-[14px] md:gap-0"
              >
                {/* Desktop horizontal connector line between step circles */}
                {index < STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden md:block absolute top-[24px] left-full w-[50px] h-px bg-[#BDBDBD]"
                  />
                )}

                <button
                  type="button"
                  onClick={() => setActiveStep(index)}
                  aria-current={isActive ? "step" : undefined}
                  className={`${INTER} md:font-[family-name:var(--font-anton)] relative z-10 inline-flex items-center justify-center w-[36px] h-[36px] rounded-[18px] bg-[#E6007E] font-semibold md:font-normal text-[14px] md:text-[22px] md:w-[48px] md:h-[48px] md:rounded-full leading-none transition-all duration-500 cursor-pointer shrink-0 ${
                    isActive
                      ? "md:bg-[#EC008C] text-white md:scale-110 md:shadow-[0_0_0_5px_rgba(236,0,140,0.18)]"
                      : "md:bg-[#111111] text-white md:hover:bg-[#2a2a2a]"
                  }`}
                >
                  {step.number}
                </button>

                <div className="flex flex-col gap-[2px] md:gap-0 md:items-center min-w-0">
                  <span
                    className={`${INTER} hidden md:inline mt-7 text-[12px] font-semibold leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
                  >
                    {step.label}
                  </span>

                  <h3
                    className={`${INTER} m-0 md:mt-2.5 font-semibold text-[15px] md:text-[16px] leading-[1.35] md:leading-[1.4] md:whitespace-nowrap text-[#111111]`}
                  >
                    {step.title}
                  </h3>

                  <p
                    className={`${INTER} md:hidden m-0 font-normal text-[12px] leading-[1.5] text-[#111111A3]`}
                  >
                    {step.mobileDescription}
                  </p>

                  <p
                    className={`${INTER} hidden md:block m-0 mt-2.5 ${step.number === "04" ? "px-2" : ""} font-normal text-[14px] leading-[1.55] text-[#5C5C5C]`}
                  >
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* ---------- 3 Engagement Tier Cards (986:46098 / 986:45361) ---------- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-[12px] md:gap-[24px] w-full md:w-[1200px] group/tiers">
        {TIERS.map((tier) => (
          // The recommended tier is dark by default; hovering another tier (desktop) moves the dark look there.
          <article
            key={tier.title}
            data-tier={tier.featured ? undefined : ""}
            className={`group/tier rounded-[14px] md:rounded-[20px] p-[20px] md:pt-[32px] md:px-[32px] md:pb-[36px] flex flex-col items-center text-center md:items-start md:text-left gap-[8px] md:gap-[14px] transition-colors duration-300 ${
              tier.featured
                ? "min-h-[160px] md:min-h-0 bg-[#111111] text-white border-2 border-[#E6007E] md:border-0 md:group-has-[[data-tier]:hover]/tiers:bg-[#F5F5F5] md:group-has-[[data-tier]:hover]/tiers:text-[#111111]"
                : "min-h-[120px] md:min-h-0 bg-[#F5F5F5] text-[#111111] md:hover:bg-[#111111] md:hover:text-white"
            }`}
          >
            {"badge" in tier && tier.badge && (
              <span
                className={`${INTER} inline-flex items-center justify-center w-[139px] md:w-fit h-[28px] md:h-auto px-[12px] py-[6px] md:py-[5px] rounded-[999px] border border-[#E6007E] md:border-[#EC008C] font-medium md:font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] md:text-[#EC008C] whitespace-nowrap`}
              >
                {tier.badge}
              </span>
            )}

            <h3
              className={`${ANTON} m-0 font-normal text-[24px] leading-[1.1] md:text-[32px] md:leading-none tracking-[0] uppercase transition-colors duration-300 ${
                tier.featured
                  ? "text-white md:group-has-[[data-tier]:hover]/tiers:text-[#111111]"
                  : "text-[#111111] md:group-hover/tier:text-white"
              }`}
            >
              <span className="md:hidden">{tier.mobileTitle}</span>
              <span className="hidden md:inline">{tier.title}</span>
            </h3>

            <p
              className={`${INTER} m-0 font-semibold md:font-medium text-[16px] leading-[1.4] text-[#E6007E] md:text-[#EC008C]`}
            >
              <span className="md:hidden">{tier.mobileBestFor}</span>
              <span className="hidden md:inline">{tier.bestFor}</span>
            </p>

            <p
              className={`${INTER} m-0 font-normal text-[12px] md:text-[14px] leading-[1.5] md:leading-[1.55] transition-colors duration-300 ${
                tier.featured
                  ? "text-[#FFFFFFB8] md:text-[#BDBDBD] md:group-has-[[data-tier]:hover]/tiers:text-[#5C5C5C]"
                  : "text-[#111111A3] md:text-[#5C5C5C] md:group-hover/tier:text-[#BDBDBD]"
              }`}
            >
              <span className="md:hidden">{tier.mobileDescription}</span>
              <span className="hidden md:inline">{tier.description}</span>
            </p>
          </article>
        ))}
      </div>

      {/* ---------- Bottom CTA (986:46102 / 986:45376): 20px below the tiers on desktop ---------- */}
      <Link
        href="#book-a-demo"
        className={`${INTER} md:-mt-9 w-full md:w-auto inline-flex items-center justify-center gap-[10px] h-[54px] py-[16px] px-[20px] rounded-[4px] bg-[#E6007E] md:h-[50px] md:pt-[16px] md:pr-[24px] md:pb-[16px] md:pl-[28px] md:bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold text-[18px] md:text-[15px] leading-[1.2] transition-colors whitespace-nowrap`}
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
