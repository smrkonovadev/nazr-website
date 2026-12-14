"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ANTON, INTER } from "@/components/home/shared";

interface QuizOption {
  id: string;
  title: string;
  description: string;
}

const STEP_1_OPTIONS: QuizOption[] = [
  {
    id: "colleges",
    title: "Colleges & Universities",
    description: "Students, staff, hostels and campus life",
  },
  {
    id: "corporates",
    title: "Corporates & Offices",
    description: "Employees, offices, commutes and work travel",
  },
  {
    id: "hotels",
    title: "Hotels, Hostels & Resorts",
    description: "Guests, bars and staff",
  },
  {
    id: "bars",
    title: "Bars, Clubs & Restaurants",
    description: "Nights out and the teams behind the bar",
  },
  {
    id: "events",
    title: "Events, Festivals & Concerts",
    description: "Crowds, artists and crew",
  },
  {
    id: "gyms",
    title: "Gyms & Fitness Studios",
    description: "Members, classes and community",
  },
  {
    id: "brands",
    title: "Brands, Clubs & Communities",
    description: "Member networks, societies and brand partnerships",
  },
  {
    id: "other",
    title: "Something else",
    description: "Skips the quiz and opens the enquiry form",
  },
];

const STEP_2_OPTIONS: QuizOption[] = [
  {
    id: "dashboard",
    title: "Campus & On-Site Response",
    description: "Live SOS alerts and partner dashboard visibility",
  },
  {
    id: "products",
    title: "Physical Safety Tools",
    description: "On Me sprays, Sip Check seals and co-branded kits",
  },
  {
    id: "app",
    title: "The NAZR App Layer",
    description: "Shield Mode, Trusted Circle and instant SOS",
  },
  {
    id: "workshops",
    title: "Workshops & Training",
    description: "Interactive awareness and self-defence sessions",
  },
  {
    id: "gifting",
    title: "Welcome & Event Kits",
    description: "Orientation packs, giveaways and guest amenities",
  },
  {
    id: "drinks",
    title: "Nightlife & Drink Safety",
    description: "Branded Sip Check seals for venues and festivals",
  },
  {
    id: "reporting",
    title: "Early Concern Reporting",
    description: "Anonymous hazard reports and safety broadcasts",
  },
  {
    id: "full",
    title: "The Full Ecosystem",
    description: "Combine products, app, dashboard and workshops",
  },
];

const STEP_3_OPTIONS: QuizOption[] = [
  {
    id: "pilot",
    title: "Start with a Pilot Group",
    description: "Test with one batch, hostel or department first",
  },
  {
    id: "rollout",
    title: "Campus or Org-Wide Rollout",
    description: "Launch across your entire community at once",
  },
  {
    id: "event",
    title: "For an Upcoming Event",
    description: "Fast turnaround for fests, orientations or offsites",
  },
  {
    id: "annual",
    title: "Annual Safety Partnership",
    description: "Year-round programme with reviews and certification",
  },
  {
    id: "cobrand",
    title: "Co-Branded Merchandise",
    description: "Custom packaging for your brand or venue",
  },
  {
    id: "workshop-first",
    title: "Begin with a Workshop",
    description: "Run an on-ground session before expanding",
  },
  {
    id: "api",
    title: "App / API Integration",
    description: "Embed NAZR safety tools into your existing flow",
  },
  {
    id: "explore",
    title: "Still Exploring Options",
    description: "Walk me through what works best for our budget",
  },
];

const MOBILE_ORG_PILLS = [
  { id: "colleges", label: "Colleges &\nUniversities" },
  { id: "corporates", label: "Corporates & Offices" },
  { id: "hotels", label: "Hotels & Resorts" },
  { id: "bars", label: "Bars & Clubs" },
  { id: "events", label: "Events & Festivals" },
  { id: "gyms", label: "Gyms & Communities" },
];

const MOBILE_SIZE_PILLS = [
  { id: "under-100", label: "Under 100" },
  { id: "100-500", label: "100 to 500" },
  { id: "500-2000", label: "500 to 2,000" },
  { id: "2000+", label: "2,000+" },
];

interface QuizStepConfig {
  step: 1 | 2 | 3;
  header: string;
  subHeading: string;
  options: QuizOption[];
}

const QUIZ_STEPS: QuizStepConfig[] = [
  {
    step: 1,
    header: "Which best describes your organisation?",
    subHeading: "Pick the closest match. You can tell us more later.",
    options: STEP_1_OPTIONS,
  },
  {
    step: 2,
    header: "What are you looking to put in place?",
    subHeading: "Choose your primary focus. You can combine layers later.",
    options: STEP_2_OPTIONS,
  },
  {
    step: 3,
    header: "How would you like to get started?",
    subHeading: "Step 3 options adapt to your organisation. Pick what fits best.",
    options: STEP_3_OPTIONS,
  },
];

export function BusinessSafetyPlanSection() {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [selectedOrg, setSelectedOrg] = useState<string>("colleges");
  const [selectedSize, setSelectedSize] = useState<string>("500-2000");
  const [selectedFocus, setSelectedFocus] = useState<string>("dashboard");
  const [selectedRollout, setSelectedRollout] = useState<string>("pilot");

  const activeConfig = QUIZ_STEPS[currentStep - 1];
  const progressPercent = (currentStep / 3) * 100;

  const activeSelection =
    currentStep === 1
      ? selectedOrg
      : currentStep === 2
      ? selectedFocus
      : selectedRollout;

  const selectedOrgTitle =
    STEP_1_OPTIONS.find((opt) => opt.id === selectedOrg)?.title ??
    "Colleges & Universities";

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSelectOption = (optionId: string) => {
    if (currentStep === 1) {
      setSelectedOrg(optionId);
      if (optionId === "other") {
        scrollToElement("your-safety-plan");
      }
    } else if (currentStep === 2) {
      setSelectedFocus(optionId);
    } else {
      setSelectedRollout(optionId);
    }
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep((prev) => (prev + 1) as 1 | 2 | 3);
    } else {
      scrollToElement("your-safety-plan");
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as 1 | 2 | 3);
    }
  };

  const handleStartOver = () => {
    setCurrentStep(1);
    setSelectedOrg("colleges");
    setSelectedFocus("dashboard");
    setSelectedRollout("pilot");
    scrollToElement("safety-plan-quiz");
  };

  return (
    <section
      id="safety-plan-quiz"
      aria-labelledby="safety-plan-heading"
      className="w-full bg-[#111111] text-white opacity-100 px-[16px] py-[48px] flex flex-col gap-[24px] md:w-[1440px] md:min-h-[1554px] md:p-[120px] md:gap-[56px]"
    >
      {/* ---------- Row 1: Intro Left + Interactive Quiz Card Right ---------- */}
      <div className="flex flex-col gap-[24px] md:w-[1200px] md:h-[644px] md:flex-row md:items-start md:gap-[64px]">
        {/* Left Column */}
        <div className="flex flex-col items-start gap-[16px] md:gap-0 md:flex-1 md:min-w-0">
          <p
            className={`${INTER} m-0 flex items-center gap-[12px] md:w-[233px] md:h-[14px] opacity-100 font-medium md:font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] md:text-[#EC008C] whitespace-nowrap`}
          >
            <span aria-hidden="true" className="block w-7 h-[2px] bg-[#E6007E] md:bg-[#EC008C] shrink-0" />
            BUILD YOUR SAFETY PLAN
          </p>

          <h2
            id="safety-plan-heading"
            className={`${ANTON} m-0 md:mt-4 font-normal text-[40px] leading-[1.05] tracking-[0] uppercase text-white md:text-[64px] md:leading-[72px]`}
          >
            <span className="md:hidden">
              SEE WHAT NAZR COULD
              <br />
              DO FOR YOU.
            </span>
            <span className="hidden md:inline">
              SEE WHAT NAZR
              <br />
              COULD DO FOR
              <br />
              YOU.
            </span>
          </h2>

          <p
            className={`${INTER} md:hidden m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#FFFFFFB8]`}
          >
            Three quick questions, a starting plan in 20 seconds.
          </p>

          <p
            className={`${INTER} hidden md:block m-0 mt-5 font-normal text-[16px] leading-[1.6] tracking-[0] text-[#BDBDBD]`}
          >
            Answer three quick questions and get a starting plan made for your
            organisation. It takes 20 seconds.
          </p>

          <button
            type="button"
            onClick={() => {
              setCurrentStep(1);
              scrollToElement("quiz-card-panel");
            }}
            className={`${INTER} hidden md:inline-flex mt-6 items-center justify-center gap-[10px] h-[50px] pt-[16px] pr-[24px] pb-[16px] pl-[28px] rounded-[999px] bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold text-[15px] leading-[1.2] tracking-[0] transition-colors cursor-pointer whitespace-nowrap`}
          >
            <span>Build My Plan</span>
            <Image
              src="/images/Business/ArrowRight.svg"
              alt=""
              width={16}
              height={16}
              className="w-[16px] h-[16px] shrink-0"
            />
          </button>

          <p
            className={`${INTER} hidden md:block m-0 mt-4 font-normal text-[12px] leading-[1.5] tracking-[0] text-[#8A8A8A] max-w-[360px]`}
          >
            Rules-based logic, no prices. Step 3 options change with Step 1.
            &ldquo;Something else&rdquo; skips the quiz to the form.
          </p>
        </div>

        {/* Right Side Quiz Card */}
        <div
          id="quiz-card-panel"
          className="w-full bg-white text-[#111111] rounded-[16px] md:rounded-[24px] opacity-100 p-[20px] flex flex-col gap-[16px] md:gap-[20px] md:w-[736px] md:h-[644px] md:py-[32px] md:px-[36px] shrink-0"
        >
          {/* Mobile Quiz Body */}
          <div className="flex flex-col gap-[16px] md:hidden">
            {/* Step Progress */}
            <div className="flex flex-col gap-[8px]">
              <span
                className={`${INTER} font-medium text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E]`}
              >
                STEP 1 OF 3
              </span>
              <div className="w-full h-[6px] rounded-[3px] bg-[#E5E5E5] overflow-hidden">
                <div
                  className="h-full bg-[#E6007E] rounded-[3px]"
                  style={{ width: "33.333%" }}
                />
              </div>
            </div>

            {/* Question 1 */}
            <div className="flex flex-col gap-[10px]">
              <h3
                className={`${INTER} m-0 font-semibold text-[15px] leading-[1.3] tracking-[0] text-[#111111]`}
              >
                Which best describes your organisation?
              </h3>
              <div className="grid grid-cols-2 gap-[8px]">
                {MOBILE_ORG_PILLS.map((pill) => {
                  const isSelected = selectedOrg === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setSelectedOrg(pill.id)}
                      aria-pressed={isSelected}
                      className={`${INTER} w-full min-h-[42px] py-[10px] px-[12px] rounded-[999px] flex items-center justify-center text-center text-[12px] leading-[1.25] whitespace-pre-line transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#E6007E14] border-2 border-[#E6007E] font-medium text-[#111111]"
                          : "bg-white border-[1.5px] border-[#1111111F] font-normal text-[#111111]"
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Question 2 */}
            <div className="flex flex-col gap-[10px]">
              <h3
                className={`${INTER} m-0 font-semibold text-[15px] leading-[1.3] tracking-[0] text-[#111111]`}
              >
                How many people do you look after?
              </h3>
              <div className="grid grid-cols-2 gap-[8px]">
                {MOBILE_SIZE_PILLS.map((pill) => {
                  const isSelected = selectedSize === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setSelectedSize(pill.id)}
                      aria-pressed={isSelected}
                      className={`${INTER} w-full min-h-[40px] py-[10px] px-[12px] rounded-[999px] flex items-center justify-center text-center text-[12px] leading-[1.25] transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#E6007E14] border-2 border-[#E6007E] font-medium text-[#111111]"
                          : "bg-white border-[1.5px] border-[#1111111F] font-normal text-[#111111]"
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollToElement("your-safety-plan")}
              className={`${INTER} w-full h-[46px] rounded-[4px] bg-[#E6007E] hover:bg-[#cc0070] text-white font-semibold text-[15px] leading-[1.2] inline-flex items-center justify-center gap-[10px] transition-colors cursor-pointer`}
            >
              <span>Build My Plan</span>
              <Image
                src="/images/Business/ArrowRight.svg"
                alt=""
                width={16}
                height={16}
                className="w-[16px] h-[16px] shrink-0"
              />
            </button>
          </div>

          {/* Desktop Quiz Body */}
          <div className="hidden md:flex md:flex-col md:flex-1 md:gap-[20px]">
            {/* Step Progress */}
            <div className="flex flex-col gap-2.5">
              <span
                className={`${INTER} font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
              >
                STEP {currentStep} OF 3
              </span>
              <div className="w-full h-[4px] rounded-full bg-[#E5E5E5] overflow-hidden">
                <div
                  className="h-full bg-[#EC008C] rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Quiz Header & Sub-heading */}
            <div className="flex flex-col gap-1.5">
              <h3
                className={`${INTER} m-0 font-bold text-[22px] leading-[1.3] tracking-[0] text-[#111111]`}
              >
                {activeConfig.header}
              </h3>
              <p
                className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#666666]`}
              >
                {activeConfig.subHeading}
              </p>
            </div>

            {/* 2x4 Question Options Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[11px]">
              {activeConfig.options.map((option) => {
                const isSelected = activeSelection === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleSelectOption(option.id)}
                    aria-pressed={isSelected}
                    className={`${INTER} w-full md:w-[326.5px] min-h-[74px] md:h-[74px] py-[14px] px-[18px] rounded-[12px] border-2 text-left flex flex-col justify-center gap-[4px] opacity-100 transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#FFEDF7] border-[#EC008C]"
                        : "bg-white border-[#E5E5E5] hover:border-[#EC008C]/50"
                    }`}
                  >
                    <span className="font-semibold text-[14px] leading-[1.25] text-[#111111]">
                      {option.title}
                    </span>
                    <span className="font-normal text-[12px] leading-[1.35] text-[#666666]">
                      {option.description}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Footer Navigation (Back / Next) */}
            <div className="mt-auto pt-2 flex items-center justify-between">
              <button
                type="button"
                onClick={handleBack}
                disabled={currentStep === 1}
                className={`${INTER} inline-flex items-center gap-2 text-[14px] font-medium transition-colors ${
                  currentStep === 1
                    ? "text-[#A3A3A3] cursor-not-allowed"
                    : "text-[#4A4A4A] hover:text-[#111111] cursor-pointer"
                }`}
              >
                <span aria-hidden="true">&larr;</span>
                <span>Back</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                className={`${INTER} inline-flex items-center justify-center gap-[10px] h-[46px] px-7 rounded-[999px] bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold text-[15px] leading-[1.2] transition-colors cursor-pointer`}
              >
                <span>{currentStep === 3 ? "See My Plan" : "Next"}</span>
                <Image
                  src="/images/Business/ArrowRight.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="w-[16px] h-[16px] shrink-0"
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Row 2: Generated Plan Cards ---------- */}
      <div id="your-safety-plan" className="flex flex-col gap-[12px] md:gap-0">
        {/* Mobile 3 Stacked Result Cards + Note */}
        <div className="flex flex-col gap-[12px] md:hidden">
          <div className="w-full min-h-[110px] rounded-[14px] bg-[#FFFFFF0F] p-[20px] flex flex-col gap-[8px]">
            <div className={`${INTER} flex items-center gap-[10px]`}>
              <span className="font-semibold text-[12px] leading-[1.2] text-[#E6007E]">
                01
              </span>
              <span className="font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E]">
                RECOMMENDED FOR YOU
              </span>
            </div>
            <p
              className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#FFFFFFE0]`}
            >
              Institution Layer, Partner Dashboard and Workshops.
            </p>
          </div>

          <div className="w-full min-h-[110px] rounded-[14px] bg-[#FFFFFF0F] p-[20px] flex flex-col gap-[8px]">
            <div className={`${INTER} flex items-center gap-[10px]`}>
              <span className="font-semibold text-[12px] leading-[1.2] text-[#E6007E]">
                02
              </span>
              <span className="font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E]">
                WHAT YOU GET
              </span>
            </div>
            <p
              className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#FFFFFFE0]`}
            >
              A branded app space, the dashboard, workshops and a programme review.
            </p>
          </div>

          <div className="w-full min-h-[110px] rounded-[14px] bg-[#FFFFFF0F] p-[20px] flex flex-col gap-[8px]">
            <div className={`${INTER} flex items-center gap-[10px]`}>
              <span className="font-semibold text-[12px] leading-[1.2] text-[#E6007E]">
                03
              </span>
              <span className="font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E]">
                BEST WAY TO START
              </span>
            </div>
            <p
              className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#FFFFFFE0]`}
            >
              Start with a pilot group, then roll out in phases.
            </p>
          </div>

          <p
            className={`${INTER} m-0 pt-[4px] font-normal text-[12px] leading-[1.5] tracking-[0] text-[#8A8A8A]`}
          >
            A starting point. Your final plan is tailored after a short call.
          </p>
        </div>

        {/* Desktop Generated Plan Card */}
        <div
          className="hidden md:flex w-full rounded-[24px] border-[1.5px] border-[#EC008C]/75 bg-[#252525] opacity-100 flex-col gap-[24px] md:w-[1200px] md:min-h-[614px] md:pt-[44px] md:pr-[48px] md:pb-[40px] md:pl-[48px]"
        >
        <span
          className={`${INTER} inline-flex items-center justify-center w-[109px] h-[28px] py-[6px] px-[12px] rounded-[999px] border border-[#EC008C]/60 opacity-100 font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C] whitespace-nowrap`}
        >
          YOUR PLAN
        </span>

        <div className="flex flex-col gap-2">
          <h3
            className={`${ANTON} m-0 font-normal text-[28px] md:text-[32px] leading-[1] tracking-[0] uppercase text-white`}
          >
            YOUR NAZR PLAN FOR {selectedOrgTitle.toUpperCase()}
          </h3>
          <p
            className={`${INTER} m-0 font-normal text-[15px] md:text-[16px] leading-[1.6] tracking-[0] text-[#BDBDBD]`}
          >
            Based on what you told us, here&apos;s where we&apos;d start.
          </p>
        </div>

        {/* 3 Plan Detail Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-[25px]">
          {/* Card 1 */}
          <div className="w-full rounded-[16px] bg-[#141414] p-[24px] flex flex-col gap-[12px] opacity-100 md:w-[351px] md:min-h-[250px]">
            <h4
              className={`${INTER} m-0 font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
            >
              RECOMMENDED FOR YOU
            </h4>
            <div
              className={`${INTER} flex flex-col gap-3 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#E5E5E5]`}
            >
              <div>
                <p className="m-0 font-semibold text-white">
                  Institution Layer and Partner Dashboard
                </p>
                <p className="m-0 text-[#BDBDBD]">
                  SOS alerts reach your campus team and the student&apos;s own contacts,
                  depending on where they are.
                </p>
              </div>
              <div>
                <p className="m-0 font-semibold text-white">Workshops</p>
                <p className="m-0 text-[#BDBDBD]">
                  Game-based sessions that build confidence, not fear.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="w-full rounded-[16px] bg-[#141414] p-[24px] flex flex-col gap-[12px] opacity-100 md:w-[351px] md:min-h-[250px]">
            <h4
              className={`${INTER} m-0 font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
            >
              WHAT YOU GET
            </h4>
            <p
              className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#E5E5E5]`}
            >
              A branded app space, the partner dashboard, workshops and a programme
              review.
            </p>
          </div>

          {/* Card 3 */}
          <div className="w-full rounded-[16px] bg-[#141414] p-[24px] flex flex-col gap-[12px] opacity-100 md:w-[351px] md:min-h-[250px]">
            <h4
              className={`${INTER} m-0 font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
            >
              BEST WAY TO START
            </h4>
            <p
              className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#E5E5E5]`}
            >
              Start with a pilot group, then roll out in phases.
            </p>
          </div>
        </div>

        {/* Disclaimer Below Cards */}
        <p
          className={`${INTER} m-0 font-normal text-[12px] leading-[1.5] tracking-[0] text-[#8A8A8A]`}
        >
          This is a starting point. Your final plan and proposal are tailored to you
          after a short call.
        </p>

        {/* Action Buttons */}
        <div className={`${INTER} flex flex-wrap items-center gap-4 pt-1`}>
          <Link
            href="#book-demo"
            className="inline-flex items-center justify-center gap-[10px] h-[50px] pt-[16px] pr-[24px] pb-[16px] pl-[28px] rounded-[999px] bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold text-[15px] leading-[1.2] transition-colors whitespace-nowrap"
          >
            <span>Book a Demo for This Plan</span>
            <Image
              src="/images/Business/ArrowRight.svg"
              alt=""
              width={16}
              height={16}
              className="w-[16px] h-[16px] shrink-0"
            />
          </Link>

          <Link
            href="#book-demo"
            className="inline-flex items-center justify-center gap-[10px] h-[50px] pt-[16px] pr-[24px] pb-[16px] pl-[28px] rounded-[999px] border border-white/60 hover:bg-white/10 text-white font-semibold text-[15px] leading-[1.2] transition-colors whitespace-nowrap"
          >
            <span>Email Me This Plan</span>
            <Image
              src="/images/Business/ArrowRight.svg"
              alt=""
              width={16}
              height={16}
              className="w-[16px] h-[16px] shrink-0"
            />
          </Link>

          <button
            type="button"
            onClick={handleStartOver}
            className="text-[14px] font-medium text-[#BDBDBD] hover:text-white transition-colors px-2 py-2 cursor-pointer"
          >
            Start over
          </button>
        </div>
        </div>
      </div>
    </section>
  );
}
