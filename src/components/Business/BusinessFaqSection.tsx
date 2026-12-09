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
}

const CATEGORIES: FaqCategory[] = [
  "Getting Started",
  "Pricing and Customisation",
  "Safety, Data and Documentation",
  "Logistics",
];

const FAQ_BY_CATEGORY: Record<FaqCategory, FaqItem[]> = {
  "Getting Started": [
    {
      question: "What kinds of organisations do you work with?",
      answer:
        "Colleges and universities, corporates, hotels, hostels and resorts, bars, clubs and restaurants, events and festivals, gyms and communities. If you look after people, we'd love to hear from you.",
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
      className="w-full bg-[#F5F5F5] text-[#111111] opacity-100 px-4 py-12 flex flex-col items-center gap-8 md:w-[1440px] md:min-h-[1105px] md:p-[120px] md:gap-[48px]"
    >
      {/* ---------- Centered Header ---------- */}
      <div className="flex flex-col items-center text-center gap-3 md:w-[1200px]">
        <p
          className={`${INTER} m-0 flex items-center justify-center gap-3 font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
        >
          <span aria-hidden="true" className="block w-7 h-[2px] bg-[#EC008C]" />
          FAQS
        </p>

        <h2
          id="business-faq-heading"
          className={`${ANTON} m-0 font-normal text-[40px] leading-[1.1] tracking-[0] uppercase text-[#111111] md:text-[64px] md:leading-[72px]`}
        >
          QUESTIONS, ANSWERED.
        </h2>

        <p
          className={`${INTER} m-0 font-normal text-[15px] md:text-[16px] leading-[1.6] tracking-[0] text-[#666666]`}
        >
          Can&apos;t find what you&apos;re looking for? Talk to our team.
        </p>
      </div>

      {/* ---------- Category Tabs ---------- */}
      <div
        role="tablist"
        aria-label="FAQ categories"
        className={`${INTER} bg-white border border-black/10 rounded-[24px] md:rounded-full p-1.5 flex flex-wrap md:flex-nowrap items-center justify-center gap-1`}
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
              className={`rounded-full px-5 py-2.5 text-[13px] leading-[1.2] transition-colors cursor-pointer whitespace-nowrap ${
                isActive
                  ? "bg-[#111111] text-white font-semibold"
                  : "text-[#4A4A4A] hover:text-[#111111] font-medium"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* ---------- Accordion Items ---------- */}
      <div className="w-full md:w-[880px] flex flex-col gap-3.5">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              className={`bg-white rounded-[16px] border-[1.5px] transition-colors ${
                isOpen
                  ? "border-[#EC008C]"
                  : "border-transparent hover:border-black/10"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <span
                  className={`${INTER} font-semibold text-[15px] md:text-[16px] leading-[1.4] text-[#111111]`}
                >
                  {item.question}
                </span>

                <span
                  aria-hidden="true"
                  className={`w-[30px] h-[30px] rounded-full shrink-0 inline-flex items-center justify-center text-[18px] leading-none transition-colors ${
                    isOpen
                      ? "bg-[#EC008C] text-white"
                      : "border border-[#111111]/60 text-[#111111]"
                  }`}
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {isOpen && (
                <div className="px-6 pb-5 pr-14">
                  <p
                    className={`${INTER} m-0 font-normal text-[14px] leading-[1.6] text-[#4A4A4A]`}
                  >
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ---------- Bottom Still Have Questions Card ---------- */}
      <div className="w-full md:w-[880px] rounded-[20px] bg-[#111111] text-white px-6 py-6 md:px-8 md:py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h3 className={`${INTER} m-0 font-bold text-[16px] leading-[1.3] text-white`}>
            Still have questions?
          </h3>
          <p className={`${INTER} m-0 font-normal text-[13px] leading-[1.5] text-[#8A8A8A]`}>
            Our team will walk you through it on a short call.
          </p>
        </div>

        <Link
          href="/support"
          className={`${INTER} inline-flex items-center justify-center gap-[10px] h-[50px] pt-[16px] pr-[24px] pb-[16px] pl-[28px] rounded-[999px] bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold text-[15px] leading-[1.2] transition-colors whitespace-nowrap shrink-0`}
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
      </div>
    </section>
  );
}
