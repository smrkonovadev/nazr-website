import Image from "@/components/ui/ZoomImage";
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
    <article className="w-full min-h-[118px] p-[20px] rounded-[16px] bg-[#FFFFFF0F] flex items-center md:min-h-[164px] md:rounded-[20px] md:p-[36px] md:bg-[#252525] opacity-100">
      {/* Number + text move as one block, centred vertically so the space
          above and below is equal however tall the card is stretched. */}
      <div className="w-full flex items-start gap-[16px] md:gap-[28px]">
      <span
        className={`${ANTON} font-normal text-[40px] leading-[1] md:text-[72px] md:leading-[0.92] tracking-[0] text-[#E6007E] md:text-[#EC008C] shrink-0 max-md:w-[44px]`}
      >
        {item.number}
      </span>

      <div className="flex-1 md:w-[428px] flex flex-col justify-center md:justify-start gap-[8px] md:gap-[10px] opacity-100">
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
          className={`${INTER} m-0 font-normal text-[16px] leading-[22px] tracking-[0] text-[#FFFFFFB8] md:text-[#BDBDBD]`}
        >
          {item.description}
        </p>
      </div>
      </div>
    </article>
  );
}

export function AboutValuesSection() {
  return (
    <section
      aria-labelledby="about-values-heading"
      className="w-full bg-[#111111] text-white opacity-100 py-12 px-[16px] flex flex-col gap-6 md:px-[120px] md:pt-[120px] md:pb-[101px] md:gap-[48px]"
    >
      {/* ---------- Label & Header Row ---------- */}
      <div className="w-full max-w-[361px] mx-auto md:mx-0 md:max-w-none flex flex-col gap-[14px] md:w-full md:flex-row md:items-end md:justify-between opacity-100">
        <div className="w-full md:w-[640px] flex flex-col items-center text-center md:items-start md:text-left justify-center gap-[14px] md:gap-[20px] opacity-100">
          <p
            className={`translate-y-[-2px] md:translate-y-[4px] ${INTER} m-0 flex items-center gap-[12px] text-[14px] font-medium leading-[14px] tracking-[0.14em] md:font-semibold md:leading-[15px] uppercase text-[#E6007E] md:text-[#EC008C]`}
          >
            <span aria-hidden="true" className="block w-7 h-[2px] shrink-0 bg-[#E6007E] md:bg-[#EC008C]" />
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

      </div>

      {/* ---------- Cards Container ---------- */}
      <div className="flex flex-col gap-[12px] md:gap-[48px] w-full max-w-[361px] mx-auto md:mx-0 md:max-w-none md:w-full">
        {/* ---------- Row 1 ---------- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px] w-full md:min-h-[164px] md:gap-[24px] opacity-100">
          {ROW_1.map((item) => (
            <ValueCard key={item.number} item={item} />
          ))}
        </div>

        {/* ---------- Row 2 ---------- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px] w-full md:min-h-[164px] md:gap-[24px] opacity-100">
          {ROW_2.map((item) => (
            <ValueCard key={item.number} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
