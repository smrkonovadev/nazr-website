import Image from "@/components/ui/ZoomImage";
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
      "Alerts, reports, broadcasts and rules in one place, instead of phone calls and group chats.",
  },
  {
    number: "02",
    title: "Faster, with fewer errors",
    description:
      "Alerts reach the right people automatically, so no one has to work out who to call.",
  },
  {
    number: "03",
    title: "A clear record",
    description:
      "Every alert, report and action is logged with a time stamp, ready for reviews and reporting.",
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
    icon: "/images/Business/icon-box-6-grad.svg",
    title: "Smart alert routing",
    description:
      "SOS alerts go to your response team and the person's own contacts, based on where they are and the rules you set.",
    mobileDescription: "SOS reaches your team and their own contacts.",
  },
  {
    number: "02",
    icon: "/images/Business/icon-box-1-grad.svg",
    title: "Instant broadcasts",
    description:
      "Reach everyone, or specific teams, groups or locations, in seconds.",
    mobileDescription: "Reach everyone, or one group, in seconds.",
  },
  {
    number: "03",
    icon: "/images/Business/icon-box-2-grad.svg",
    title: "Zones and presence rules",
    description:
      "Mark areas to avoid, and set check-in or presence rules for the spaces you manage.",
    mobileDescription: "Mark no-go areas, set check-ins.",
  },
] as const;

const CAPABILITIES_ROW_2 = [
  {
    number: "04",
    icon: "/images/Business/icon-box-3-grad.svg",
    title: "Concern reports",
    description:
      "People can raise a concern, anonymously if they choose, so issues come to light early.",
    mobileDescription: "Raised anonymously, surfaced early.",
  },
  {
    number: "05",
    icon: "/images/Business/icon-box-4-grad.svg",
    title: "Hazard reports",
    description:
      "Anyone can flag a hazard, like a fire or a broken light, for your team to verify and act on.",
    mobileDescription: "Flag a fire or broken light to verify.",
  },
  {
    number: "06",
    icon: "/images/Business/icon-box-5-grad.svg",
    title: "Logs and reports",
    description:
      "A time-stamped history of everything, with summaries for management and reviews.",
    mobileDescription: "Time-stamped history for reviews.",
  },
] as const;

const MOBILE_CAPABILITIES = [...CAPABILITIES_ROW_1, ...CAPABILITIES_ROW_2] as const;

const PLUG_AND_PLAY_CARDS = [
  {
    icon: "/images/Business/Layers.svg",
    mobileIcon: "/images/Business/mobile/icon-layers.svg",
    title: "Modular",
    description: "Switch on only what you need, and add more as you grow.",
    mobileDescription: "Switch on only what you need.",
  },
  {
    icon: "/images/Business/Users.svg",
    mobileIcon: "/images/Business/mobile/icon-users.svg",
    title: "Profile-based",
    description:
      "From the person in charge to the people they look after, everyone sees what matters to them and nothing they don't.",
    mobileDescription: "Everyone sees only what matters to them.",
  },
  {
    icon: "/images/Business/Shield.svg",
    mobileIcon: "/images/Business/mobile/icon-shield.svg",
    title: "Branded",
    description:
      "Your logo in the NAZR App, with verified logins for your people.",
    mobileDescription: "Your logo in the app, verified logins.",
  },
] as const;

const EXTRA_CHIPS = [
  "FLOOR-LEVEL INDOOR LOCATION WITH BLUETOOTH BEACONS",
  "ATTENDANCE AND PRESENCE CHECKS",
  "SITE MAPPING BY NAZR",
  "INTEGRATION WITH YOUR EXISTING SYSTEMS",
  "SIMPLER, ACCESSIBLE LAYOUTS FOR PEOPLE WHO NEED THEM",
] as const;

// Figma: desktop 986:45958 (05 Inside the Partner Dashboard), mobile 986:45140 (04 Command Dashboard).
export function BusinessDashboardSection() {
  return (
    <section
      aria-labelledby="partner-dashboard-heading"
      className="w-full bg-[#F5F5F5] text-[#111111] opacity-100 px-[16px] py-12 flex flex-col gap-6 md:w-[1440px] md:mx-auto md:px-[120px] md:py-[120px] md:gap-[40px]"
    >
      {/* ---------- Row 1: Header + Right Intro ---------- */}
      <div className="flex flex-col gap-[16px] md:w-[1200px] md:min-h-[192px] md:flex-row md:items-end md:justify-between md:gap-[64px] opacity-100">
        <div className="flex flex-col items-center gap-[16px] md:items-start md:gap-0 md:flex-1">
          {/* The 28px "Pilots open" pill sets this row's height; the heading sits 20px under the row. */}
          <div className="md:translate-y-[9.7px] flex flex-wrap items-center gap-3 md:mb-[20px]">
            <p
              className={`translate-y-[0px] md:translate-y-[-0.1px] ${INTER} m-0 flex items-center gap-[12px] text-[14px] font-medium leading-[1.2] tracking-[0.14em] md:font-semibold uppercase text-[#E6007E] md:text-[#EC008C]`}
            >
              <span aria-hidden="true" className="block w-7 h-[2px] bg-[#E6007E] md:bg-[#EC008C]" />
              PARTNER DASHBOARD
            </p>
            <span
              className={`${INTER} hidden md:inline-flex items-center justify-center h-[28px] px-[12px] py-[6px] rounded-[999px] border border-[#EC008C] font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C] whitespace-nowrap`}
            >
              PILOTS OPEN
            </span>
          </div>

          <h2
            id="partner-dashboard-heading"
            className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] tracking-[0] uppercase text-[#111111] text-center md:text-left md:text-[64px] md:leading-[72px]`}
          >
            EVERY ALERT, REPORT AND{" "}
            <br className="hidden md:block" />
            RESPONSE. ONE DASHBOARD.
          </h2>

          <p
            className={`${INTER} md:hidden m-0 font-normal text-[16px] leading-[22px] md:leading-[1.55] tracking-[0] text-[#111111A3] text-center`}
          >
            Swap scattered calls, WhatsApp groups and spreadsheets for one system built
            around your team.
          </p>

          <span
            className={`${INTER} md:hidden inline-flex items-center justify-center w-[121px] h-[28px] px-[12px] py-[6px] rounded-[999px] border border-[#E6007E] font-medium text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] whitespace-nowrap`}
          >
            PILOTS OPEN
          </span>
        </div>

        <p
          className={`${INTER} hidden md:block m-0 font-normal text-[16px] leading-[22px] tracking-[0] text-[#5C5C5C] md:w-[460px] md:shrink-0`}
        >
          Safety is usually run through scattered calls, WhatsApp groups and spreadsheets,
          and things slip through the gaps. The NAZR dashboard brings it all into one
          system, customised to your organisation, so your team responds faster, makes
          fewer mistakes and always has a record.
        </p>
      </div>

      {/* ---------- Row 2: Laptop & Phone Mockups ---------- */}
      <div className="w-full h-[192px] bg-white md:bg-transparent rounded-[16px] md:rounded-[24px] p-[16px] flex items-end md:items-center justify-center gap-[12px] opacity-100 md:w-[1200px] md:h-auto md:p-0 md:gap-[48px]">
        <div className="flex-1 md:flex-none md:w-[820px] flex flex-col items-center">
          <div className="group w-[238px] h-[152px] p-[6px] rounded-[10px] bg-[#111111] md:w-[720px] md:h-[450px] md:p-[15px] md:rounded-[18px]">
            <div className="relative w-full h-full rounded-[6px] md:rounded-[10px] overflow-hidden bg-[#FF0090]">
              <Image
                src="/images/Business/mobile/dashboard-screen.png"
                alt="NAZR Partner Dashboard displayed on a laptop"
                fill
                sizes="(max-width: 767px) 226px, 690px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
              />
            </div>
          </div>
          <span
            aria-hidden="true"
            className="block w-full h-[8px] rounded-[4px] bg-[#1111113D] md:h-[18px] md:rounded-[9px] md:bg-[#BDBDBD]"
          />
        </div>
        <div className="group w-[72px] h-[144px] p-[4px] rounded-[14px] bg-[#111111] shrink-0 md:w-[230px] md:h-[460px] md:p-[10px] md:rounded-[32px]">
          <div className="relative w-full h-full rounded-[10px] md:rounded-[24px] overflow-hidden">
            {/* Cropped to the phone so none of the poster's headline shows cut off. */}
            <Image
              src="/images/Business/phone-shield-mode-tall.webp"
              alt="Hands holding a phone with the NAZR app open on Shield Mode"
              fill
              sizes="(max-width: 767px) 64px, 210px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
            />
          </div>
        </div>
      </div>

      {/* ---------- Row 3: Admin View & Team View Preview Cards (Desktop only) ---------- */}
      <div className="hidden md:grid md:grid-cols-2 gap-6 opacity-100 md:w-[1200px] md:items-start md:gap-[24px]">
        <div className="group bg-[#F5F5F5] border border-[#BDBDBD] hover:border-[#E6007E] rounded-[16px] overflow-hidden p-[16px] flex items-center gap-[14px] opacity-100 transition-[border-color,box-shadow] duration-300 hover:shadow-[0_0_0_1px_rgba(230,0,126,0.55),0_0_8px_rgba(230,0,126,0.5),0_0_20px_rgba(230,0,126,0.3)] md:w-[588px]">
          <div className="relative w-[130px] h-[100px] md:w-[180px] md:h-[130px] rounded-[10px] overflow-hidden shrink-0">
            <Image
              src="/images/Business/Image Placeholder(2).png"
              alt="Admin view live route tracking"
              fill
              sizes="180px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08]"
            />
          </div>
          <div className="flex flex-col gap-1.5 min-w-0">
            <h3
              className={`${INTER} m-0 font-semibold text-[18px] leading-[1.4] tracking-[0] text-[#111111] whitespace-nowrap`}
            >
              Admin view
            </h3>
            <p
              className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#5C5C5C]`}
            >
              Sees everything: all alerts, reports, zones and logs.
            </p>
          </div>
        </div>

        <div className="group bg-[#F5F5F5] border border-[#BDBDBD] hover:border-[#E6007E] rounded-[16px] overflow-hidden p-[16px] flex items-center gap-[14px] opacity-100 transition-[border-color,box-shadow] duration-300 hover:shadow-[0_0_0_1px_rgba(230,0,126,0.55),0_0_8px_rgba(230,0,126,0.5),0_0_20px_rgba(230,0,126,0.3)] md:w-[588px]">
          <div className="relative w-[130px] h-[100px] md:w-[180px] md:h-[130px] rounded-[10px] overflow-hidden shrink-0">
            <Image
              src="/images/Business/Image Placeholder (1).png"
              alt="Team view response coordination"
              fill
              sizes="180px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08]"
            />
          </div>
          <div className="flex flex-col gap-1.5 min-w-0">
            <h3
              className={`${INTER} m-0 font-semibold text-[18px] leading-[1.4] tracking-[0] text-[#111111] whitespace-nowrap`}
            >
              Team view
            </h3>
            <p
              className={`${INTER} m-0 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#5C5C5C]`}
            >
              Sees one department or location only.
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
              className={`${INTER} m-0 font-normal text-[16px] leading-[22px] md:leading-[1.5] tracking-[0] text-[#111111A3]`}
            >
              {metric.description}
            </p>
          </div>
        ))}
      </div>

      {/* ---------- Desktop Row 4: 4 Numbered Pillars ---------- */}
      <div className="hidden md:grid md:grid-cols-4 gap-6 opacity-100 md:w-[1200px] md:min-h-[151px] md:gap-[24px]">
        {PILLARS.map((pillar) => (
          <div
            key={pillar.number}
            className="border-t-2 border-[#EC008C] pt-[20px] flex flex-col gap-[10px] opacity-100 md:w-[282px] md:min-h-[151px]"
          >
            <span
              className={`${INTER} font-semibold text-[15px] leading-[1.2] text-[#EC008C]`}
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
      <div className="flex flex-col gap-[24px] md:gap-4 md:w-[1200px] md:mt-[16px] group/caps">
        <p
          className={`${INTER} m-0 flex items-center gap-[12px] text-[14px] font-medium leading-[1.2] tracking-[0.14em] md:font-semibold uppercase text-[#E6007E] md:text-[#EC008C]`}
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
              <div className="icon-grad w-[40px] h-[40px] rounded-[12px] bg-[#E6007E] flex items-center justify-center shrink-0 overflow-hidden">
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
                  <span className="font-semibold text-[15px] leading-[1.3] text-[#E6007E]">
                    {cap.number}
                  </span>
                  <h3 className="m-0 font-semibold text-[15px] leading-[1.3] tracking-[0] text-[#111111]">
                    {cap.title}
                  </h3>
                </div>
                <p
                  className={`${INTER} m-0 font-normal text-[16px] leading-[22px] md:leading-[1.5] tracking-[0] text-[#111111A3]`}
                >
                  {cap.mobileDescription}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Row 5 */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 opacity-100 md:w-[1200px] md:gap-[24px]">
          {CAPABILITIES_ROW_1.map((cap) => (
            <div
              key={cap.title}
              data-cap=""
              className="bg-[#F5F5F5] border border-[#BDBDBD] hover:border-[#E6007E] transition-colors duration-300 rounded-[16px] pt-[28px] pr-[28px] pb-[32px] pl-[28px] flex flex-col items-start gap-[14px] opacity-100 md:w-[384px]"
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
        <div className="hidden md:grid md:grid-cols-3 gap-6 opacity-100 md:mt-2 md:w-[1200px] md:gap-[24px]">
          {CAPABILITIES_ROW_2.map((cap) => (
            <div
              key={cap.title}
              data-cap={cap.title === "Concern reports" ? undefined : ""}
              className={`bg-[#F5F5F5] border transition-colors duration-300 ${
                // Concern reports is lit by default; hovering any other card moves the pink outline there.
                cap.title === "Concern reports"
                  ? "border-[#E6007E] group-has-[[data-cap]:hover]/caps:border-[#BDBDBD]"
                  : "border-[#BDBDBD] hover:border-[#E6007E]"
              } rounded-[16px] pt-[28px] pr-[28px] pb-[32px] pl-[28px] flex flex-col items-start gap-[14px] opacity-100 md:w-[384px]`}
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
      <div className="w-full rounded-[16px] md:rounded-[24px] bg-[#111111] text-white p-[20px] md:w-[1200px] md:px-[48px] md:py-[44px] flex flex-col gap-[12px] md:gap-6">
        <div className="flex flex-col gap-[12px] md:gap-6">
          <h3
            className={`${ANTON} m-0 font-normal text-[28px] md:text-[32px] leading-[1.1] md:leading-none tracking-[0] uppercase text-white text-center md:text-left`}
          >
            <span className="md:hidden">YOU ARE NOT ALONE IN THIS</span>
            <span className="hidden md:inline">PLUG AND PLAY, MADE TO FIT.</span>
          </h3>
          <p className={`${INTER} md:hidden m-0 font-normal text-[16px] leading-[22px] md:leading-[1.55] text-[#FFFFFFB8] text-center`}>
            Plug and play, made to fit. You choose the modules, the rules and who sees
            what.
          </p>
          <p className={`${INTER} hidden md:block m-0 font-normal text-[16px] leading-[1.6] md:leading-[22px] text-[#BDBDBD]`}>
            Every partner gets a setup shaped around their own needs. You choose the modules,
            the rules and who sees what.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[12px] md:gap-[24px]">
          {PLUG_AND_PLAY_CARDS.map((card) => (
            <div
              key={card.title}
              className="min-h-[64px] md:min-h-0 rounded-[12px] md:rounded-[16px] bg-[#FFFFFF0F] md:bg-[#252525] p-[12px] md:pt-[28px] md:px-[28px] md:pb-[32px] flex flex-row md:flex-col items-center md:items-start gap-[12px] md:gap-[34px]"
            >
              <span className="icon-grad inline-flex items-center justify-center w-[40px] h-[40px] md:w-[44px] md:h-[44px] rounded-[12px] bg-[#E6007E] md:bg-[#EC008C] shrink-0">
                <Image
                  src={card.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="hidden md:block w-[22px] h-[22px]"
                />
                <Image src={card.mobileIcon} alt="" width={20} height={20} className="md:hidden w-[20px] h-[20px] object-contain" />
              </span>
              <div className="flex flex-col gap-[2px] md:gap-[14px] min-w-0">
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

        <p className={`${INTER} hidden md:block m-0 font-normal text-[14px] leading-[1.55] text-white`}>
          A college might use hostel rules and parent contacts. A corporate might use travel
          check-ins and office zones. A hotel or venue might use staff alerts and guest
          reports. Same system, built around you.
        </p>
      </div>

      {/* ---------- AND WHEN YOU NEED Pill Chips (Desktop only) ---------- */}
      <div className="hidden md:flex flex-col gap-2 md:w-[1200px]">
        <p
          className={`${INTER} m-0 text-[12px] font-semibold leading-[1.2] tracking-[0.14em] uppercase text-[#5C5C5C]`}
        >
          ADD WHAT YOU NEED
        </p>

        <ul role="list" className={`${INTER} list-none m-0 p-0 flex flex-wrap gap-2.5`}>
          {EXTRA_CHIPS.map((chip) => (
            <li
              key={chip}
              className="inline-flex items-center justify-center rounded-[999px] border border-[#EC008C] px-[12px] py-[6px] font-semibold text-[11px] md:text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]"
            >
              {chip}
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- Bottom Demo Prompt + CTA ---------- */}
      <div className="w-full rounded-[14px] bg-white p-[20px] flex flex-col items-stretch justify-between gap-[12px] md:w-[1200px] md:rounded-none md:bg-transparent md:p-0 md:-mt-[36px] md:py-[28px] md:flex-row md:items-center md:gap-5">
        <p
          className={`${INTER} md:hidden m-0 font-semibold text-[16px] leading-[1.4] tracking-[0] text-[#111111] text-center`}
        >
          See it built around your organisation in a 20-minute demo.
        </p>
        <p
          className={`${INTER} hidden md:block m-0 font-semibold text-[18px] leading-[1.4] md:leading-[22px] tracking-[0] text-[#111111] opacity-100 md:w-[760px] md:min-h-[50px]`}
        >
          See it built around your organisation. Book a 20-minute demo and we&apos;ll
          walk you through it with your use case.
        </p>

        <Link
          href="#book-a-demo"
          className={`${INTER} w-full md:w-auto inline-flex items-center justify-center gap-[6px] md:gap-[10px] h-[46px] py-[14px] px-[20px] rounded-[4px] bg-[#E6007E] md:h-[50px] md:pt-[16px] md:pr-[24px] md:pb-[16px] md:pl-[28px] md:bg-[#EC008C] hover:bg-[#cc0070] text-white font-semibold text-[15px] leading-[1.2] transition-colors whitespace-nowrap shrink-0`}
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
