import Image from "next/image";
import { ANTON, INTER } from "@/components/home/shared";

interface FounderCard {
  name: string;
  role: string;
  quote: string;
  image: string;
  alt: string;
}

const FOUNDERS: FounderCard[] = [
  {
    name: "ATUL CHOPRA",
    role: "Co-Founder & CEO",
    quote:
      "Women shouldn't have to choose between freedom and safety. We're building a world where they get both.",
    image: "/images/About/Media_ Atul Chopra portrait.png",
    alt: "Portrait of Atul Chopra, Co-Founder & CEO of NAZR",
  },
  {
    name: "AISHANI MUKHERJEE",
    role: "Co-Founder & COO",
    quote:
      "Safety only works if women actually carry it. So we design products that fit their bags, their style and their lives, not just a checklist.",
    image: "/images/About/Media_ Aishani Mukherjee portrait.png",
    alt: "Portrait of Aishani Mukherjee, Co-Founder & COO of NAZR",
  },
];

export function AboutFoundersSection() {
  return (
    <section
      aria-labelledby="about-founders-heading"
      className="w-full bg-white md:bg-[#F5F5F5] text-[#111111] opacity-100 py-[48px] px-[16px] flex flex-col items-center gap-[24px] md:w-[1440px] md:min-h-[707px] md:p-[120px] md:gap-[48px]"
    >
      {/* ---------- Label & Header Container ---------- */}
      <div className="w-full max-w-[361px] md:max-w-none md:w-[1100px] md:min-h-[91px] flex flex-col items-start text-left md:items-center md:text-center gap-[14px] md:gap-[16px] opacity-100">
        <p
          className={`${INTER} m-0 flex items-center justify-start md:justify-center gap-3 font-medium md:font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
        >
          <span aria-hidden="true" className="block w-7 h-[2px] bg-[#EC008C]" />
          THE PEOPLE BEHIND THE BRAND
        </p>

        <h2
          id="about-founders-heading"
          className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] tracking-[0] text-left md:text-center uppercase text-[#111111] md:text-[64px] md:leading-[0.95]`}
        >
          BUILT BY PEOPLE WHO BELIEVE IN THE PURPOSE.
        </h2>
      </div>

      {/* ---------- Cards Container ---------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-[361px] md:max-w-none md:w-[1200px] md:min-h-[328px] md:gap-[24px] opacity-100">
        {FOUNDERS.map((founder) => (
          <article
            key={founder.name}
            className="bg-[#F5F5F5] md:bg-white rounded-[16px] md:rounded-[24px] pt-[16px] pr-[16px] pb-[24px] pl-[16px] md:pt-[24px] md:pr-[32px] md:pb-[24px] md:pl-[24px] flex flex-col md:flex-row items-center gap-[20px] md:gap-[28px] w-full min-h-[542px] md:w-[588px] md:min-h-[328px] opacity-100"
          >
            {/* Portrait Image */}
            <div className="relative w-full h-[320px] rounded-[12px] md:w-[220px] md:h-[280px] md:rounded-[18px] overflow-hidden shrink-0 opacity-100">
              <Image
                src={founder.image}
                alt={founder.alt}
                fill
                sizes="(max-width: 767px) 329px, 220px"
                className="object-cover"
              />
            </div>

            {/* Quote, Name & Role */}
            <div className="w-full md:w-[284px] flex flex-col items-start gap-[12px] opacity-100">
              <Image
                src="/images/About/%E2%80%9C.svg"
                alt=""
                width={30}
                height={31}
                className="w-[24px] h-[24px] md:w-[30px] md:h-[31px] object-contain opacity-100 shrink-0"
              />

              <div className="w-full md:w-[284px] md:min-h-[150px] flex flex-col gap-[12px] opacity-100">
                <p
                  className={`${INTER} m-0 font-normal text-[14px] md:text-[16px] leading-[1.6] tracking-[0] text-[#4A4A4A]`}
                >
                  {founder.quote}
                </p>

                <h3
                  className={`${ANTON} m-0 font-normal text-[24px] leading-[1.1] md:text-[30px] md:leading-[1] tracking-[0] uppercase text-[#111111]`}
                >
                  {founder.name}
                </h3>

                <p
                  className={`${INTER} m-0 font-semibold text-[15px] leading-[1.2] tracking-[0] text-[#EC008C]`}
                >
                  {founder.role}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
