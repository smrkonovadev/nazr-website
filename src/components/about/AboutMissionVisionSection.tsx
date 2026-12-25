
export function AboutMissionVisionSection() {
  return (
    <section
      aria-label="Our Mission and Vision"
      className="group relative isolate w-full overflow-hidden bg-white py-[48px] px-[16px] flex flex-col items-center gap-[12px] md:bg-transparent md:p-0 md:gap-0 md:grid md:grid-cols-2 md:min-h-[448px] md:has-[>div:nth-child(3):hover]:[&>span]:translate-x-full opacity-100"
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-0 hidden w-1/2 bg-[#E6007E] transition-transform duration-500 ease-out md:block" />
      {/* ---------- Left Container: OUR MISSION ---------- */}
      <div className="relative z-10 w-full max-w-[361px] min-h-[218px] py-[32px] px-[24px] rounded-[16px] md:rounded-none items-center text-center md:items-start md:text-left bg-[#E6007E] text-white opacity-100 flex flex-col justify-center md:justify-start transition-shadow duration-300 md:max-w-none md:min-h-[448px] md:bg-transparent md:pl-[120px] md:pr-[80px] md:py-[120px] md:hover:shadow-[0_0_80px_rgba(236,0,140,0.28)]">
        <p className="sec-eyebrow sec-dash-mobile text-white">
          WHAT DRIVES US
        </p>

        <h2
          className="sec-title text-white"
        >
          OUR MISSION
        </h2>

        <p
          className="sec-sub text-white"
        >
          Make personal safety more accessible through practical products,
          technology and awareness.
        </p>
      </div>

      {/* ---------- Right Container: OUR VISION ---------- */}
      <div className="relative z-10 w-full max-w-[361px] min-h-[218px] py-[32px] px-[24px] rounded-[16px] md:rounded-none items-center text-center md:items-start md:text-left bg-[#111111] md:bg-transparent text-white opacity-100 flex flex-col justify-center md:justify-start transition-shadow duration-300 md:max-w-none md:min-h-[448px] md:pl-[120px] md:pr-[80px] md:py-[120px] md:hover:shadow-[0_0_80px_rgba(236,0,140,0.28)]">
        <p className="sec-eyebrow sec-dash-mobile text-white">
          THE FUTURE WE SEE
        </p>

        <h2
          className="sec-title text-white"
        >
          OUR VISION
        </h2>

        <p
          className="sec-sub text-[#FFFFFFB8] md:text-[#BDBDBD]"
        >
          Build a world where personal safety is an everyday priority and people
          feel more informed, prepared and confident.
        </p>
      </div>
    </section>
  );
}
