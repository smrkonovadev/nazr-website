"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ANTON, INTER } from "@/components/home/shared";

type FaqCategory =
  | "Getting Started"
  | "Pricing and Customisation"
  | "Safety, Data and Documentation"
  | "Logistics";

interface FaqItem {
  question: string;
  answer: string;
  mobileAnswer?: string;
}

const CATEGORIES: FaqCategory[] = [
  "Getting Started",
  "Pricing and Customisation",
  "Safety, Data and Documentation",
  "Logistics",
];

const MOBILE_CATEGORY_LABELS: Record<FaqCategory, string> = {
  "Getting Started": "Getting Started",
  "Pricing and Customisation": "Pricing & Customisation",
  "Safety, Data and Documentation": "Safety, Data & Docs",
  Logistics: "Logistics",
};

const FAQ_BY_CATEGORY: Record<FaqCategory, FaqItem[]> = {
  "Getting Started": [
    {
      question: "What kinds of organisations do you work with?",
      answer:
        "Colleges and universities, corporates, hotels, hostels and resorts, bars, clubs and restaurants, events and festivals, gyms and communities. If you look after people, we'd love to hear from you.",
      mobileAnswer:
        "Colleges, corporates, hotels, venues, events, gyms and communities. If you look after people, talk to us.",
    },
    {
      question: "Can we start small?",
      answer:
        "Yes. You can begin with a single order of safety tools, a workshop session, or a pilot with a small group before expanding across your organisation.",
    },
    {
      question: "How does a pilot work?",
      answer:
        "We agree on a defined group, set period and success goals, configure your branded app layer and Partner Dashboard, and wrap up with a formal review showing what worked.",
    },
    {
      question: "How long does it take to get started?",
      answer:
        "Product orders and workshops can be scheduled within days, and Partner Dashboard pilots are tailored to your rollout schedule after a short 20-minute kickoff call.",
    },
  ],
  "Pricing and Customisation": [
    {
      question: "How is pricing structured?",
      answer:
        "Every NAZR partnership is quoted around your organisation's size, chosen modules, and rollout phase—whether that is a one-off order, a pilot, or an annual programme.",
    },
    {
      question: "Can we co-brand products and the app?",
      answer:
        "Yes. Co-branded kits, custom Sip Check packaging, your logo inside the NAZR App, or a standalone branded app are all supported depending on your plan.",
    },
    {
      question: "Do we have to adopt the entire ecosystem at once?",
      answer:
        "Not at all. Every piece is modular—you can start with On Me and Sip Check, workshops, or the Partner Dashboard on its own and add layers later.",
    },
    {
      question: "Can NAZR help us access CSR funding?",
      answer:
        "Yes. Where budgets are tight, our team helps eligible institutions and partners structure programmes for CSR-backed funding.",
    },
  ],
  "Safety, Data and Documentation": [
    {
      question: "Where is our organisation's data hosted?",
      answer:
        "All data is hosted in India and built in line with India's Digital Personal Data Protection (DPDP) Act, with strict role-based access limits.",
    },
    {
      question: "When are location and audio shared in the app?",
      answer:
        "Location is shared only during an active Shield Mode session or SOS alert, and audio is recorded only during an active SOS—never passively in the background.",
    },
    {
      question: "What documentation do we receive for compliance and accreditation?",
      answer:
        "Every programme includes time-stamped activity logs, workshop participation data, and formal programme reviews suitable for audits and accreditation submissions.",
    },
    {
      question: "Can users delete their data?",
      answer:
        "Yes. Users choose who is in their Trusted Circle and can request full account and data deletion at any time.",
    },
  ],
  Logistics: [
    {
      question: "Do you deliver safety products across India?",
      answer:
        "Yes. We ship On Me sprays, Sip Check packs, and co-branded kits across India for campuses, corporate offices, hospitality venues, and events.",
    },
    {
      question: "Do your teams travel for on-ground workshops?",
      answer:
        "Yes. Our workshop facilitators and partner self-defence coaches run sessions on-site at campuses, offices, gyms, and live events.",
    },
    {
      question: "What are the minimum order quantities for co-branded kits?",
      answer:
        "Minimums depend on the product mix and customisation level. Share your event date or team size with us and we will recommend the fastest option.",
    },
    {
      question: "What ongoing support is included after launch?",
      answer:
        "You get a dedicated point of contact, email support, onboarding guidance for your on-site team, and scheduled programme reviews.",
    },
  ],
};

export function BusinessFaqSection() {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>("Getting Started");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const items = FAQ_BY_CATEGORY[activeCategory];

  const handleCategoryChange = (category: FaqCategory) => {
    setActiveCategory(category);
    setOpenIndex(0);
  };

  return (
    <section
      aria-labelledby="business-faq-heading"
      className="w-full bg-[#F5F5F5] text-[#111111] opacity-100 px-[16px] py-12 flex flex-col items-stretch md:items-center gap-6 md:w-[1440px] md:px-[120px] md:py-20 md:gap-10"
    >
      {/* ---------- Header ---------- */}
      <div className="w-full md:w-[880px] mx-auto flex flex-col items-start text-left md:items-center md:text-center gap-[16px] md:gap-3">
        <p
          className={`translate-y-[16.6px] md:translate-y-[5.3px] ${INTER} m-0 mb-4 md:mb-1 flex items-center md:justify-center gap-[16px] text-[16px] font-bold leading-none tracking-normal uppercase text-[#E6007E] md:text-[#EC008C]`}
        >
          <span aria-hidden="true" className="block w-7 h-[2px] bg-[#E6007E] md:bg-[#EC008C]" />
          FAQS
        </p>

        <h2
          id="business-faq-heading"
          className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] tracking-[0] uppercase text-[#111111] md:text-[64px] md:leading-[72px]`}
        >
          QUESTIONS, ANSWERED.
        </h2>

        <p
          className={`${INTER} md:hidden m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#111111A3]`}
        >
          Can&apos;t find it? Talk to our team.
        </p>

        <p
          className={`${INTER} hidden md:block m-0 font-normal text-[16px] leading-[1.6] tracking-[0] text-[#666666]`}
        >
          Can&apos;t find what you&apos;re looking for? Talk to our team.
        </p>
      </div>

      {/* ---------- Shared Container: Category Tabs, Accordion Cards & CTA Banner ---------- */}
      <div className="w-full md:w-[880px] mx-auto flex flex-col gap-[24px] md:gap-[40px]">
        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="FAQ categories"
          className={`${INTER} w-full grid grid-cols-2 gap-[8px] md:bg-white md:border md:border-black/10 md:rounded-full md:p-1.5 md:flex md:flex-nowrap md:items-center md:justify-between md:gap-1`}
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`w-full md:flex-1 h-[36px] md:h-[42px] py-[10px] px-[12px] md:px-4 rounded-[999px] md:rounded-full text-[12px] md:text-[13px] leading-[1.3] md:leading-[1.2] text-center flex items-center justify-center transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-[#111111] text-white font-medium md:font-semibold"
                    : "bg-white md:bg-transparent text-[#111111A3] md:text-[#4A4A4A] hover:text-[#111111] font-medium"
                }`}
              >
                <span className="md:hidden">{MOBILE_CATEGORY_LABELS[category]}</span>
                <span className="hidden md:inline">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Accordion Items */}
        <div className="w-full flex flex-col gap-[12px] md:gap-[14px]">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`bg-white rounded-[14px] md:rounded-[16px] md:border-[1.5px] transition-colors ${
                  isOpen
                    ? "md:border-[#EC008C]"
                    : "md:border-transparent md:hover:border-black/10"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full min-h-[60px] md:min-h-0 px-[20px] py-[16px] md:px-[32px] md:py-[20px] flex items-center justify-between gap-[12px] md:gap-4 text-left cursor-pointer"
                >
                  <span
                    className={`${INTER} font-semibold text-[15px] md:text-[16px] leading-[1.4] text-[#111111]`}
                  >
                    {item.question}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`w-[28px] h-[28px] md:w-[30px] md:h-[30px] rounded-full shrink-0 inline-flex items-center justify-center transition-colors ${
                      isOpen
                        ? "bg-[#E6007E] md:bg-[#EC008C] text-white"
                        : "bg-[#F5F5F5] md:bg-transparent md:border md:border-[#111111]/60 text-[#111111]"
                    }`}
                  >
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      className="w-[14px] h-[14px] block"
                    >
                      <path
                        d="M3.5 8H12.5"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                      />
                      {!isOpen && (
                        <path
                          d="M8 3.5V12.5"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                        />
                      )}
                    </svg>
                  </span>
                </button>

                {isOpen && (
                  <div className="px-[20px] pb-[18px] md:px-[32px] md:pb-[22px] md:pr-[76px]">
                    <p
                      className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] md:leading-[1.6] text-[#111111A3] md:text-[#4A4A4A]`}
                    >
                      {item.mobileAnswer ? (
                        <>
                          <span className="md:hidden">{item.mobileAnswer}</span>
                          <span className="hidden md:inline">{item.answer}</span>
                        </>
                      ) : (
                        item.answer
                      )}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Still Have Questions CTA Banner */}
        <div className="w-full rounded-[14px] md:rounded-[20px] bg-[#111111] text-white px-[20px] py-[20px] md:px-[32px] md:py-[28px] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-[12px] md:gap-4">
          <div className="flex flex-col gap-[4px] md:gap-1">
            <h3 className={`${INTER} m-0 font-semibold md:font-bold text-[16px] leading-[1.4] md:leading-[1.3] text-white`}>
              Still have questions?
            </h3>
            <p className={`${INTER} m-0 font-normal text-[12px] md:text-[13px] leading-[1.5] text-[#FFFFFFB8] md:text-[#8A8A8A]`}>
              Our team will walk you through it on a short call.
            </p>
          </div>

          <Link
            href="#book-a-demo"
            className={`${INTER} w-full md:w-auto inline-flex items-center justify-center gap-[10px] h-[46px] py-[14px] px-[20px] rounded-[4px] bg-[#E6007E] md:h-[50px] md:pt-[16px] md:pr-[24px] md:pb-[16px] md:pl-[28px] md:bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold text-[15px] leading-[1.2] transition-colors whitespace-nowrap shrink-0`}
          >
            <span>Book a Demo</span>
            <Image
              src="/images/Business/ArrowRight.svg"
              alt=""
              width={16}
              height={16}
              className="btn-arrow w-[16px] h-[16px] shrink-0"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
