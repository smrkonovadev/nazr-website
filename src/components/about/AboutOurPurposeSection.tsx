import { ANTON, INTER } from "@/components/home/shared";

const PURPOSE_ITEMS = [
  {
    number: "01",
    prefix: "Making personal safety more ",
    highlight: "accessible",
    suffix: ".",
  },
  {
    number: "02",
    prefix: "Encouraging ",
    highlight: "awareness",
    suffix: " and preparedness.",
  },
  {
    number: "03",
    prefix: "Bringing practical safety tools into ",
    highlight: "everyday routines",
    suffix: ".",
  },
  {
    number: "04",
    prefix: "Making safety conversations more ",
    highlight: "visible",
    suffix: ".",
  },
] as const;

export function AboutOurPurposeSection() {
  return (
    <section
      aria-labelledby="our-purpose-heading"
      className="w-full bg-[#E6007E] text-white opacity-100 py-[48px] px-[16px] flex flex-col gap-[24px] md:w-[1440px] md:min-h-[682px] md:p-[120px] md:gap-[40px]"
    >
      {/* ---------- Header Block ---------- */}
      <div className="flex flex-col items-start gap-[14px] w-full max-w-[361px] mx-auto md:mx-0 md:max-w-none md:gap-4 md:w-[1200px]">
        <p
          className={`${INTER} m-0 flex items-center gap-3 font-medium md:font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-white`}
        >
          <span aria-hidden="true" className="block w-7 h-[2px] bg-white" />
          OUR PURPOSE
        </p>

        <h2
          id="our-purpose-heading"
          className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] tracking-[0] uppercase md:text-[80px] md:leading-[0.88]`}
        >
          <span className="text-white">BECAUSE </span>
          <span className="text-[#111111]">EVERYDAY</span>
          <span className="text-white">
            <br className="md:hidden" /> SAFETY MATTERS.
          </span>
        </h2>
      </div>

      {/* ---------- Numbered Purpose List ---------- */}
      <ol
        role="list"
        className="list-none m-0 p-0 w-full max-w-[361px] mx-auto md:mx-0 md:max-w-none flex flex-col md:w-[1200px] md:min-h-[292px] opacity-100"
      >
        {PURPOSE_ITEMS.map((item) => (
          <li
            key={item.number}
            className="border-t border-[#FFFFFF52] md:border-white w-full min-h-[59px] md:w-[1200px] md:min-h-[73px] py-[16px] md:py-[20px] flex items-center gap-[16px] md:gap-[32px] opacity-100"
          >
            <span
              className={`${ANTON} font-normal text-[24px] leading-[1.1] md:text-[32px] md:leading-[1] tracking-[0] text-[#111111] shrink-0`}
            >
              {item.number}
            </span>

            <p
              className={`${INTER} m-0 font-semibold md:font-bold text-[16px] leading-[1.35] md:text-[22px] md:leading-[1.3] tracking-[0] text-white`}
            >
              {item.prefix}
              <span className="text-[#111111]">{item.highlight}</span>
              {item.suffix}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
