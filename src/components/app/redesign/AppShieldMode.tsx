import { ANTON, INTER } from "@/components/home/shared";
import { GET_APP_HREF } from "./links";
import { AppShieldLottie } from "./AppShieldLottie";

// Figma WebReDesign "Section / CTA band" (node 167:1369, 1440 x 112) and
// "Desktop / Shield Mode (1440)" (node 176:1741, 1440 x 958, visual 520 x 760 + copy 600 wide, 80 gap).
// The Figma phone is replaced by the app's Shield Mode animations (AppShieldLottie).

const BEBAS = "font-[family-name:var(--font-bebas)] font-normal";

export function AppCtaBand() {
  return (
    <section className="relative w-full bg-[#111111] text-white flex flex-col items-start gap-5 px-4 py-10 md:block md:p-0 md:h-[112px]">
      <h2 className={`${ANTON} m-0 text-[36px] leading-[42px] md:absolute md:left-[120px] md:top-[26px] md:text-[56px] md:leading-[60px] md:whitespace-nowrap`}>
        HELP THAT MOVES AS FAST AS YOU DO.
      </h2>
      <a
        href={GET_APP_HREF}
        className={`${INTER} inline-flex items-center rounded-full bg-[#E6007E] px-9 py-[18px] text-[18px] leading-[22px] font-semibold whitespace-nowrap transition-colors hover:bg-[#cc0070] md:absolute md:left-[1040px] md:top-[27px]`}
      >
        Get the Nazr App
      </a>
    </section>
  );
}

function ShieldVisual() {
  return (
    <div aria-hidden="true" className="relative w-[520px] h-[760px]">
      <span className="absolute left-[-160px] top-[-40px] w-[840px] h-[840px] rounded-full border border-[#BDBDBD]/10" />
      <span className="absolute left-[-70px] top-[50px] w-[660px] h-[660px] rounded-full border border-[#BDBDBD]/[0.12]" />
      <span className="absolute left-[20px] top-[140px] w-[480px] h-[480px] rounded-full border-[1.5px] border-[#EC008C]/45 bg-[radial-gradient(circle,rgba(236,0,140,0.35)_0%,rgba(236,0,140,0)_100%)]" />
      <AppShieldLottie />
      <span className={`${INTER} absolute left-[-40px] top-[150px] rounded-full bg-white px-[18px] py-[10px] text-[14px] leading-[17px] font-semibold text-[#111111]`}>
        GPS live
      </span>
      <span className={`${INTER} absolute left-[400px] top-[240px] rounded-full bg-[#E6007E] px-[18px] py-[10px] text-[14px] leading-[17px] font-semibold text-white whitespace-nowrap`}>
        Check-in active
      </span>
    </div>
  );
}

const STATS = [
  { value: "1 TAP", text: "to check in and tell Nazr you’re okay." },
  { value: "5 MIN", text: "Miss a check-in and your Trusted Circle is alerted within 5 minutes. SOS triggers on its own.", pink: true },
  { value: "5 MIN", text: "before you arrive, confirm you’re there or add more time." },
  { value: "0 APPS", text: "your Trusted Circle needs to install to get your alerts." },
];

export function AppShieldMode() {
  return (
    <section
      aria-labelledby="shield-mode-heading"
      className="relative w-full overflow-hidden bg-[#111111] text-white flex flex-col gap-10 px-4 py-12 md:flex-row md:items-center md:gap-20 md:px-[120px] md:py-0 md:h-[958px]"
    >
      {/* Visual: 520 x 760, shown at 0.6 on mobile */}
      <div className="relative h-[470px] md:h-[760px] md:w-[520px] md:shrink-0">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 scale-[0.6] origin-top md:static md:translate-x-0 md:scale-100">
          <ShieldVisual />
        </div>
      </div>

      <div className="relative flex flex-col items-start gap-6 md:flex-1 md:gap-7">
        <div className="flex flex-col gap-3">
          <p className={`${BEBAS} m-0 text-[24px] leading-[normal] tracking-[0.96px] text-[#E6007E]`}>SHIELD MODE</p>
          <h2 id="shield-mode-heading" className={`${ANTON} m-0 text-[44px] leading-[56px] md:w-[419px] md:text-[64px] md:leading-[88px]`}>
            YOUR SAFETY NET FOR EVERY TRIP.
          </h2>
        </div>
        <p className={`${INTER} m-0 text-[16px] leading-[25px] text-[#BDBDBD] md:w-[520px] md:text-[18px] md:leading-[28px]`}>
          Set your destination and Nazr runs quietly in the background, checking in at the intervals you choose.
        </p>

        <dl className={`${INTER} m-0 grid w-full grid-cols-2 border-t border-[#BDBDBD]/[0.18]`}>
          {STATS.map((s, i) => (
            <div
              key={i}
              className={`flex flex-col gap-[10px] py-6 md:py-7 ${i % 2 === 0 ? "pr-4 md:pr-8 border-r border-[#BDBDBD]/[0.18]" : "pl-4 md:px-8"} ${
                i < 2 ? "border-b border-b-[#BDBDBD]/[0.18]" : ""
              }`}
            >
              <dt className={`${ANTON} text-[36px] leading-[48px] md:text-[54px] md:leading-[72px] whitespace-nowrap ${s.pink ? "text-[#E6007E]" : ""}`}>
                {s.value}
              </dt>
              <dd className="m-0 text-[14px] leading-[21px] md:text-[15px] md:leading-[23px] text-[#BDBDBD]">{s.text}</dd>
            </div>
          ))}
        </dl>

        <p className={`${INTER} m-0 rounded-[24px] border-[1.5px] border-[#BDBDBD] px-[18px] py-[10px] text-[14px] leading-[17px] font-semibold md:rounded-full md:whitespace-nowrap`}>
          Your Trusted Circle can also trigger SOS for you, remotely.
        </p>
        <a
          href={GET_APP_HREF}
          className={`${INTER} rounded-full bg-[#E6007E] px-9 py-[18px] text-[18px] leading-[22px] font-semibold whitespace-nowrap transition-colors hover:bg-[#cc0070]`}
        >
          Get the Nazr App
        </a>
      </div>
    </section>
  );
}
