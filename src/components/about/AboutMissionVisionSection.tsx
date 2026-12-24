import { ANTON, INTER } from "@/components/home/shared";

export function AboutMissionVisionSection() {
  return (
    <section
      aria-label="Our Mission and Vision"
      className="group relative isolate w-full overflow-hidden bg-white py-[48px] px-[16px] flex flex-col items-center gap-[12px] md:bg-transparent md:p-0 md:gap-0 md:grid md:grid-cols-2 md:min-h-[448px] md:has-[>div:nth-child(3):hover]:[&>span]:translate-x-full opacity-100"
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-0 hidden w-1/2 bg-[#E6007E] transition-transform duration-500 ease-out md:block" />
      {/* ---------- Left Container: OUR MISSION ---------- */}
      <div className="relative z-10 w-full max-w-[361px] min-h-[218px] py-[32px] px-[24px] rounded-[16px] md:rounded-none items-center text-center md:items-start md:text-left gap-[16px] bg-[#E6007E] text-white opacity-100 flex flex-col justify-center md:justify-start transition-shadow duration-300 md:max-w-none md:min-h-[448px] md:bg-transparent md:pl-[120px] md:pr-[80px] md:py-[120px] md:gap-[24px] md:hover:shadow-[0_0_80px_rgba(236,0,140,0.28)]">
        <p
          className={`translate-y-[0px] md:translate-y-[8px] ${INTER} m-0 flex items-center gap-[12px] text-[14px] font-medium leading-[14px] tracking-[0.14em] md:font-semibold md:leading-[15px] uppercase text-white`}
        >
          <span aria-hidden="true" className="block w-7 h-[2px] shrink-0 bg-white" />
          WHAT DRIVES US
        </p>

        <h2
          className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] md:text-[64px] md:leading-[0.92] tracking-[0] uppercase text-white`}
        >
          OUR MISSION
        </h2>

        <p
          className={`${INTER} m-0 font-normal text-[16px] leading-[1.4] md:leading-[1.3] tracking-[0] max-md:tracking-[-0.01em] text-white`}
        >
          Make personal safety more accessible through practical products,
          technology and awareness.
        </p>
      </div>

      {/* ---------- Right Container: OUR VISION ---------- */}
      <div className="relative z-10 w-full max-w-[361px] min-h-[218px] py-[32px] px-[24px] rounded-[16px] md:rounded-none items-center text-center md:items-start md:text-left gap-[16px] bg-[#111111] md:bg-transparent text-white opacity-100 flex flex-col justify-center md:justify-start transition-shadow duration-300 md:max-w-none md:min-h-[448px] md:pl-[120px] md:pr-[80px] md:py-[120px] md:gap-[24px] md:hover:shadow-[0_0_80px_rgba(236,0,140,0.28)]">
        <p
          className={`translate-y-[0px] md:translate-y-[8px] ${INTER} m-0 flex items-center gap-[12px] text-[14px] font-medium leading-[14px] tracking-[0.14em] md:font-semibold md:leading-[15px] uppercase text-white`}
        >
          <span aria-hidden="true" className="block w-7 h-[2px] shrink-0 bg-white" />
          THE FUTURE WE SEE
        </p>

        <h2
          className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] md:text-[64px] md:leading-[0.92] tracking-[0] uppercase text-white`}
        >
          OUR VISION
        </h2>

        <p
          className={`${INTER} m-0 font-normal text-[16px] leading-[1.4] md:leading-[1.3] tracking-[0] max-md:tracking-[-0.01em] text-[#FFFFFFB8] md:text-[#BDBDBD]`}
        >
          Build a world where personal safety is an everyday priority and people
          feel more informed, prepared and confident.
        </p>
      </div>
    </section>
  );
}
