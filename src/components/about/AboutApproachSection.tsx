import Image from "@/components/ui/ZoomImage";
import Link from "next/link";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";

interface ApproachCard {
  number: string;
  title: string;
  description: string;
  linkLabel: string;
  href: string;
  image: string;
  alt: string;
  imageObjectClass?: string;
  highlighted?: boolean;
}

const APPROACH_CARDS: ApproachCard[] = [
  {
    number: "01",
    title: "PRACTICAL PRODUCTS",
    description:
      "Everyday safety tools designed with convenience and accessibility in mind.",
    linkLabel: "Go to Shop",
    href: "/shop",
    image: "/images/About/mobile/practical-products.webp",
    alt: "On Me safety spray and Sip Check drink cover kit",
    imageObjectClass: "object-cover max-md:object-[50%_55%]",
  },
  {
    number: "02",
    title: "TECHNOLOGY",
    description: "Digital safety support through the NAZR app.",
    linkLabel: "Go to The App",
    href: "/nazrapp",
    highlighted: true,
    image: "/images/About/mobile/technology.webp",
    alt: "Hand holding smartphone running the NAZR SOS and Shield Mode app",
    imageObjectClass: "object-cover",
  },
  {
    number: "03",
    title: "AWARENESS",
    description:
      "Encouraging conversations and education around personal safety.",
    linkLabel: "Go to Community",
    href: "/#community",
    image: "/images/About/approach-awareness.webp",
    alt: "Women engaging with a NAZR community awareness wall",
    imageObjectClass: "object-cover max-md:object-[50%_64%]",
  },
  {
    number: "04",
    title: "EVERYDAY ACCESSIBILITY",
    description: "Making personal safety part of everyday routines.",
    linkLabel: "Go to Shop",
    href: "/shop",
    image: "/images/About/approach-everyday.webp",
    alt: "On Me safety spray clipped onto a black everyday tote bag",
    imageObjectClass: "object-cover max-md:object-[50%_65%]",
  },
];

export function AboutApproachSection() {
  return (
    <section
      aria-labelledby="nazr-approach-heading"
      className="w-full bg-[#F5F5F5] text-[#111111] opacity-100 py-12 px-[16px] flex flex-col gap-6 md:px-[120px] md:pt-[120px] md:pb-[173px] md:gap-[48px]"
    >
      {/* ---------- Label & Header Container ---------- */}
      <div className="w-full max-w-[361px] mx-auto md:mx-0 md:max-w-none flex flex-col items-center text-center md:items-start md:text-left gap-[14px] md:gap-[20px] opacity-100">
        <p
          className={`translate-y-[-2px] md:translate-y-[4px] ${INTER} m-0 flex items-center gap-[12px] text-[14px] font-medium leading-[14px] tracking-[0.14em] md:font-semibold md:leading-[15px] uppercase text-[#E6007E] md:text-[#EC008C]`}
        >
          <span aria-hidden="true" className="block w-7 h-[2px] shrink-0 bg-[#E6007E] md:bg-[#EC008C]" />
          THE NAZR APPROACH
        </p>

        <h2
          id="nazr-approach-heading"
          className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] tracking-[0] uppercase text-[#111111] md:text-[64px] md:leading-[70px]`}
        >
          MORE THAN JUST
          <br className="md:hidden" />{" "}
          <span className="hidden md:inline">SAFETY</span>
          <span className="md:hidden">SAFETY </span>
          <br className="hidden md:block" />
          PRODUCTS.
        </h2>
      </div>

      {/* ---------- 4 Approach Cards ---------- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-[14px] w-full max-w-[361px] mx-auto md:mx-0 md:max-w-none md:w-full md:gap-[24px] opacity-100 group/approach">
        {APPROACH_CARDS.map((card) => (
          // Card 02 is lit by default; hovering another card (desktop) moves the pink outline there, with a glow.
          <article
            key={card.number}
            data-ap={card.highlighted ? undefined : ""}
            className={`group w-full pt-[16px] pr-[16px] pb-[20px] pl-[16px] rounded-[16px] border md:p-[16px] md:rounded-[20px] md:h-[530px] md:bg-transparent bg-white flex flex-col gap-[16px] opacity-100 overflow-hidden transition-[border-color,box-shadow] duration-300 md:hover:shadow-[0_0_10px_rgba(248,0,144,0.55)] ${
              card.highlighted
                ? "border-[#BDBDBD] md:border-[#E6007E] md:shadow-[0_0_10px_rgba(248,0,144,0.55)] md:group-has-[[data-ap]:hover]/approach:border-[#BDBDBD] md:group-has-[[data-ap]:hover]/approach:shadow-none"
                : "border-[#BDBDBD] md:hover:border-[#E6007E]"
            }`}
          >
            {/* Card Image */}
            <div className="relative w-full h-[280px] rounded-[12px] p-0 md:h-[274px] md:rounded-[20px] md:p-0 gap-[10px] overflow-hidden shrink-0 bg-white opacity-100">
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(max-width: 767px) 329px, 280px"
                className={`${card.imageObjectClass ?? "object-cover"} transition-transform duration-500 ease-out group-hover:scale-[1.06]`}
              />
            </div>

            {/* Card Copy */}
            <div className="flex-1 px-0 flex flex-col gap-[16px] md:gap-0">
              <div className="flex flex-col gap-[8px] md:gap-[16px]">
                <span
                  className={`${ANTON} font-normal text-[28px] leading-[1] md:text-[48px] md:leading-[0.92] tracking-[0] text-[#E6007E] md:text-[#EC008C]`}
                >
                  {card.number}
                </span>

                <h3
                  className={`${ANTON} m-0 font-normal text-[24px] leading-[1.1] md:text-[30px] md:leading-[1] tracking-[0] uppercase text-[#111111]`}
                >
                  {card.title}
                </h3>

                <p
                  className={`${INTER} m-0 font-normal text-[16px] leading-[1.6] md:leading-[1.55] tracking-[0] max-md:leading-[22px] text-[#111111A3] md:text-[#5C5C5C] ${card.number === "01" ? "max-md:tracking-[-0.01em]" : ""}`}
                >
                  {card.description}
                </p>
              </div>

              <Link
                href={card.href}
                className={`${INTER} mt-auto inline-flex items-center gap-2 font-semibold text-[15px] leading-[1.2] tracking-[0] text-[#E6007E] md:text-[#EC008C] hover:opacity-80 transition-opacity w-fit`}
              >
                <span>{card.linkLabel}</span>
                <SmallArrow strokeWidth={2} className="btn-arrow md:mx-[3px] w-[12px] h-[10px] shrink-0" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
