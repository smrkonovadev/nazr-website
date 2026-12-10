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
      className="w-full bg-[#F5F5F5] text-[#111111] opacity-100 px-4 py-12 flex flex-col gap-10 md:w-[1440px] md:min-h-[1046px] md:p-[120px] md:gap-[48px]"
    >
      {/* ---------- Label & Header Container ---------- */}
      <div className="w-full md:w-[1200px] md:min-h-[174px] flex flex-col items-start gap-[20px] opacity-100">
        <p
          className={`${INTER} m-0 flex items-center gap-3 font-semibold text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#EC008C]`}
        >
          <span aria-hidden="true" className="block w-7 h-[2px] bg-[#EC008C]" />
          THE NAZR APPROACH
        </p>

        <h2
          id="nazr-approach-heading"
          className={`${ANTON} m-0 font-normal text-[40px] leading-[1.08] tracking-[0] uppercase text-[#111111] md:text-[64px] md:leading-[70px]`}
        >
          MORE THAN JUST SAFETY
          <br />
          PRODUCTS.
        </h2>
      </div>

      {/* ---------- 4 Approach Cards ---------- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full md:w-[1200px] md:min-h-[591px] md:gap-[24px] opacity-100">
        {APPROACH_CARDS.map((card) => (
          <article
            key={card.number}
            className="w-full md:w-[282px] md:min-h-[591px] border border-[#111111] bg-white flex flex-col gap-[16px] pb-5 opacity-100 overflow-hidden"
          >
            {/* Card Image */}
            <div className="relative w-full h-[300px] md:w-[280px] md:h-[380px] rounded-[20px] p-[20px] gap-[10px] overflow-hidden shrink-0 bg-white opacity-100">
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(max-width: 767px) 100vw, 280px"
                className={card.imageObjectClass ?? "object-cover"}
              />
            </div>

            {/* Card Copy */}
            <div className="flex-1 px-5 flex flex-col">
              <span
                className={`${ANTON} font-normal text-[48px] leading-[0.92] tracking-[0] text-[#EC008C]`}
              >
                {card.number}
              </span>

              <h3
                className={`${ANTON} m-0 mt-2.5 font-normal text-[26px] md:text-[30px] leading-[1] tracking-[0] uppercase text-[#111111]`}
              >
                {card.title}
              </h3>

              <p
                className={`${INTER} m-0 mt-2 font-normal text-[14px] leading-[1.55] tracking-[0] text-[#5C5C5C]`}
              >
                {card.description}
              </p>

              <Link
                href={card.href}
                className={`${INTER} mt-auto pt-4 inline-flex items-center gap-2 font-semibold text-[15px] leading-[1.2] tracking-[0] text-[#EC008C] hover:opacity-80 transition-opacity w-fit`}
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
