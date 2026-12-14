import Image from "next/image";
import { ANTON, INTER } from "@/components/home/shared";

interface ValueItem {
  number: string;
  title: string;
  description: string;
  icon: string;
  maskPink?: boolean;
}

const ROW_1: ValueItem[] = [
  {
    number: "01",
    title: "EMPOWERMENT",
    description:
      "Encouraging people to take an active role in their personal safety.",
    icon: "/images/About/Shield.svg",
    maskPink: true,
  },
  {
    number: "02",
    title: "ACCESSIBILITY",
    description: "Making safety tools and information easier to access.",
    icon: "/images/About/Access.svg",
  },
];

const ROW_2: ValueItem[] = [
  {
    number: "03",
    title: "INNOVATION",
    description:
      "Exploring practical products and technology-led solutions.",
    icon: "/images/About/Trending.svg",
  },
  {
    number: "04",
    title: "AWARENESS",
    description:
      "Making personal safety an important everyday conversation.",
    icon: "/images/About/Message.svg",
  },
];

function ValueCard({ item }: { item: ValueItem }) {
  return (
    <article className="w-full min-h-[118px] p-[20px] rounded-[16px] bg-[#FFFFFF0F] flex items-start gap-[16px] md:w-[588px] md:min-h-[164px] md:rounded-[20px] md:p-[36px] md:bg-[#252525] md:items-center md:gap-[28px] opacity-100">
      <span
        className={`${ANTON} font-normal text-[40px] leading-[1] md:text-[72px] md:leading-[0.92] tracking-[0] text-[#EC008C] shrink-0`}
      >
        {item.number}
      </span>

      <div className="flex-1 md:w-[428px] md:min-h-[92px] flex flex-col justify-center gap-[8px] md:gap-[10px] opacity-100">
        <div className="flex items-center gap-2.5">
          {item.maskPink ? (
            <span
              aria-hidden="true"
              className="inline-block w-[20px] h-[20px] shrink-0 bg-[#EC008C]"
              style={{
                WebkitMask: `url("${item.icon}") no-repeat center / contain`,
                mask: `url("${item.icon}") no-repeat center / contain`,
              }}
            />
          ) : (
            <Image
              src={item.icon}
              alt=""
              width={20}
              height={20}
              className="w-[20px] h-[20px] shrink-0"
            />
          )}

          <h3
            className={`${ANTON} m-0 font-normal text-[24px] leading-[1.1] md:text-[30px] md:leading-[1] tracking-[0] uppercase text-white`}
          >
            {item.title}
          </h3>
        </div>

        <p
          className={`${INTER} m-0 font-normal text-[14px] md:text-[16px] leading-[1.6] tracking-[0] text-[#FFFFFFB8] md:text-[#BDBDBD]`}
        >
          {item.description}
        </p>
      </div>
    </article>
  );
}

export function AboutValuesSection() {
  return (
    <section
      aria-labelledby="about-values-heading"
      className="w-full bg-[#111111] text-white opacity-100 py-[48px] px-[16px] flex flex-col gap-[24px] md:w-[1440px] md:min-h-[820px] md:p-[120px] md:gap-[48px]"
    >
      {/* ---------- Label & Header Row ---------- */}
      <div className="w-full max-w-[361px] mx-auto md:mx-0 md:max-w-none flex flex-col gap-[14px] md:w-[1200px] md:min-h-[174px] md:flex-row md:items-end md:justify-between opacity-100">
        <div className="w-full md:w-[640px] md:min-h-[174px] flex flex-col justify-center gap-[14px] md:gap-[20px] opacity-100">
          <p
            className={`${INTER} m-0 flex items-center gap-3 font-medium md:font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
          >
            <span aria-hidden="true" className="block w-7 h-[2px] bg-[#EC008C]" />
            WHAT WE BELIEVE IN
          </p>

          <h2
            id="about-values-heading"
            className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] tracking-[0] uppercase text-white md:text-[64px] md:leading-[70px]`}
          >
            THE VALUES BEHIND
            <br />
            EVERYTHING WE DO.
          </h2>
        </div>

        <div className="md:w-[560px] md:min-h-[174px] flex flex-col justify-end md:items-end gap-[20px] opacity-100 pb-1">
          <p
            className={`${INTER} m-0 font-normal text-[12px] leading-[1.5] tracking-[0] text-[#EC008C]`}
          >
            Values are proposed. Confirm with the founder.
          </p>
        </div>
      </div>

      {/* ---------- Cards Container ---------- */}
      <div className="flex flex-col gap-[12px] md:gap-[48px] w-full max-w-[361px] mx-auto md:mx-0 md:max-w-none md:w-[1200px]">
        {/* ---------- Row 1 ---------- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px] w-full md:w-[1200px] md:min-h-[164px] md:gap-[24px] opacity-100">
          {ROW_1.map((item) => (
            <ValueCard key={item.number} item={item} />
          ))}
        </div>

        {/* ---------- Row 2 ---------- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px] w-full md:w-[1200px] md:min-h-[164px] md:gap-[24px] opacity-100">
          {ROW_2.map((item) => (
            <ValueCard key={item.number} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
