import { ANTON, INTER } from "@/components/home/shared";

export function AboutMissionVisionSection() {
  return (
    <section
      aria-label="Our Mission and Vision"
      className="group relative isolate w-full overflow-hidden bg-[#111111] py-[36px] px-[16px] flex flex-col items-center gap-[12px] md:bg-transparent md:p-0 md:gap-0 md:grid md:grid-cols-2 md:min-h-[360px] md:has-[>div:nth-child(3):hover]:[&>span]:translate-x-full opacity-100"
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-0 hidden w-1/2 bg-[#E6007E] transition-transform duration-500 ease-out md:block" />
      {/* ---------- Left Container: OUR MISSION ---------- */}
      <div className="relative z-10 w-full max-w-[361px] min-h-[218px] py-[28px] px-[24px] rounded-none gap-[16px] bg-[#E6007E] text-white opacity-100 flex flex-col justify-center transition-shadow duration-300 md:max-w-none md:min-h-[360px] md:bg-transparent md:px-[clamp(32px,8vw,120px)] md:py-[56px] md:gap-[20px] md:hover:shadow-[0_0_80px_rgba(236,0,140,0.28)]">
        <p
          className={`${INTER} m-0 md:-mb-2 flex items-center gap-3 font-medium md:font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-white`}
        >
          <span aria-hidden="true" className="block w-7 h-[2px] bg-white" />
          WHAT DRIVES US
        </p>

        <h2
          className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] md:text-[64px] md:leading-[0.92] tracking-[0] uppercase text-white`}
        >
          OUR MISSION
        </h2>

        <p
          className={`${INTER} m-0 font-semibold md:font-bold text-[16px] leading-[1.4] md:text-[22px] md:leading-[1.3] tracking-[0] text-white`}
        >
          Make personal safety more accessible through practical products,
          technology and awareness.
        </p>
      </div>

      {/* ---------- Right Container: OUR VISION ---------- */}
      <div className="relative z-10 w-full max-w-[361px] min-h-[218px] py-[28px] px-[24px] rounded-none gap-[16px] bg-transparent text-white opacity-100 flex flex-col justify-center transition-shadow duration-300 md:max-w-none md:min-h-[360px] md:px-[clamp(32px,8vw,120px)] md:py-[56px] md:gap-[20px] md:hover:shadow-[0_0_80px_rgba(236,0,140,0.28)]">
        <p
          className={`${INTER} m-0 font-normal text-[12px] leading-[1.5] tracking-[0] text-[#E6007E] md:text-[#EC008C]`}
        >
          Proposed. Founder approval needed.
        </p>

        <h2
          className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] md:text-[64px] md:leading-[0.92] tracking-[0] uppercase text-white`}
        >
          OUR VISION
        </h2>

        <p
          className={`${INTER} m-0 font-semibold md:font-bold text-[16px] leading-[1.4] md:text-[22px] md:leading-[1.3] tracking-[0] text-[#FFFFFFB8] md:text-[#BDBDBD]`}
        >
          Build a world where personal safety is an everyday priority and people
          feel more informed, prepared and confident.
        </p>
      </div>
    </section>
  );
}
