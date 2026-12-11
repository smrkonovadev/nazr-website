import Image from "next/image";
import Link from "next/link";
import { ANTON, INTER } from "@/components/home/shared";
import { MOBILE_ASSETS, MobileButton, MobileIconBox, MobileSectionHeader } from "./BusinessMobile";

const PRIVACY_ITEMS = [
  "Data hosted in India",
  "Built in line with India's DPDP Act",
  "Location shared only during Shield Mode or an SOS",
  "Audio recorded only during an active SOS",
  "People choose who's in their Trusted Circle",
  "Data deleted on request",
] as const;

function FlagIcon() {
  return (
    <svg viewBox="0 0 22 22" fill="none" className="w-[22px] h-[22px]" aria-hidden="true">
      <path
        d="M4.5 13.5C4.5 13.5 5.4 12.6 8.1 12.6C10.8 12.6 12.6 14.4 15.3 14.4C18 14.4 18.9 13.5 18.9 13.5V3.6C18.9 3.6 18 4.5 15.3 4.5C12.6 4.5 10.8 2.7 8.1 2.7C5.4 2.7 4.5 3.6 4.5 3.6V13.5Z"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 19.3V13.5"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AccessibilityIcon() {
  return (
    <svg viewBox="0 0 22 22" fill="none" className="w-[22px] h-[22px]" aria-hidden="true">
      <circle cx="11" cy="5" r="1.75" stroke="white" strokeWidth="1.8" />
      <path
        d="M7.5 9.2H14.5M11 9.2V13.2M9.2 13.2C7.4 13.5 6.2 15.1 6.4 16.9C6.6 18.6 8.1 19.8 9.8 19.8C11.3 19.8 12.5 18.8 12.9 17.5M11 13.2L14.8 14.2L16.2 18.2"
        stroke="white"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PinkLockIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="w-[14px] h-[14px] shrink-0" aria-hidden="true">
      <rect
        x="3"
        y="7"
        width="10"
        height="7"
        rx="1.5"
        stroke="#EC008C"
        strokeWidth="1.5"
      />
      <path
        d="M5.2 7V5.2C5.2 3.65 6.45 2.4 8 2.4C9.55 2.4 10.8 3.65 10.8 5.2V7"
        stroke="#EC008C"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ---------- Mobile (Figma "07 India Experts", node 426:16218) ----------

const MOBILE_CREDIBILITY = [
  [
    { title: "Works with what you have", description: "As-is, via API, or under your brand." },
    { title: "Care beyond your premises", description: "On site and on the move." },
  ],
  [
    { title: "Built for India", description: "India's campuses, nights out and helplines." },
    { title: "Inclusive by design", description: "Simpler layouts, accessibility built in." },
  ],
] as const;

const MOBILE_COMPLIANCE = [
  "Data hosted in India",
  "Built in line with India's DPDP Act",
  "Location shared only in Shield Mode or SOS",
  "Audio recorded only during an active SOS",
  "People choose their Trusted Circle",
  "Data deleted on request",
] as const;

function WhyDifferentMobile() {
  return (
    <div className={`${INTER} md:hidden flex flex-col gap-6`}>
      <MobileSectionHeader
        eyebrow="What Makes NAZR Different"
        title="Designed by experts. Built for India."
        intro="India's first integrated women's safety ecosystem."
      />

      <article className="flex flex-col items-start gap-3 rounded-[16px] bg-[#111111] p-5">
        <MobileIconBox icon="icon-shield-lg.svg" width={19.412} height={22} boxClass="w-11 h-11" />
        <h3 className={`${ANTON} m-0 text-[24px] leading-[1.1] text-white`}>EXPERT-LED, NOT OFF-THE-SHELF</h3>
        <p className="m-0 text-[14px] leading-[1.55] text-white/72">
          Psychologists, legal experts and self-defence coaches shape every programme.
        </p>
      </article>

      <div className="flex flex-col gap-2">
        {MOBILE_CREDIBILITY.map((row, rowIndex) => (
          <div key={row[0].title} className="flex items-start gap-2">
            {row.map((item, i) => (
              <article key={item.title} className="flex-1 min-w-0 flex flex-col gap-1.5 rounded-[14px] bg-white p-4">
                <span className="font-semibold text-[15px] leading-[1.2] text-[#E6007E]">
                  {String(rowIndex * 2 + i + 1).padStart(2, "0")}
                </span>
                <h3 className="m-0 font-semibold text-[14px] leading-[1.35] text-[#111111]">{item.title}</h3>
                <p className="m-0 text-[12px] leading-[1.5] text-[#111111]/64">{item.description}</p>
              </article>
            ))}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 rounded-[16px] bg-[#111111] p-5">
        <h3 className={`${ANTON} m-0 text-[24px] leading-[1.1] text-white`}>CERTIFIED · TESTED · COMPLIANT</h3>
        <p className="m-0 text-[12px] leading-[1.5] text-white/72">
          Privacy, built in. Safety should never cost privacy.
        </p>
        <ul role="list" className="list-none m-0 p-0 flex flex-col gap-3">
          {MOBILE_COMPLIANCE.map((item) => (
            <li key={item} className="flex items-center gap-2 text-[12px] leading-[1.5] text-white">
              <Image src={`${MOBILE_ASSETS}/icon-check.svg`} alt="" width={18} height={18} className="w-[18px] h-[18px] shrink-0" />
              <span className="flex-1 min-w-0">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <MobileButton href="/support">Book a Demo</MobileButton>
    </div>
  );
}

export function BusinessWhyDifferentSection() {
  return (
    <section
      aria-labelledby="why-different-heading"
      className="w-full bg-[#F5F5F5] text-[#111111] opacity-100 px-4 py-12 flex flex-col gap-10 md:w-[1440px] md:min-h-[1441px] md:p-[120px] md:gap-[56px]"
    >
      <WhyDifferentMobile />

      {/* ---------- Row 1: Header + Right Intro ---------- */}
      <div className="max-md:hidden flex flex-col gap-6 md:w-[1200px] md:flex-row md:items-start md:justify-between md:gap-[64px]">
        <div className="flex flex-col items-start md:flex-1">
          <p
            className={`${INTER} m-0 mb-3 flex items-center gap-3 font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
          >
            <span aria-hidden="true" className="block w-7 h-[2px] bg-[#EC008C]" />
            WHAT MAKES NAZR DIFFERENT
          </p>

          <h2
            id="why-different-heading"
            className={`${ANTON} m-0 font-normal text-[38px] leading-[1.08] tracking-[0] uppercase text-[#111111] md:text-[64px] md:leading-[72px]`}
          >
            DESIGNED BY EXPERTS. BUILT
            <br />
            FOR INDIA.
          </h2>
        </div>

        <p
          className={`${INTER} m-0 font-normal text-[15px] md:text-[16px] leading-[1.6] tracking-[0] text-[#4A4A4A] md:w-[440px] md:shrink-0 md:pt-[28px]`}
        >
          NAZR is India&apos;s first integrated women&apos;s safety ecosystem, built
          around the people who use it and the organisations that look after them.
        </p>
      </div>

      {/* ---------- Row 2: Bento Grid (Large Dark Card + 2x2 White Cards) ---------- */}
      <div className="max-md:hidden grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-[24px] md:w-[1200px]">
        {/* Large Left Card */}
        <article className="w-full min-h-[360px] md:w-[588px] md:min-h-[596px] rounded-[20px] bg-[#0B0B0B] text-white p-7 md:p-[40px] flex flex-col justify-end gap-4">
          <span className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-[12px] bg-[#EC008C] shrink-0">
            <Image
              src="/images/Business/Award.svg"
              alt=""
              width={22}
              height={22}
              className="w-[22px] h-[22px]"
            />
          </span>

          <h3 className={`${INTER} m-0 font-bold text-[20px] leading-[1.3] text-white`}>
            Expert-led, not off-the-shelf
          </h3>

          <p className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] text-[#BDBDBD] max-w-[460px]`}>
            Psychologists, legal experts and self-defence coaches shape every
            programme, from what a workshop teaches to how an alert is worded.
          </p>
        </article>

        {/* Right 2x2 White Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-[24px]">
          <article className="bg-white rounded-[20px] p-6 md:p-[28px] flex flex-col gap-3.5">
            <span className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-[12px] bg-[#EC008C] shrink-0">
              <Image
                src="/images/Business/Plug.svg"
                alt=""
                width={22}
                height={22}
                className="w-[22px] h-[22px]"
              />
            </span>
            <h3 className={`${INTER} m-0 font-bold text-[16px] leading-[1.35] text-[#111111]`}>
              Works with what you have
            </h3>
            <p className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] text-[#4A4A4A]`}>
              No need to replace your systems. Use NAZR as it is, plug it into your
              existing app or tools through our API, or launch it under your own brand.
            </p>
          </article>

          <article className="bg-white rounded-[20px] p-6 md:p-[28px] flex flex-col gap-3.5">
            <Image
              src="/images/Business/Icon Box2.svg"
              alt=""
              width={44}
              height={44}
              className="w-[44px] h-[44px] rounded-[12px] shrink-0"
            />
            <h3 className={`${INTER} m-0 font-bold text-[16px] leading-[1.35] text-[#111111]`}>
              Care beyond your premises
            </h3>
            <p className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] text-[#4A4A4A]`}>
              People are supported on site and on the move. Alerts go to the right
              people based on where someone is, with clear roles for your team and
              their personal contacts.
            </p>
          </article>

          <article className="bg-white rounded-[20px] p-6 md:p-[28px] flex flex-col gap-3.5">
            <span className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-[12px] bg-[#EC008C] shrink-0">
              <FlagIcon />
            </span>
            <h3 className={`${INTER} m-0 font-bold text-[16px] leading-[1.35] text-[#111111]`}>
              Built for India
            </h3>
            <p className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] text-[#4A4A4A]`}>
              Made in India, designed around Indian campuses, workplaces and nights out,
              with India&apos;s helplines built into the app.
            </p>
          </article>

          <article className="bg-white rounded-[20px] p-6 md:p-[28px] flex flex-col gap-3.5">
            <span className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-[12px] bg-[#EC008C] shrink-0">
              <AccessibilityIcon />
            </span>
            <h3 className={`${INTER} m-0 font-bold text-[16px] leading-[1.35] text-[#111111]`}>
              Inclusive by design
            </h3>
            <p className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] text-[#4A4A4A]`}>
              Built so everyone can use it, with simpler layouts and accessibility
              features for people with disabilities.
            </p>
          </article>
        </div>
      </div>

      {/* ---------- Row 3: Dark PRIVACY, BUILT IN. Card ---------- */}
      <div className="max-md:hidden w-full md:w-[1200px] rounded-[20px] bg-[#111111] text-white p-6 md:px-[40px] md:py-[32px] flex flex-col gap-5">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h3
            className={`${ANTON} m-0 font-normal text-[26px] md:text-[32px] leading-[1] tracking-[0] uppercase text-white`}
          >
            PRIVACY, BUILT IN.
          </h3>
          <p className={`${INTER} m-0 font-normal text-[14px] leading-[1.5] text-[#8A8A8A]`}>
            Safety should never cost privacy.
          </p>
        </div>

        <ul
          role="list"
          className={`${INTER} list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-3.5`}
        >
          {PRIVACY_ITEMS.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-[13px] leading-[1.4] text-[#D4D4D4]">
              <PinkLockIcon />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- Row 4: Left-Aligned Book a Demo CTA ---------- */}
      <div className="max-md:hidden md:w-[1200px]">
        <Link
          href="/support"
          className={`${INTER} inline-flex items-center justify-center gap-[10px] h-[50px] pt-[16px] pr-[24px] pb-[16px] pl-[28px] rounded-[999px] bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold text-[15px] leading-[1.2] transition-colors whitespace-nowrap`}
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
