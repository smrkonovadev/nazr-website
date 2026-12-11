import Image from "next/image";
import Link from "next/link";
import { ANTON, INTER } from "@/components/home/shared";
import { MOBILE_ASSETS, MobileButton, MobileEyebrow, MobileIconBox, MobileSectionHeader } from "./BusinessMobile";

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
    icon: "/images/Business/Icon Box6.svg",
    title: "Smart alert routing",
    description:
      "SOS alerts go to your on-campus team and the person's own contacts, or both, at whatever hour you need them to.",
  },
  {
    icon: "/images/Business/Icon Box1.svg",
    title: "Instant broadcasts",
    description:
      "Send announcements to specific teams, groups or locations in seconds.",
  },
  {
    icon: "/images/Business/Icon Box2.svg",
    title: "Zones and presence rules",
    description:
      "Mark areas as no-go and set check-in or presence rules for the spaces you manage.",
  },
] as const;

const CAPABILITIES_ROW_2 = [
  {
    icon: "/images/Business/Icon Box3.svg",
    title: "Concern reports",
    description:
      "People can raise a concern anonymously if they want to, or look for someone nearby.",
  },
  {
    icon: "/images/Business/Icon Box4.svg",
    title: "Hazard reports",
    description:
      "Anyone can flag a broken light, a lift or a dark path for your team to verify and action.",
  },
  {
    icon: "/images/Business/Icon Box5.svg",
    title: "Logs and reports",
    description:
      "A time-stamped record of everything, with clear charts for management reviews.",
  },
] as const;

const PLUG_AND_PLAY_CARDS = [
  {
    icon: "/images/Business/Layers.svg",
    title: "Modular",
    description: "Start with only what you need, and add more as you grow.",
  },
  {
    icon: "/images/Business/Users.svg",
    title: "Profile-based",
    description:
      "Pick the access to match the people: they get to see everything they need to, and nothing they don't.",
  },
  {
    icon: "/images/Business/Shield.svg",
    title: "Branded",
    description:
      "Your logo in the NAZR app, your own app or inside your portals.",
  },
] as const;

const EXTRA_CHIPS = [
  "A CUSTOM APP BUILT FOR YOUR ORGANISATION, WHICH WE MAINTAIN",
  "YOUR LOGO, COLOURS AND WORKFLOWS THROUGHOUT",
  "DEDICATED SUPPORT BY EMAIL",
  "INTEGRATIONS WITH YOUR EXISTING SYSTEMS",
  "LIMITS ON ACCESS THAT RESTRICT DATA TO THE PEOPLE WHO NEED THEM",
] as const;

// ---------- Mobile (Figma "04 Command Dashboard", node 426:15980) ----------

const MOBILE_METRICS = [
  [
    { value: "24/7", label: "Alerts routed round the clock" },
    { value: "Real-Time", label: "Live view of every alert and report" },
  ],
  [
    { value: "One system", label: "Not ten calls and group chats" },
    { value: "Every action", label: "Logged and time-stamped" },
  ],
] as const;

const MOBILE_FEATURES = [
  { icon: "icon-bell.svg", title: "Smart alert routing", description: "SOS reaches your team and their own contacts." },
  { icon: "icon-mega.svg", title: "Instant broadcasts", description: "Reach everyone, or one group, in seconds." },
  { icon: "icon-pin.svg", title: "Zones and presence rules", description: "Mark no-go areas, set check-ins." },
  { icon: "icon-msg.svg", title: "Concern reports", description: "Raised anonymously, surfaced early." },
  { icon: "icon-alert.svg", title: "Hazard reports", description: "Flag a fire or broken light to verify." },
  { icon: "icon-file.svg", title: "Logs and reports", description: "Time-stamped history for reviews." },
] as const;

const MOBILE_PLUG_ITEMS = [
  { icon: "icon-layers.svg", width: 20, title: "Modular", description: "Switch on only what you need." },
  { icon: "icon-users.svg", width: 20, title: "Profile-based", description: "Everyone sees only what matters to them." },
  { icon: "icon-shield.svg", width: 17.647, title: "Branded", description: "Your logo in the app, verified logins." },
] as const;

function DashboardMobile() {
  return (
    <div className={`${INTER} md:hidden flex flex-col gap-6`}>
      <div className="flex flex-col items-start gap-4">
        <MobileSectionHeader
          eyebrow="Partner Dashboard"
          title="Every alert, report and response. One dashboard."
          intro="Swap scattered calls, WhatsApp groups and spreadsheets for one system built around your team."
        />
        <span className="rounded-[999px] border border-[#E6007E] px-3 py-1.5 font-medium text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] whitespace-nowrap">
          Pilots open
        </span>
      </div>

      {/* Device Mockup: laptop + phone */}
      <div className="flex items-end justify-center gap-2.5 overflow-hidden rounded-[16px] bg-white p-4">
        <div className="flex flex-col items-center shrink-0">
          <div className="rounded-[10px] bg-[#111111] p-1.5">
            <div className="relative w-[226px] h-[140px] overflow-hidden rounded-[6px]">
              <Image
                src={`${MOBILE_ASSETS}/dashboard-screen.png`}
                alt="NAZR Partner Dashboard screen"
                fill
                sizes="226px"
                className="object-cover"
              />
            </div>
          </div>
          <div className="w-[244px] h-2 rounded-[4px] bg-[#111111]/24" />
        </div>
        <div className="shrink-0 rounded-[14px] bg-[#111111] p-1">
          <div className="relative w-16 h-[136px] overflow-hidden rounded-[10px]">
            <Image
              src={`${MOBILE_ASSETS}/offer-app.png`}
              alt="Branded NAZR mobile app view"
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Metrics 2-col */}
      <div className="flex flex-col gap-3">
        {MOBILE_METRICS.map((row) => (
          <div key={row[0].value} className="flex gap-3">
            {row.map((metric) => (
              <div key={metric.value} className="flex-1 min-w-0 flex flex-col gap-1.5 border-t-2 border-[#E6007E] pt-3.5">
                <span className={`${ANTON} text-[28px] leading-[1.1] uppercase text-[#E6007E]`}>{metric.value}</span>
                <span className="text-[12px] leading-[1.5] text-[#111111]/64">{metric.label}</span>
              </div>
            ))}
          </div>
        ))}
      </div>

      <MobileEyebrow>What it can do</MobileEyebrow>

      <ol className="list-none m-0 p-0 flex flex-col gap-2">
        {MOBILE_FEATURES.map((feature, index) => (
          <li key={feature.title} className="flex items-center gap-3 rounded-[14px] bg-white p-4">
            <MobileIconBox icon={feature.icon} />
            <div className="flex-1 min-w-0 flex flex-col gap-0.5">
              <h3 className="m-0 flex gap-2 font-semibold text-[15px] leading-[1.3]">
                <span className="text-[#E6007E]">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-[#111111]">{feature.title}</span>
              </h3>
              <p className="m-0 text-[12px] leading-[1.5] text-[#111111]/64">{feature.description}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="flex flex-col gap-3 rounded-[16px] bg-[#111111] p-5">
        <h3 className={`${ANTON} m-0 text-[28px] leading-[1.1] text-white`}>YOU ARE NOT ALONE IN THIS</h3>
        <p className="m-0 text-[14px] leading-[1.55] text-white/72">
          Plug and play, made to fit. You choose the modules, the rules and who sees what.
        </p>
        {MOBILE_PLUG_ITEMS.map((item) => (
          <div key={item.title} className="flex items-center gap-3 rounded-[12px] bg-white/6 p-3">
            <MobileIconBox icon={item.icon} width={item.width} />
            <div className="flex-1 min-w-0 flex flex-col gap-0.5">
              <h4 className="m-0 font-semibold text-[15px] leading-[1.3] text-white">{item.title}</h4>
              <p className="m-0 text-[12px] leading-[1.5] text-white/72">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 rounded-[14px] bg-white p-5">
        <p className="m-0 font-semibold text-[16px] leading-[1.4] text-[#111111]">
          See it built around your organisation in a 20-minute demo.
        </p>
        <MobileButton href="/support" size="md">
          Book a Demo
        </MobileButton>
      </div>
    </div>
  );
}

export function BusinessDashboardSection() {
  return (
    <section
      aria-labelledby="partner-dashboard-heading"
      className="w-full bg-[#F5F5F5] text-[#111111] opacity-100 px-4 py-12 flex flex-col gap-10 md:w-[1434px] md:mx-auto md:min-h-[3006px] md:p-[120px] md:gap-[56px]"
    >
      <DashboardMobile />

      {/* ---------- Row 1: Header + Right Intro ---------- */}
      <div className="max-md:hidden flex flex-col gap-6 md:w-[1194px] md:min-h-[192px] md:flex-row md:items-start md:justify-between md:gap-[64px] opacity-100">
        <div className="flex flex-col items-start md:flex-1">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <p
              className={`${INTER} m-0 flex items-center gap-3 font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
            >
              <span aria-hidden="true" className="block w-7 h-[2px] bg-[#EC008C]" />
              PARTNER DASHBOARD
            </p>
            <span
              className={`${INTER} inline-flex items-center justify-center h-[28px] px-[12px] py-[6px] rounded-[999px] border border-[#EC008C]/60 font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C] whitespace-nowrap`}
            >
              PILOTS OPEN
            </span>
          </div>

          <h2
            id="partner-dashboard-heading"
            className={`${ANTON} m-0 font-normal text-[38px] leading-[1.08] tracking-[0] uppercase text-[#111111] md:text-[64px] md:leading-[72px]`}
          >
            EVERY ALERT, REPORT AND
            <br />
            RESPONSE. ONE DASHBOARD.
          </h2>
        </div>

        <p
          className={`${INTER} m-0 font-normal text-[16px] leading-[1.6] tracking-[0] text-[#5C5C5C] md:w-[440px] md:shrink-0 md:pt-[28px]`}
        >
          Safety shouldn&apos;t sit across spreadsheet tabs, WhatsApp groups and missed
          calls, and nothing should fall through the cracks. The NAZR Partner Dashboard
          is built around the same system, customised to your organisation, so your team
          responds faster, makes fewer mistakes and always has a record.
        </p>
      </div>

      {/* ---------- Row 2: Laptop & Phone Mockups ---------- */}
      <div className="max-md:hidden w-full rounded-[24px] p-6 flex flex-col md:flex-row items-center justify-center gap-8 opacity-100 md:w-[1194px] md:h-[564px] md:p-[48px] md:gap-[48px]">
        <div className="relative w-full max-w-[720px] md:w-[720px] md:h-[450px] rounded-[18px] p-[15px] opacity-100 shrink-0 overflow-hidden flex items-center justify-center">
          <Image
            src="/images/Business/Laptop Group.png"
            alt="NAZR Partner Dashboard displayed on a laptop"
            width={720}
            height={450}
            className="w-full h-full object-contain"
          />
        </div>
        <div className="relative w-[210px] h-[440px] md:w-[210px] md:h-[440px] rounded-[24px] opacity-100 shrink-0 overflow-hidden flex items-center justify-center">
          <Image
            src="/images/Business/Phone.png"
            alt="Branded NAZR mobile app view"
            width={210}
            height={440}
            className="w-full h-full object-contain rounded-[24px]"
          />
        </div>
      </div>

      {/* ---------- Row 3: Admin View & Team View Preview Cards ---------- */}
      <div className="max-md:hidden grid grid-cols-1 md:grid-cols-2 gap-6 opacity-100 md:w-[1194px] md:h-[170px] md:gap-[24px]">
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

      {/* ---------- Row 4: 4 Numbered Pillars ---------- */}
      <div className="max-md:hidden grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 opacity-100 md:w-[1194px] md:min-h-[151px] md:gap-[24px]">
        {PILLARS.map((pillar) => (
          <div
            key={pillar.number}
            className="border-t-2 border-[#EC008C] pt-[20px] flex flex-col gap-[10px] opacity-100 md:w-[280.5px] md:min-h-[151px]"
          >
            <span
              className={`${INTER} font-semibold text-[13px] leading-[1.2] text-[#EC008C]`}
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

      {/* ---------- Row 5 & Row 6: WHAT IT CAN DO (2 rows of 3 boxes) ---------- */}
      <div className="max-md:hidden flex flex-col gap-6 md:w-[1194px]">
        <p
          className={`${INTER} m-0 font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
        >
          WHAT IT CAN DO
        </p>

        {/* Row 5 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 opacity-100 md:w-[1194px] md:min-h-[243px] md:gap-[24px]">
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

        {/* Row 6 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 opacity-100 md:w-[1194px] md:min-h-[243px] md:gap-[24px]">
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

      {/* ---------- Row 7: Dark Card (PLUG AND PLAY, MADE TO FIT.) ---------- */}
      <div className="max-md:hidden w-full rounded-[24px] bg-[#161616] text-white p-6 md:w-[1194px] md:p-[48px] flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h3
            className={`${ANTON} m-0 font-normal text-[28px] md:text-[32px] leading-[1.05] tracking-[0] uppercase text-white`}
          >
            PLUG AND PLAY, MADE TO FIT.
          </h3>
          <p className={`${INTER} m-0 font-normal text-[15px] leading-[1.6] text-[#BDBDBD]`}>
            Every partner gets a view put together around their own setup. You choose the
            modules, the roles and who sees what.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-[24px]">
          {PLUG_AND_PLAY_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-[16px] bg-[#252525] p-[24px] flex flex-col gap-3"
            >
              <span className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-[12px] bg-[#EC008C] shrink-0">
                <Image
                  src={card.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="w-[22px] h-[22px]"
                />
              </span>
              <h4
                className={`${INTER} m-0 font-semibold text-[18px] leading-[1.4] tracking-[0] text-white`}
              >
                {card.title}
              </h4>
              <p
                className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#BDBDBD]`}
              >
                {card.description}
              </p>
            </div>
          ))}
        </div>

        <p className={`${INTER} m-0 font-normal text-[13px] leading-[1.55] text-[#BDBDBD]`}>
          A live map with active zones, rules, and team contacts; a command centre for
          active check-ins and offline alerts; a location-based view for shift handovers
          and reports. Everything in one place for you.
        </p>
      </div>

      {/* ---------- AND WHEN YOU NEED Pill Chips ---------- */}
      <div className="max-md:hidden flex flex-col gap-4 md:w-[1194px]">
        <p
          className={`${INTER} m-0 font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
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
      <div className="max-md:hidden flex flex-col items-start justify-between gap-5 pt-2 md:w-[1194px] md:flex-row md:items-center">
        <p
          className={`${INTER} m-0 font-semibold text-[18px] leading-[1.4] tracking-[0] text-[#111111] opacity-100 md:w-[760px] md:min-h-[50px]`}
        >
          See it built around your organisation. Book a 20-minute demo and we&apos;ll
          walk you through it with your use case.
        </p>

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
