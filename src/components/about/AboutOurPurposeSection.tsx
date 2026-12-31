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
      className="w-full bg-[#E6007E] text-white opacity-100 py-[40px] px-[16px] flex flex-col gap-6 md:w-[1440px] md:px-[120px] md:pt-[120px] md:pb-[106px] md:gap-[40px]"
    >
      {/* ---------- Header Block ---------- */}
      <div className="flex flex-col items-center text-center md:items-start md:text-left w-full max-w-[361px] mx-auto md:mx-0 md:max-w-none md:w-[1200px]">
        <p className="sec-eyebrow sec-dash-mobile text-white">
          OUR PURPOSE
        </p>

        <h2
          id="our-purpose-heading"
          className="sec-title"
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
              className={`${ANTON} font-normal text-[24px] leading-[1.1] md:text-[32px] md:leading-[1] tracking-[0] text-[#111111] shrink-0 max-md:w-[28px]`}
            >
              {item.number}
            </span>

            <p
              className={`${INTER} m-0 font-semibold md:font-bold text-[16px] leading-[1.35] md:text-[22px] md:leading-[1.3] tracking-[0] max-md:tracking-[-0.01em] text-white`}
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
