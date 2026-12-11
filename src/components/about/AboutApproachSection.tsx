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
  /** Image fit and crop: mobile (Figma 526:7694) crops every photo to cover; desktop keeps its own fit. */
  imageClass: string;
  /** Figma's mobile photo, where it differs from the desktop one. */
  mobileImage?: string;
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
    mobileImage: "/images/About/mobile/practical-products.webp",
    alt: "On Me safety spray and Sip Check drink cover kit",
    imageClass: "object-cover object-[50%_53%] md:object-contain md:object-center",
  },
  {
    number: "02",
    title: "TECHNOLOGY",
    description: "Digital safety support through the NAZR app.",
    linkLabel: "Go to The App",
    href: "/nazrapp",
    image: "/images/About/Media_ Real app screenshot.png",
    mobileImage: "/images/About/mobile/technology.webp",
    alt: "Hand holding smartphone running the NAZR SOS and Shield Mode app",
    imageClass: "object-cover",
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
    imageClass: "object-cover object-[50%_63%] md:object-center",
  },
  {
    number: "04",
    title: "EVERYDAY ACCESSIBILITY",
    description: "Making personal safety part of everyday routines.",
    linkLabel: "Go to Shop",
    href: "/shop",
    image: "/images/About/Media_ Everyday carry lifestyle photo.png",
    alt: "On Me safety spray clipped onto a black everyday tote bag",
    imageClass: "object-cover object-[50%_63%] md:object-center",
  },
];

export function AboutApproachSection() {
  return (
    <section
      aria-labelledby="nazr-approach-heading"
      className="w-full bg-[#F5F5F5] text-[#111111] opacity-100 px-4 py-12 flex flex-col gap-6 md:w-[1440px] md:min-h-[1046px] md:p-[120px] md:gap-[48px]"
    >
      {/* ---------- Label & Header Container ---------- */}
      <div className="w-full md:w-[1200px] md:min-h-[174px] flex flex-col items-start gap-[14px] md:gap-[20px] opacity-100">
        <p
          className={`${INTER} m-0 flex items-center gap-3 font-medium text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] md:font-semibold md:text-[#EC008C]`}
        >
          <span aria-hidden="true" className="block w-7 h-[2px] bg-[#E6007E] md:bg-[#EC008C]" />
          THE NAZR APPROACH
        </p>

        <h2
          id="nazr-approach-heading"
          className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] tracking-[0] uppercase text-[#111111] md:text-[64px] md:leading-[70px]`}
        >
          MORE THAN JUST SAFETY{" "}
          <br className="hidden md:block" />
          PRODUCTS.
        </h2>
      </div>

      {/* ---------- 4 Approach Cards ---------- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-[14px] w-full md:w-[1200px] md:min-h-[591px] md:gap-[24px] opacity-100">
        {APPROACH_CARDS.map((card) => (
          <article
            key={card.number}
            className="w-full md:w-[282px] md:min-h-[591px] rounded-[16px] md:rounded-none md:border md:border-[#111111] bg-white flex flex-col gap-[16px] px-4 pt-4 pb-5 md:px-0 md:pt-0 opacity-100 overflow-hidden"
          >
            {/* Card Image */}
            <div className="relative w-full h-[280px] md:w-[280px] md:h-[380px] rounded-[12px] md:rounded-[20px] md:p-[20px] gap-[10px] overflow-hidden shrink-0 bg-white opacity-100">
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(max-width: 767px) 100vw, 280px"
                className={`${card.imageClass} ${card.mobileImage ? "max-md:hidden" : ""}`}
              />
              {card.mobileImage && (
                <Image src={card.mobileImage} alt={card.alt} fill sizes="360px" className={`${card.imageClass} md:hidden`} />
              )}
            </div>

            {/* Card Copy */}
            <div className="flex-1 md:px-5 flex flex-col">
              <span
                className={`${ANTON} font-normal text-[28px] leading-none md:text-[48px] md:leading-[0.92] tracking-[0] text-[#E6007E] md:text-[#EC008C]`}
              >
                {card.number}
              </span>

              <h3
                className={`${ANTON} m-0 mt-2 md:mt-2.5 font-normal text-[24px] leading-[1.1] md:text-[30px] md:leading-[1] tracking-[0] uppercase text-[#111111]`}
              >
                {card.title}
              </h3>

              <p
                className={`${INTER} m-0 mt-2 font-normal text-[14px] leading-[1.6] md:leading-[1.55] tracking-[0] text-[#111111]/[0.64] md:text-[#5C5C5C]`}
              >
                {card.description}
              </p>

              <Link
                href={card.href}
                className={`${INTER} mt-auto pt-4 inline-flex items-center gap-2 font-semibold text-[15px] leading-[1.2] tracking-[0] text-[#E6007E] md:text-[#EC008C] hover:opacity-80 transition-opacity w-fit`}
              >
                <span>{card.linkLabel}</span>
                <SmallArrow strokeWidth={2} className="w-[13px] h-[11px] md:w-[12px] md:h-[10px] shrink-0" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
