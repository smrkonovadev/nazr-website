import Link from "next/link";
import { ANTON, INTER, ArrowRight, SHOP_LINKS, SmallArrow } from "./shared";

type Moment = {
  time: string;
  title: string;
  body: string;
  tag: string;
  cta: string;
  href: string;
};

const MOMENTS: Moment[] = [
  {
    time: "8 AM",
    title: "The commute",
    body: "On Me clips onto your bag, so it's always within reach.",
    tag: "ON ME",
    cta: "Shop On Me",
    href: SHOP_LINKS.onMe,
  },
  {
    time: "1 PM",
    title: "Packing for tonight",
    body: "NAZR 360° puts On Me and Sip Check in your bag together.",
    tag: "NAZR 360°",
    cta: "Shop the bundle",
    href: SHOP_LINKS.bundle,
  },
  {
    time: "6 PM",
    title: "Heading out",
    body: "Press the volume button three times to send an SOS, no unlocking needed.",
    tag: "NAZR APP",
    cta: "Get the app",
    href: "/nazrapp",
  },
  {
    time: "9 PM",
    title: "The night out",
    body: "Peel, stick, sip. Sip Check seals your drink in seconds.",
    tag: "SIP CHECK",
    cta: "Shop Sip Check",
    href: SHOP_LINKS.sipCheck,
  },
  {
    time: "11 PM",
    title: "The ride back",
    body: "Shield Mode checks in on your trip. Miss one and your Trusted Circle is alerted.",
    tag: "NAZR APP",
    cta: "Get the app",
    href: "/nazrapp",
  },
  {
    time: "1 AM",
    title: "The last stretch",
    body: "On Me glows in the dark, so it is easy to find on a dark street.",
    tag: "ON ME",
    cta: "Shop On Me",
    href: SHOP_LINKS.onMe,
  },
];

function MomentLink({ moment }: { moment: Moment }) {
  const className = `${INTER} inline-flex items-center gap-[8px] text-[14px] leading-[17px] font-bold text-white hover:text-[#EC008C] transition-colors`;
  const content = (
    <>
      {moment.cta}
      <SmallArrow strokeWidth={1.8} className="md:hidden w-[12px] h-[10px] text-[#E6007E]" />
      <ArrowRight className="hidden md:block w-[12px] h-[12px] text-[#EC008C]" />
    </>
  );
  return moment.href.startsWith("http") ? (
    <a href={moment.href} className={className}>
      {content}
    </a>
  ) : (
    <Link href={moment.href} className={className}>
      {content}
    </Link>
  );
}

// Mobile follows "Day_Timeline_Mobile_393" (node 295:3494): a vertical rail with dots at x 24 and
// 140px cards whose top row is the time and title on one baseline.
export function HomeDayTimeline() {
  return (
    <section className="relative w-full bg-[#252525] text-white overflow-hidden px-4 pt-12 pb-9 md:px-[78px] md:pt-[91px] md:pb-0 md:h-[703px]">
      <div className="md:flex md:items-end md:justify-between">
        <div>
          <p className={`${INTER} m-0 text-[13px] leading-[16px] font-bold text-[#EC008C]`}>
            A DAY WITH NAZR
          </p>
          <h2 className={`${ANTON} m-0 mt-[14px] md:-ml-[4px] md:mt-[5px] text-[36px] leading-[39.6px] md:text-[64px] md:leading-[96px] text-white`}>
            8 AM TO 1 AM. COVERED.
          </h2>
        </div>
        <p className={`${INTER} m-0 mt-[15px] md:mt-0 md:mb-[34px] text-[16px] md:text-[17px] leading-[24px] md:leading-[21px] text-[#BDBDBD] md:text-right`}>
          One tool for every moment of your day.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative mt-[22px] md:mt-[18px] md:ml-[6px] md:w-[1291px]">
        {/* gradient rail (desktop: horizontal through the dots) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-0 right-0 top-[64px] h-[3px] bg-[linear-gradient(90deg,#BDBDBD_0%,#EC008C_100%)]"
        />
        <div
          aria-hidden="true"
          className="md:hidden absolute left-[6.5px] top-[26px] bottom-[114px] w-[3px] bg-[linear-gradient(180deg,#BDBDBD_0%,#EC008C_100%)]"
        />

        <ol className="relative list-none p-0 m-0 flex flex-col gap-3 pl-7 md:pl-0 md:flex-row md:gap-[14.6px]">
          {MOMENTS.map((moment) => (
            <li key={moment.time} className="relative md:w-[203px] md:shrink-0">
              <p className={`${ANTON} hidden md:block m-0 text-[40px] leading-[60px] text-white text-center`}>
                {moment.time}
              </p>

              {/* dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-[15px] md:static md:mx-auto md:mt-[-5px] flex items-center justify-center w-[22px] h-[22px] rounded-full bg-[#252525] border-2 border-[#EC008C]"
              >
                <span className="w-[10px] h-[10px] rounded-full bg-[#EC008C]" />
              </span>

              <div className="md:mt-[23px] flex flex-col min-h-[140px] bg-[#111111] rounded-[8px] px-4 pt-3 pb-4 md:min-h-0 md:px-[18px] md:pt-[23px] md:pb-[36px] md:h-[300px]">
                <div className="flex items-baseline gap-[10px] md:block">
                  <span aria-hidden="true" className={`${ANTON} md:hidden text-[28px] leading-[28px] text-white`}>
                    {moment.time}
                  </span>
                  <h3 className={`${INTER} m-0 text-[16px] leading-[20px] md:text-[17px] md:leading-[21px] font-bold text-white`}>
                    <span className="sr-only md:hidden">{moment.time}: </span>
                    {moment.title}
                  </h3>
                </div>
                <p className={`${INTER} m-0 mt-[6px] text-[14px] leading-[20.3px] md:leading-[21px] text-[#BDBDBD]`}>{moment.body}</p>
                <div className="mt-3 flex items-center justify-between md:block md:mt-auto">
                  <span
                    className={`${INTER} inline-block rounded-full bg-[rgba(236,0,140,0.15)] px-[12px] py-[5px] md:py-[5.5px] text-[12px] leading-[15px] font-bold text-[#EC008C]`}
                  >
                    {moment.tag}
                  </span>
                  <div className="md:mt-[21px]">
                    <MomentLink moment={moment} />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
