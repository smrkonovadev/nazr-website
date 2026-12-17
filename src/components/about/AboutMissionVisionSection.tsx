import { ANTON, INTER } from "@/components/home/shared";

export function AboutMissionVisionSection() {
  return (
    <section
      aria-label="Our Mission and Vision"
      className="w-full bg-white py-[48px] px-[16px] flex flex-col items-center gap-[12px] md:bg-transparent md:p-0 md:gap-0 md:grid md:grid-cols-2 md:w-[1440px] md:min-h-[452px] opacity-100"
    >
      {/* ---------- Left Container: OUR MISSION ---------- */}
      <div className="w-full max-w-[361px] min-h-[218px] py-[32px] px-[24px] rounded-[16px] gap-[16px] bg-[#E6007E] text-white opacity-100 flex flex-col justify-center md:max-w-none md:rounded-none md:w-[720px] md:min-h-[452px] md:pt-[120px] md:pr-[80px] md:pb-[120px] md:pl-[120px] md:gap-[24px]">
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
      <div className="w-full max-w-[361px] min-h-[218px] py-[32px] px-[24px] rounded-[16px] gap-[16px] bg-[#111111] text-white opacity-100 flex flex-col justify-center md:max-w-none md:rounded-none md:w-[720px] md:min-h-[452px] md:pt-[120px] md:pr-[80px] md:pb-[120px] md:pl-[120px] md:gap-[24px]">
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
