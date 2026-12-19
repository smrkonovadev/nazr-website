import Image from "next/image";
import Link from "next/link";
import { ANTON, INTER } from "@/components/home/shared";

const MOBILE_METRICS = [
  { label: "24/7", description: "Alerts routed round the clock" },
  { label: "REAL-TIME", description: "Live view of every alert and report" },
  { label: "ONE SYSTEM", description: "Not ten calls and group chats" },
  { label: "EVERY ACTION", description: "Logged and time-stamped" },
] as const;

const PILLARS = [
  {
    number: "01",
    title: "One system, not ten",
    description:
      "Alerts, reports, broadcasts and logs in one place, instead of spreadsheets and group chats.",
  },
  {
    number: "02",
    title: "Faster, with fewer errors",
    description:
      "When a call comes in, the right people automatically see where they are and what went wrong.",
  },
  {
    number: "03",
    title: "A clear record",
    description:
      "An audit trail of every alert, action and call, saved automatically for reviews and reporting.",
  },
  {
    number: "04",
    title: "Patterns, not just incidents",
    description:
      "See where and when concerns come up, so you can act before they repeat.",
  },
] as const;

const CAPABILITIES_ROW_1 = [
  {
    number: "01",
    icon: "/images/Business/Icon Box6.svg",
    title: "Smart alert routing",
    description:
      "SOS alerts go to your on-campus team and the person's own contacts, or both, at whatever hour you need them to.",
    mobileDescription: "SOS reaches your team and their own contacts.",
  },
  {
    number: "02",
    icon: "/images/Business/Icon Box1.svg",
    title: "Instant broadcasts",
    description:
      "Send announcements to specific teams, groups or locations in seconds.",
    mobileDescription: "Reach everyone, or one group, in seconds.",
  },
  {
    number: "03",
    icon: "/images/Business/Icon Box2.svg",
    title: "Zones and presence rules",
    description:
      "Mark areas as no-go and set check-in or presence rules for the spaces you manage.",
    mobileDescription: "Mark no-go areas, set check-ins.",
  },
] as const;

const CAPABILITIES_ROW_2 = [
  {
    number: "04",
    icon: "/images/Business/Icon Box3.svg",
    title: "Concern reports",
    description:
      "People can raise a concern anonymously if they want to, or look for someone nearby.",
    mobileDescription: "Raised anonymously, surfaced early.",
  },
  {
    number: "05",
    icon: "/images/Business/Icon Box4.svg",
    title: "Hazard reports",
    description:
      "Anyone can flag a broken light, a lift or a dark path for your team to verify and action.",
    mobileDescription: "Flag a fire or broken light to verify.",
  },
  {
    number: "06",
    icon: "/images/Business/Icon Box5.svg",
    title: "Logs and reports",
    description:
      "A time-stamped record of everything, with clear charts for management reviews.",
    mobileDescription: "Time-stamped history for reviews.",
  },
] as const;

const MOBILE_CAPABILITIES = [...CAPABILITIES_ROW_1, ...CAPABILITIES_ROW_2] as const;

const PLUG_AND_PLAY_CARDS = [
  {
    icon: "/images/Business/Layers.svg",
    title: "Modular",
    description: "Start with only what you need, and add more as you grow.",
    mobileDescription: "Switch on only what you need.",
  },
  {
    icon: "/images/Business/Users.svg",
    title: "Profile-based",
    description:
      "Pick the access to match the people: they get to see everything they need to, and nothing they don't.",
    mobileDescription: "Everyone sees only what matters to them.",
  },
  {
    icon: "/images/Business/Shield.svg",
    title: "Branded",
    description:
      "Your logo in the NAZR app, your own app or inside your portals.",
    mobileDescription: "Your logo in the app, verified logins.",
  },
] as const;

const EXTRA_CHIPS = [
  "A CUSTOM APP BUILT FOR YOUR ORGANISATION, WHICH WE MAINTAIN",
  "YOUR LOGO, COLOURS AND WORKFLOWS THROUGHOUT",
  "DEDICATED SUPPORT BY EMAIL",
  "INTEGRATIONS WITH YOUR EXISTING SYSTEMS",
  "LIMITS ON ACCESS THAT RESTRICT DATA TO THE PEOPLE WHO NEED THEM",
] as const;

export function BusinessDashboardSection() {
  return (
    <section
      aria-labelledby="partner-dashboard-heading"
      className="w-full bg-[#F5F5F5] text-[#111111] opacity-100 px-[16px] py-12 flex flex-col gap-6 md:w-[1434px] md:mx-auto md:px-[120px] md:py-20 md:gap-10"
    >
      {/* ---------- Row 1: Header + Right Intro ---------- */}
      <div className="flex flex-col gap-[16px] md:w-[1194px] md:min-h-[192px] md:flex-row md:items-start md:justify-between md:gap-[64px] opacity-100">
        <div className="flex flex-col items-start gap-[16px] md:gap-0 md:flex-1">
          {/* The 28px "Pilots open" pill centres the eyebrow in this row, so 9px under the row puts the
              eyebrow text 16px above the heading. */}
          <div className="flex flex-wrap items-center gap-3 md:mb-[9px]">
            <p
              className={`translate-y-0 md:translate-y-[4.3px] ${INTER} m-0 flex items-center gap-[16px] text-[16px] font-bold leading-none tracking-normal uppercase text-[#E6007E] md:text-[#EC008C]`}
            >
              <span aria-hidden="true" className="block w-7 h-[2px] bg-[#E6007E] md:bg-[#EC008C]" />
              PARTNER DASHBOARD
            </p>
            <span
              className={`${INTER} hidden md:inline-flex items-center justify-center h-[28px] px-[12px] py-[6px] rounded-[999px] border border-[#EC008C]/60 font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C] whitespace-nowrap`}
            >
              PILOTS OPEN
            </span>
          </div>

          <h2
            id="partner-dashboard-heading"
            className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] tracking-[0] uppercase text-[#111111] md:text-[64px] md:leading-[72px]`}
          >
            EVERY ALERT, REPORT AND{" "}
            <br className="hidden md:block" />
            RESPONSE. ONE DASHBOARD.
          </h2>

          <p
            className={`${INTER} md:hidden m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#111111A3]`}
          >
            Swap scattered calls, WhatsApp groups and spreadsheets for one system built
            around your team.
          </p>

          <span
            className={`${INTER} md:hidden inline-flex items-center justify-center w-[121px] h-[28px] px-[12px] py-[6px] rounded-[999px] border border-[#E6007E] font-medium text-[11px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] whitespace-nowrap`}
          >
            PILOTS OPEN
          </span>
        </div>

        <p
          className={`${INTER} hidden md:block m-0 font-normal text-[16px] leading-[1.6] tracking-[0] text-[#5C5C5C] md:w-[440px] md:shrink-0 md:pt-[28px]`}
        >
          Safety shouldn&apos;t sit across spreadsheet tabs, WhatsApp groups and missed
          calls, and nothing should fall through the cracks. The NAZR Partner Dashboard
          is built around the same system, customised to your organisation, so your team
          responds faster, makes fewer mistakes and always has a record.
        </p>
      </div>

      {/* ---------- Row 2: Laptop & Phone Mockups ---------- */}
      <div className="w-full h-[192px] bg-white md:bg-transparent rounded-[16px] md:rounded-[24px] p-[16px] flex flex-row items-center justify-center gap-[12px] opacity-100 md:w-[1194px] md:h-[564px] md:p-[48px] md:gap-[48px]">
        <div className="relative flex-1 h-[156px] md:flex-none md:w-[720px] md:h-[450px] md:rounded-[18px] md:p-[15px] opacity-100 shrink-0 overflow-hidden flex items-center justify-center">
          <Image
            src="/images/Business/Laptop Group.png"
            alt="NAZR Partner Dashboard displayed on a laptop"
            width={720}
            height={450}
            className="w-full h-full object-contain"
          />
        </div>
        <div className="relative w-[108px] h-[144px] rounded-[14px] md:w-[330px] md:h-[440px] md:rounded-[24px] shrink-0 overflow-hidden">
          {/* A real photo of the app in hand (no headline text baked in), cropped to the phone. */}
          <Image
            src="/images/Business/phone-shield-mode.jpg"
            alt="Hands holding a phone with the NAZR app open on Shield Mode"
            fill
            sizes="(max-width: 767px) 108px, 330px"
            className="object-cover object-[82%_50%]"
          />
        </div>
      </div>

      {/* ---------- Row 3: Admin View & Team View Preview Cards (Desktop only) ---------- */}
      <div className="hidden md:grid md:grid-cols-2 gap-6 opacity-100 md:w-[1194px] md:h-[170px] md:gap-[24px]">
        <div className="bg-white rounded-[16px] p-[20px] flex items-center gap-[20px] opacity-100 md:w-[585px] md:h-[170px]">
          <div className="relative w-[130px] h-[100px] md:w-[180px] md:h-[130px] rounded-[10px] overflow-hidden shrink-0 bg-[#F5F5F5] border border-black/10">
            <Image
              src="/images/Business/Image Placeholder(2).png"
              alt="Admin view live route tracking"
              fill
              sizes="180px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-1.5 min-w-0">
            <h3
              className={`${INTER} m-0 font-semibold text-[18px] leading-[1.4] tracking-[0] text-[#111111]`}
            >
              Admin view
            </h3>
            <p
              className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#5C5C5C]`}
            >
              See everywhere in one view, live on your screen.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-[16px] p-[20px] flex items-center gap-[20px] opacity-100 md:w-[585px] md:h-[170px]">
          <div className="relative w-[130px] h-[100px] md:w-[180px] md:h-[130px] rounded-[10px] overflow-hidden shrink-0 bg-[#111111]">
            <Image
              src="/images/Business/Image Placeholder (1).png"
              alt="Team view response coordination"
              fill
              sizes="180px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-1.5 min-w-0">
            <h3
              className={`${INTER} m-0 font-semibold text-[18px] leading-[1.4] tracking-[0] text-[#111111]`}
            >
              Team view
            </h3>
            <p
              className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#5C5C5C]`}
            >
              Live SOS alerts, routed to the right team.
            </p>
          </div>
        </div>
      </div>

      {/* ---------- Mobile Row 4: 2x2 Key Metrics ---------- */}
      <div className="grid grid-cols-2 gap-[12px] md:hidden">
        {MOBILE_METRICS.map((metric) => (
          <div
            key={metric.label}
            className="border-t-2 border-[#E6007E] pt-[14px] flex flex-col gap-[6px]"
          >
            <h3
              className={`${ANTON} m-0 font-normal text-[28px] leading-[1.1] tracking-[0] uppercase text-[#E6007E]`}
            >
              {metric.label}
            </h3>
            <p
              className={`${INTER} m-0 font-normal text-[12px] leading-[1.5] tracking-[0] text-[#111111A3]`}
            >
              {metric.description}
            </p>
          </div>
        ))}
      </div>

      {/* ---------- Desktop Row 4: 4 Numbered Pillars ---------- */}
      <div className="hidden md:grid md:grid-cols-4 gap-6 opacity-100 md:w-[1194px] md:min-h-[151px] md:gap-[24px]">
        {PILLARS.map((pillar) => (
          <div
            key={pillar.number}
            className="border-t-2 border-[#EC008C] pt-[20px] flex flex-col gap-[10px] opacity-100 md:w-[280.5px] md:min-h-[151px]"
          >
            <span
              className={`${INTER} font-bold text-[16px] leading-[1.2] text-[#EC008C]`}
            >
              {pillar.number}
            </span>
            <h3
              className={`${INTER} m-0 font-semibold text-[18px] leading-[1.4] tracking-[0] text-[#111111]`}
            >
              {pillar.title}
            </h3>
            <p
              className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#5C5C5C]`}
            >
              {pillar.description}
            </p>
          </div>
        ))}
      </div>

      {/* ---------- Row 5 & Row 6: WHAT IT CAN DO ---------- */}
      <div className="flex flex-col gap-[12px] md:gap-6 md:w-[1194px]">
        <p
          className={`${INTER} m-0 flex items-center gap-[16px] text-[16px] font-bold leading-none tracking-normal uppercase text-[#E6007E] md:text-[#EC008C]`}
        >
          <span aria-hidden="true" className="block md:hidden w-7 h-[2px] bg-[#E6007E]" />
          WHAT IT CAN DO
        </p>

        {/* Mobile List of 6 Compact Cards */}
        <div className="flex flex-col gap-[8px] md:hidden">
          {MOBILE_CAPABILITIES.map((cap) => (
            <div
              key={cap.number}
              className="w-full min-h-[72px] rounded-[14px] p-[16px] bg-white flex items-center gap-[12px]"
            >
              <div className="w-[40px] h-[40px] rounded-[12px] bg-[#E6007E] flex items-center justify-center shrink-0 overflow-hidden">
                <Image
                  src={cap.icon}
                  alt=""
                  width={40}
                  height={40}
                  className="w-[40px] h-[40px] object-contain"
                />
              </div>
              <div className="flex flex-col gap-[2px] min-w-0">
                <div className={`${INTER} flex items-center gap-[8px]`}>
                  <span className="font-bold text-[16px] leading-[1.3] text-[#E6007E]">
                    {cap.number}
                  </span>
                  <h3 className="m-0 font-semibold text-[15px] leading-[1.3] tracking-[0] text-[#111111]">
                    {cap.title}
                  </h3>
                </div>
                <p
                  className={`${INTER} m-0 font-normal text-[12px] leading-[1.5] tracking-[0] text-[#111111A3]`}
                >
                  {cap.mobileDescription}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Row 5 */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 opacity-100 md:w-[1194px] md:min-h-[243px] md:gap-[24px]">
          {CAPABILITIES_ROW_1.map((cap) => (
            <div
              key={cap.title}
              className="bg-white rounded-[16px] pt-[28px] pr-[28px] pb-[32px] pl-[28px] flex flex-col items-start gap-[14px] opacity-100 md:w-[382px] md:min-h-[243px]"
            >
              <Image
                src={cap.icon}
                alt=""
                width={44}
                height={44}
                className="w-[44px] h-[44px] rounded-[12px] shrink-0"
              />
              <h3
                className={`${INTER} m-0 font-semibold text-[18px] leading-[1.4] tracking-[0] text-[#111111]`}
              >
                {cap.title}
              </h3>
              <p
                className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#5C5C5C]`}
              >
                {cap.description}
              </p>
            </div>
          ))}
        </div>

        {/* Desktop Row 6 */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 opacity-100 md:w-[1194px] md:min-h-[243px] md:gap-[24px]">
          {CAPABILITIES_ROW_2.map((cap) => (
            <div
              key={cap.title}
              className="bg-white rounded-[16px] pt-[28px] pr-[28px] pb-[32px] pl-[28px] flex flex-col items-start gap-[14px] opacity-100 md:w-[382px] md:min-h-[243px]"
            >
              <Image
                src={cap.icon}
                alt=""
                width={44}
                height={44}
                className="w-[44px] h-[44px] rounded-[12px] shrink-0"
              />
              <h3
                className={`${INTER} m-0 font-semibold text-[18px] leading-[1.4] tracking-[0] text-[#111111]`}
              >
                {cap.title}
              </h3>
              <p
                className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#5C5C5C]`}
              >
                {cap.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- Row 7: Dark Card (YOU ARE NOT ALONE IN THIS / PLUG AND PLAY, MADE TO FIT.) ---------- */}
      <div className="w-full rounded-[16px] md:rounded-[24px] bg-[#161616] text-white p-[20px] md:w-[1194px] md:p-[48px] flex flex-col gap-[12px] md:gap-6">
        <div className="flex flex-col gap-2">
          <h3
            className={`${ANTON} m-0 font-normal text-[28px] md:text-[32px] leading-[1.1] md:leading-[1.05] tracking-[0] uppercase text-white`}
          >
            <span className="md:hidden">YOU ARE NOT ALONE IN THIS</span>
            <span className="hidden md:inline">PLUG AND PLAY, MADE TO FIT.</span>
          </h3>
          <p className={`${INTER} md:hidden m-0 font-normal text-[14px] leading-[1.55] text-[#FFFFFFB8]`}>
            Plug and play, made to fit. You choose the modules, the rules and who sees
            what.
          </p>
          <p className={`${INTER} hidden md:block m-0 font-normal text-[15px] leading-[1.6] text-[#BDBDBD]`}>
            Every partner gets a view put together around their own setup. You choose the
            modules, the roles and who sees what.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[8px] md:gap-[24px]">
          {PLUG_AND_PLAY_CARDS.map((card) => (
            <div
              key={card.title}
              className="min-h-[64px] md:min-h-0 rounded-[12px] md:rounded-[16px] bg-[#FFFFFF0F] md:bg-[#252525] p-[12px] md:p-[24px] flex flex-row md:flex-col items-center md:items-start gap-[12px] md:gap-3"
            >
              <span className="inline-flex items-center justify-center w-[40px] h-[40px] md:w-[44px] md:h-[44px] rounded-[12px] bg-[#E6007E] md:bg-[#EC008C] shrink-0">
                <Image
                  src={card.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="w-[20px] h-[20px] md:w-[22px] md:h-[22px]"
                />
              </span>
              <div className="flex flex-col gap-[2px] md:gap-2 min-w-0">
                <h4
                  className={`${INTER} m-0 font-semibold text-[15px] md:text-[18px] leading-[1.3] md:leading-[1.4] tracking-[0] text-white`}
                >
                  {card.title}
                </h4>
                <p
                  className={`${INTER} md:hidden m-0 font-normal text-[12px] leading-[1.5] tracking-[0] text-[#FFFFFFB8]`}
                >
                  {card.mobileDescription}
                </p>
                <p
                  className={`${INTER} hidden md:block m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#BDBDBD]`}
                >
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className={`${INTER} hidden md:block m-0 font-normal text-[13px] leading-[1.55] text-[#BDBDBD]`}>
          A live map with active zones, rules, and team contacts; a command centre for
          active check-ins and offline alerts; a location-based view for shift handovers
          and reports. Everything in one place for you.
        </p>
      </div>

      {/* ---------- AND WHEN YOU NEED Pill Chips (Desktop only) ---------- */}
      <div className="hidden md:flex flex-col gap-4 md:w-[1194px]">
        <p
          className={`${INTER} m-0 text-[16px] font-bold leading-none tracking-normal uppercase text-[#EC008C]`}
        >
          AND WHEN YOU NEED
        </p>

        <ul role="list" className={`${INTER} list-none m-0 p-0 flex flex-wrap gap-2.5`}>
          {EXTRA_CHIPS.map((chip) => (
            <li
              key={chip}
              className="inline-flex items-center justify-center rounded-[999px] border border-[#EC008C]/60 px-[14px] py-[8px] font-semibold text-[11px] md:text-[12px] leading-[1.2] tracking-[0.06em] uppercase text-[#EC008C]"
            >
              {chip}
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- Bottom Demo Prompt + CTA ---------- */}
      <div className="w-full rounded-[14px] bg-white p-[20px] flex flex-col items-stretch justify-between gap-[12px] md:w-[1194px] md:rounded-none md:bg-transparent md:p-0 md:pt-2 md:flex-row md:items-center md:gap-5">
        <p
          className={`${INTER} md:hidden m-0 font-semibold text-[16px] leading-[1.4] tracking-[0] text-[#111111]`}
        >
          See it built around your organisation in a 20-minute demo.
        </p>
        <p
          className={`${INTER} hidden md:block m-0 font-semibold text-[18px] leading-[1.4] tracking-[0] text-[#111111] opacity-100 md:w-[760px] md:min-h-[50px]`}
        >
          See it built around your organisation. Book a 20-minute demo and we&apos;ll
          walk you through it with your use case.
        </p>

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
    </section>
  );
}
