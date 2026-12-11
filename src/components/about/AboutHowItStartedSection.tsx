import Image from "next/image";
import { ANTON, INTER } from "@/components/home/shared";

interface ChapterItem {
  chapter: string;
  title: string;
  description: string;
  image: string;
  /** Figma's mobile photo, where it differs from the desktop one. */
  mobileImage?: string;
  alt: string;
  reverseDesktop?: boolean;
}

// Mobile follows Figma 526:7640: left-aligned header, 24px between blocks, unframed 240px photos.

const CHAPTERS: ChapterItem[] = [
  {
    chapter: "CHAPTER 01",
    title: "WHY NAZR WAS CREATED",
    description:
      "In India, women grow up being watched. NAZR, the gaze, takes that word back. The founders started NAZR because the safety conversation in India still focused on restrictions instead of readiness. They wanted to give women the tools, knowledge and community to move through the world with confidence. The world stares. We stare back.",
    image: "/images/About/Media_ Authentic brand photograph.png",
    mobileImage: "/images/About/mobile/chapter-01.webp",
    alt: "Friends playing cards with the pink On Me safety spray on the table",
  },
  {
    chapter: "CHAPTER 02",
    title: "THE PROBLEM WE SAW",
    description:
      "Women often have to think twice before enjoying simple things in life because of safety concerns. Whether it's going out late, partying, travelling alone or exploring new places, they are constantly told to be careful, stay home or avoid taking risks. Safety shouldn't come at the cost of freedom. Women deserve to enjoy life, make their own choices and feel confident doing so.",
    image: "/images/About/Media_ Founder-approved image.png",
    alt: "Hands reaching toward a glass sealed with a purple NAZR Sip Check cover",
    reverseDesktop: true,
  },
  {
    chapter: "CHAPTER 03",
    title: "PRODUCTS AND TECHNOLOGY, TOGETHER",
    description:
      "There's a need for safety that fits naturally into their lifestyle combining easy-to-carry physical safety products with technology that helps them stay connected and access support when needed.",
    image: "/images/About/Media_ Founder-approved image (1).png",
    alt: "On Me pepper spray, Sip Check drink cover, and NAZR App running together",
  },
];

export function AboutHowItStartedSection() {
  return (
    <section
      aria-labelledby="how-it-started-heading"
      className="w-full bg-[#F5F5F5] text-[#111111] opacity-100 px-4 py-12 flex flex-col items-center gap-6 md:w-[1440px] md:min-h-[1619px] md:p-[120px] md:gap-[48px]"
    >
      {/* ---------- Centered Header ---------- */}
      <div className="w-full md:w-[1006px] md:min-h-[95px] flex flex-col items-start text-left gap-[14px] md:items-center md:text-center md:gap-[20px] opacity-100">
        <p
          className={`${INTER} m-0 flex items-center justify-start gap-3 font-medium text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] md:justify-center md:font-semibold md:text-[#EC008C]`}
        >
          <span aria-hidden="true" className="block w-7 h-[2px] bg-[#E6007E] md:bg-[#EC008C]" />
          HOW IT STARTED
        </p>

        <h2
          id="how-it-started-heading"
          className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] tracking-[0] text-left uppercase text-[#111111] md:text-center md:text-[64px] md:leading-[0.95]`}
        >
          A BRAND BUILT AROUND A BIGGER PURPOSE.
        </h2>
      </div>

      {/* ---------- 3 Story Chapters ---------- */}
      <div className="flex flex-col gap-6 md:gap-[48px] w-full md:w-[1200px]">
        {CHAPTERS.map((item) => (
          <article
            key={item.chapter}
            className="w-full flex flex-col gap-4 md:w-[1200px] md:h-[380px] md:flex-row md:items-center md:gap-[80px] opacity-100"
          >
            {/* Image Card */}
            <div
              className={`relative w-full h-[240px] md:w-[560px] md:h-[380px] rounded-[12px] md:rounded-[24px] md:border md:border-black md:p-[20px] gap-[10px] overflow-hidden shrink-0 opacity-100 ${
                item.reverseDesktop ? "md:order-2" : "md:order-1"
              }`}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 767px) 100vw, 560px"
                className={`object-cover ${item.mobileImage ? "max-md:hidden" : ""}`}
              />
              {item.mobileImage && (
                <Image src={item.mobileImage} alt={item.alt} fill sizes="400px" className="object-cover md:hidden" />
              )}
            </div>

            {/* Text Container */}
            <div
              className={`w-full flex flex-col justify-center gap-[10px] md:gap-[16px] md:w-[560px] md:min-h-[250px] opacity-100 ${
                item.reverseDesktop ? "md:order-1" : "md:order-2"
              }`}
            >
              <span
                className={`${INTER} font-medium text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] md:font-semibold md:text-[#EC008C]`}
              >
                {item.chapter}
              </span>

              <h3
                className={`${ANTON} m-0 font-normal text-[24px] leading-[1.1] md:text-[30px] md:leading-[1] tracking-[0] uppercase text-[#111111]`}
              >
                {item.title}
              </h3>

              <p
                className={`${INTER} m-0 font-normal text-[14px] md:text-[18px] leading-[1.6] tracking-[0] text-[#111111]/[0.64] md:text-[#5C5C5C]`}
              >
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
