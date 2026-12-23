import { ANTON, INTER, NazrLabel } from "@/components/home/shared";
import { GET_APP_HREF } from "./links";
import { AppShieldLottie } from "./AppShieldLottie";

// Figma WebReDesign "Section / CTA band" (node 167:1369, 1440 x 112) and
// "Desktop / Shield Mode (1440)" (node 176:1741, 1440 x 958, visual 520 x 760 + copy 600 wide, 80 gap).
// The Figma phone is replaced by the app's Shield Mode animations (AppShieldLottie).
// Mobile follows "AppPage - Mobile" (426:13695): CTA band 426:13968 and Shield Mode 426:13972, whose
// 361 x 440 visual has its own rings and tags around the same animation, shown at 0.58.

// Desktop: the 94px top border is the dark gap Figma leaves between How SOS Works (ends y 1808) and the band (y 1902).
export function AppCtaBand() {
  return (
    <section className="relative w-full bg-[#111111] text-white px-4 pt-6 pb-10 md:p-0 md:h-[206px] md:border-t-[94px] md:border-[#111111]">
      <h2 className={`${ANTON} m-0 text-center text-balance text-[28px] leading-[1.08] md:text-left md:absolute md:left-[120px] md:top-[26px] md:text-[56px] md:leading-[60px] md:whitespace-nowrap`}>
        HELP THAT MOVES AS FAST AS YOU DO.
      </h2>
      <a
        href={GET_APP_HREF}
        className={`${INTER} hidden md:inline-flex justify-center items-center gap-[10px] rounded-[4px] bg-[#E6007E] px-9 py-[18px] text-[18px] leading-[22px] font-semibold whitespace-nowrap transition-colors hover:bg-[#cc0070] md:absolute md:left-[1040px] md:top-[27px]`}
      >
        <NazrLabel text="Get the NAZR App" />
      </a>
    </section>
  );
}

/** Desktop: 520 x 760. Mobile: the same animation scaled to 0.58 (Figma phone 197 x 418), with the
 *  mobile rings and tags (Figma 426:13974 to 426:14036) drawn around it at full size. */
function ShieldVisual() {
  return (
    <div
      role="img"
      aria-label="NAZR app Shield Mode with live GPS and check-ins active"
      className="relative h-[440px] overflow-hidden md:overflow-visible md:w-[520px] md:h-[760px] md:origin-top-left md:scale-[1.0606]"
    >
      <span className="md:hidden absolute left-1/2 top-[10px] -translate-x-1/2 size-[420px] rounded-full border border-white/8" />
      <span className="md:hidden absolute left-1/2 top-[60px] -translate-x-1/2 size-[320px] rounded-full border border-white/10" />
      <span className="md:hidden absolute left-1/2 top-[105px] -translate-x-1/2 size-[230px] rounded-full bg-[#E6007E]/18 blur-[20px]" />
      <span className="md:hidden absolute left-1/2 top-[105px] -translate-x-1/2 size-[230px] rounded-full border border-white/14" />

      <div className="absolute left-1/2 top-0 w-[520px] h-[760px] -translate-x-1/2 scale-[0.58] origin-top md:static md:translate-x-0 md:scale-100">
        <span className="max-md:hidden absolute left-[-160px] top-[-40px] w-[840px] h-[840px] rounded-full border border-[#BDBDBD]/10" />
        <span className="max-md:hidden absolute left-[-70px] top-[50px] w-[660px] h-[660px] rounded-full border border-[#BDBDBD]/[0.12]" />
        <span className="max-md:hidden absolute left-[20px] top-[140px] w-[480px] h-[480px] rounded-full border-[1.5px] border-[#EC008C]/45 bg-[radial-gradient(circle,rgba(236,0,140,0.35)_0%,rgba(236,0,140,0)_100%)]" />
        <AppShieldLottie />
      </div>

      <span
        className={`${INTER} absolute left-0 top-[90px] rounded-full bg-white px-4 py-[10px] text-[14px] leading-[1.45] font-semibold text-[#111111] md:left-[-40px] md:top-[150px] md:px-[18px] md:leading-[17px]`}
      >
        GPS live
      </span>
      <span
        className={`${INTER} absolute right-0 top-[250px] rounded-full bg-[#E6007E] px-4 py-[10px] text-[14px] leading-[1.45] font-semibold text-white whitespace-nowrap md:right-auto md:left-[380px] md:top-[330px] md:px-[18px] md:leading-[17px]`}
      >
        Check-in active
      </span>
    </div>
  );
}

/** `text` is the desktop copy, `short` the mobile copy from the mobile Figma. */
const STATS = [
  { value: "1 TAP", text: "To check in and tell Nazr you’re okay.", short: "To check in and say you’re okay." },
  {
    value: "5 MIN",
    text: "Miss a check-in and your Trusted Circle is alerted within 5 minutes. SOS triggers on its own.",
    short: "Miss a check-in? Your circle is alerted.",
    pink: true,
  },
  { value: "5 MIN", text: "Before you arrive, confirm you’re there or add more time.", short: "Before arrival: confirm or add time." },
  { value: "0 APPS", text: "Your Trusted Circle needs to install to get your alerts.", short: "Needed by your circle to get alerts." },
];

export function AppShieldMode() {
  return (
    <section
      aria-labelledby="shield-mode-heading"
      className="relative w-full overflow-hidden bg-[#111111] text-white flex flex-col gap-4 px-4 pt-4 pb-12 md:flex-row md:items-start md:gap-20 md:px-[120px] md:pt-[43.5px] md:pb-0 md:h-[958px]"
    >
      <div className="md:shrink-0 md:w-[551.5px] md:h-[806px]">
        <ShieldVisual />
      </div>

      <div className="relative flex flex-col items-center gap-4 text-center md:flex-1 md:items-start md:text-left">
        {/* One h2 holds the eyebrow and the heading, so the feature name is in the heading. */}
        <h2 id="shield-mode-heading" className="m-0 flex flex-col items-center gap-4 md:items-start md:gap-3">
          <span
            className={`translate-y-[0px] md:translate-y-[-4px] ${INTER} m-0 flex items-center gap-[10px] text-[14px] font-medium leading-[1.45] tracking-[1.44px] uppercase md:font-normal md:leading-[24px] md:tracking-[0.8px] text-[#E6007E] md:block`}
          >
            <span aria-hidden="true" className="block w-6 h-[3px] bg-[#E6007E] md:hidden" />
            SHIELD MODE
          </span>{" "}
          <span className={`${ANTON} m-0 text-[40px] leading-[1.08] md:mb-[8.9px] md:w-[419px] md:text-[64px] md:leading-[88px]`}>
            <span className="md:block md:mb-[8.9px] md:leading-[70.2px]">YOUR SAFETY NET</span>{" "}
            <span className="md:block">FOR EVERY TRIP.</span>
          </span>
        </h2>
        <p className={`${INTER} m-0 text-[16px] leading-[22px] text-white/72 md:w-[520px] md:text-[#BDBDBD]`}>
          <span className="md:hidden">Set a destination. Nazr checks in quietly until you arrive.</span>
          <span className="hidden md:inline">
            Set your destination and Nazr runs quietly in the background, checking in at the intervals you choose.
          </span>
        </p>

        {/* Mobile: 2 x 2 outlined cards. Desktop: a ruled 2 x 2 table. */}
        {/* A list, each big number (strong) with its line. ANTON sets font-normal, so strong stays regular. */}
        <ul role="list" className={`${INTER} m-0 grid w-full grid-cols-2 gap-2 text-left md:grid-cols-[268.7px_299.8px] md:grid-rows-[192px_184px] md:gap-0 md:border-t md:border-[#BDBDBD]/[0.18]`}>
          {STATS.map((s, i) => (
            <li
              key={i}
              className={`flex flex-col gap-[6px] max-md:rounded-[12px] max-md:border max-md:border-white/12 max-md:p-[14px] max-md:text-center md:gap-[10px] md:pt-7 ${
                i % 2 === 0 ? "md:pr-8 md:border-r md:border-[#BDBDBD]/[0.18]" : "md:pl-8"
              } ${i >= 2 ? "md:border-t md:border-t-[#BDBDBD]/[0.18]" : ""}`}
            >
              <strong
                className={`${ANTON} text-[40px] leading-[1.08] md:text-[54px] md:leading-[72px] whitespace-nowrap ${s.pink ? "text-[#E6007E]" : ""}`}
              >
                {s.value}
              </strong>{" "}
              <span className="m-0 text-[16px] leading-[22px] text-white/72 md:text-[#BDBDBD]">
                <span className="capitalize md:hidden">{s.short}</span>
                <span className="hidden md:inline">{s.text}</span>
              </span>
            </li>
          ))}
        </ul>

        <p
          className={`${INTER} m-0 rounded-full border-[1.5px] border-white/72 px-4 py-[10px] text-[12px] leading-[1.45] font-semibold whitespace-nowrap md:border-[#BDBDBD] md:px-[18px] md:text-[14px] md:leading-[17px]`}
        >
          <span className="md:hidden">Your circle can also trigger SOS remotely.</span>
          <span className="hidden md:inline">Your Trusted Circle can also trigger SOS for you, remotely.</span>
        </p>
        <a
          href={GET_APP_HREF}
          className={`${INTER} flex items-center justify-center gap-[10px] w-full text-center rounded-[4px] bg-[#E6007E] px-7 py-[14px] text-[18px] leading-[1.45] font-semibold whitespace-nowrap transition-colors hover:bg-[#cc0070] md:w-auto md:px-9 md:py-[18px] md:leading-[22px]`}
        >
          <NazrLabel text="Get the Nazr App" />
        </a>
      </div>
    </section>
  );
}
