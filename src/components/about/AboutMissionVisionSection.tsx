import { ANTON, INTER } from "@/components/home/shared";

// Mobile (Figma 526:7683): two inset rounded cards on white.
export function AboutMissionVisionSection() {
  return (
    <section
      aria-label="Our Mission and Vision"
      className="w-full grid grid-cols-1 gap-3 bg-white px-4 py-12 md:gap-0 md:bg-transparent md:p-0 md:grid-cols-2 md:w-[1440px] md:min-h-[452px] opacity-100"
    >
      {/* ---------- Left Container: OUR MISSION ---------- */}
      <div className="w-full bg-[#E6007E] text-white opacity-100 rounded-[16px] px-6 py-8 flex flex-col justify-center gap-4 md:rounded-none md:gap-[24px] md:w-[720px] md:min-h-[452px] md:pt-[120px] md:pr-[80px] md:pb-[120px] md:pl-[120px]">
        <p
          className={`${INTER} m-0 flex items-center gap-3 font-medium text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-white md:font-semibold`}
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
          className={`${INTER} m-0 font-semibold text-[16px] leading-[1.4] md:font-bold md:text-[22px] md:leading-[1.3] tracking-[0] text-white`}
        >
          Make personal safety more accessible through practical products,
          technology and awareness.
        </p>
      </div>

      {/* ---------- Right Container: OUR VISION ---------- */}
      <div className="w-full bg-[#111111] text-white opacity-100 rounded-[16px] px-6 py-8 flex flex-col justify-center gap-4 md:rounded-none md:gap-[24px] md:w-[720px] md:min-h-[452px] md:pt-[120px] md:pr-[80px] md:pb-[120px] md:pl-[120px]">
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
          className={`${INTER} m-0 font-semibold text-[16px] leading-[1.4] md:font-bold md:text-[22px] md:leading-[1.3] tracking-[0] text-white/[0.72] md:text-[#BDBDBD]`}
        >
          Build a world where personal safety is an everyday priority and people
          feel more informed, prepared and confident.
        </p>
      </div>
    </section>
  );
}
