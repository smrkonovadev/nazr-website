import Image from "next/image";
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
}

const APPROACH_CARDS: ApproachCard[] = [
  {
    number: "01",
    title: "PRACTICAL PRODUCTS",
    description:
      "Everyday safety tools designed with convenience and accessibility in mind.",
    linkLabel: "Go to Shop",
    href: "/shop",
    image: "/images/About/Media_ Actual product image.png",
    alt: "On Me safety spray and Sip Check drink cover kit",
    imageObjectClass: "object-contain",
  },
  {
    number: "02",
    title: "TECHNOLOGY",
    description: "Digital safety support through the NAZR app.",
    linkLabel: "Go to The App",
    href: "/nazrapp",
    image: "/images/About/Media_ Real app screenshot.png",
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
    image: "/images/About/Media_ Workshop or campaign photo.png",
    alt: "Women engaging with a NAZR community awareness wall",
    imageObjectClass: "object-cover",
  },
  {
    number: "04",
    title: "EVERYDAY ACCESSIBILITY",
    description: "Making personal safety part of everyday routines.",
    linkLabel: "Go to Shop",
    href: "/shop",
    image: "/images/About/Media_ Everyday carry lifestyle photo.png",
    alt: "On Me safety spray clipped onto a black everyday tote bag",
    imageObjectClass: "object-cover",
  },
];

export function AboutApproachSection() {
  return (
    <section
      aria-labelledby="nazr-approach-heading"
      className="w-full bg-[#F5F5F5] text-[#111111] opacity-100 py-[48px] px-[16px] flex flex-col gap-[24px] md:w-[1440px] md:min-h-[1046px] md:p-[120px] md:gap-[48px]"
    >
      {/* ---------- Label & Header Container ---------- */}
      <div className="w-full max-w-[361px] mx-auto md:mx-0 md:max-w-none md:w-[1200px] md:min-h-[174px] flex flex-col items-start gap-[14px] md:gap-[20px] opacity-100">
        <p
          className={`${INTER} m-0 flex items-center gap-3 font-medium md:font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] md:text-[#EC008C]`}
        >
          <span aria-hidden="true" className="block w-7 h-[2px] bg-[#E6007E] md:bg-[#EC008C]" />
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
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-[361px] mx-auto md:mx-0 md:max-w-none md:w-[1200px] md:min-h-[591px] md:gap-[24px] opacity-100">
        {APPROACH_CARDS.map((card) => (
          <article
            key={card.number}
            className="w-full min-h-[480px] pt-[16px] pr-[16px] pb-[20px] pl-[16px] rounded-[16px] border-0 md:p-0 md:pb-5 md:rounded-none md:w-[282px] md:min-h-[591px] md:border md:border-[#111111] bg-white flex flex-col gap-[16px] opacity-100 overflow-hidden"
          >
            {/* Card Image */}
            <div className="relative w-full h-[280px] rounded-[12px] p-0 md:w-[280px] md:h-[380px] md:rounded-[20px] md:p-[20px] gap-[10px] overflow-hidden shrink-0 bg-white opacity-100">
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(max-width: 767px) 329px, 280px"
                className={card.imageObjectClass ?? "object-cover"}
              />
            </div>

            {/* Card Copy */}
            <div className="flex-1 px-0 md:px-5 flex flex-col">
              <div className="flex flex-col gap-[8px] md:gap-0">
                <span
                  className={`${ANTON} font-normal text-[28px] leading-[1] md:text-[48px] md:leading-[0.92] tracking-[0] text-[#E6007E] md:text-[#EC008C]`}
                >
                  {card.number}
                </span>

                <h3
                  className={`${ANTON} m-0 md:mt-2.5 font-normal text-[24px] leading-[1.1] md:text-[30px] md:leading-[1] tracking-[0] uppercase text-[#111111]`}
                >
                  {card.title}
                </h3>

                <p
                  className={`${INTER} m-0 md:mt-2 font-normal text-[14px] leading-[1.6] md:leading-[1.55] tracking-[0] text-[#111111A3] md:text-[#5C5C5C]`}
                >
                  {card.description}
                </p>
              </div>

              <Link
                href={card.href}
                className={`${INTER} mt-auto pt-3 md:pt-4 inline-flex items-center gap-2 font-semibold text-[15px] leading-[1.2] tracking-[0] text-[#E6007E] md:text-[#EC008C] hover:opacity-80 transition-opacity w-fit`}
              >
                <span>{card.linkLabel}</span>
                <SmallArrow strokeWidth={2} className="w-[12px] h-[10px] shrink-0" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
