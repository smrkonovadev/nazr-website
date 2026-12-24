"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import Image from "@/components/ui/ZoomImage";
import { ANTON, INTER } from "@/components/home/shared";

interface ChapterItem {
  chapter: string;
  title: string;
  description: string;
  image: string;
  /** Phone crop of the same photo */
  mobileImage: string;
  alt: string;
  reverseDesktop?: boolean;
  descriptionClass?: string;
}

const CHAPTERS: ChapterItem[] = [
  {
    chapter: "CHAPTER 01",
    title: "WHY NAZR WAS CREATED",
    description:
      "In India, women grow up being watched. NAZR, the gaze, takes that word back. The founders started NAZR because the safety conversation in India still focused on restrictions instead of readiness. They wanted to give women the tools, knowledge and community to move through the world with confidence. The world stares. We stare back.",
    image: "/images/About/mobile/chapter-01.webp",
    mobileImage: "/images/About/mobile/chapter-1.webp",
    alt: "Friends playing cards with the pink On Me safety spray on the table",
  },
  {
    chapter: "CHAPTER 02",
    title: "THE PROBLEM WE SAW",
    description:
      "Women often have to think twice before enjoying simple things in life because of safety concerns. Whether it's going out late, partying, travelling alone or exploring new places, they are constantly told to be careful, stay home or avoid taking risks. Safety shouldn't come at the cost of freedom. Women deserve to enjoy life, make their own choices and feel confident doing so.",
    image: "/images/About/Media_ Founder-approved image.png",
    mobileImage: "/images/About/mobile/chapter-2.webp",
    alt: "Hands reaching toward a glass sealed with a purple NAZR Sip Check cover",
    reverseDesktop: true,
  },
  {
    chapter: "CHAPTER 03",
    title: "PRODUCTS AND TECHNOLOGY, TOGETHER",
    description:
      "There's a need for safety that fits naturally into their lifestyle combining easy-to-carry physical safety products with technology that helps them stay connected and access support when needed.",
    image: "/images/About/chapter-03.webp",
    mobileImage: "/images/About/mobile/chapter-3.webp",
    alt: "On Me pepper spray, Sip Check drink cover, and NAZR App running together",
    descriptionClass: "md:max-w-[515px]",
  },
];

export function AboutHowItStartedSection() {
  const [opened, setOpened] = useState<number[]>([]);

  // Phones only: each chapter's copy is cut to three lines until "Read more" is tapped. Desktop shows it in full.
  const readMore = (index: number) => {
    flushSync(() => setOpened((current) => [...current, index]));
    // The button is gone now, so hand keyboard focus to the copy it opened
    document.getElementById(`chapter-copy-${index}`)?.focus({ preventScroll: true });
  };

  return (
    <section
      aria-labelledby="how-it-started-heading"
      className="w-full bg-[#F5F5F5] text-[#111111] opacity-100 py-12 px-[16px] flex flex-col items-center gap-6 md:w-[1440px] md:px-[120px] md:py-[120px] md:gap-[48px]"
    >
      {/* ---------- Header ---------- */}
      <div className="w-full max-w-[361px] md:max-w-none md:w-[1006px] flex flex-col items-center text-center gap-[14px] md:gap-[20px] opacity-100">
        <p
          className={`translate-y-[-2px] md:translate-y-[4px] ${INTER} m-0 flex items-center justify-center gap-[12px] text-[14px] font-medium leading-[14px] tracking-[0.14em] md:font-semibold md:leading-[15px] uppercase text-[#E6007E] md:text-[#EC008C]`}
        >
          <span aria-hidden="true" className="block w-7 h-[2px] shrink-0 bg-[#E6007E] md:bg-[#EC008C]" />
          HOW IT STARTED
        </p>

        <h2
          id="how-it-started-heading"
          className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] tracking-[0] text-center uppercase text-[#111111] md:text-[64px] md:leading-[0.95]`}
        >
          A BRAND BUILT AROUND A BIGGER PURPOSE.
        </h2>
      </div>

      {/* ---------- 3 Story Chapters ---------- */}
      <div className="flex flex-col gap-6 md:gap-[48px] w-full max-w-[361px] md:max-w-none md:w-[1200px]">
        {CHAPTERS.map((item, index) => {
          const open = opened.includes(index);
          return (
          <article
            key={item.chapter}
            className="w-full flex flex-col gap-[16px] md:w-[1200px] md:h-[380px] md:flex-row md:items-center md:gap-[80px] opacity-100"
          >
            {/* Image Card */}
            <div
              className={`group relative w-full h-[240px] md:w-[560px] md:h-[380px] rounded-[12px] md:rounded-[24px] border-0 md:border md:border-black p-0 md:p-[20px] gap-[10px] overflow-hidden shrink-0 opacity-100 ${
                item.reverseDesktop ? "md:order-2" : "md:order-1"
              }`}
            >
              <Image src={item.mobileImage} alt={item.alt} fill sizes="361px" className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06] md:hidden" />
              <Image src={item.image} alt={item.alt} fill sizes="560px" className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06] max-md:hidden" />
            </div>

            {/* Text Container */}
            <div
              className={`w-full flex flex-col justify-center gap-[10px] md:gap-[16px] md:w-[560px] md:min-h-[250px] opacity-100 ${
                item.reverseDesktop ? "md:order-1" : "md:order-2"
              }`}
            >
              <span
                className={`${INTER} text-[14px] font-medium leading-[14px] tracking-[0.14em] md:font-semibold md:leading-[15px] uppercase text-[#E6007E] md:text-[#EC008C]`}
              >
                {item.chapter}
              </span>

              <h3
                className={`${ANTON} m-0 font-normal text-[24px] leading-[1.1] md:text-[30px] md:leading-[1] tracking-[0] uppercase text-[#111111]`}
              >
                {item.title}
              </h3>

              <p
                id={`chapter-copy-${index}`}
                tabIndex={-1}
                className={`${INTER} m-0 font-normal text-[16px] leading-[22px] tracking-[0] max-md:tracking-[-0.01em] text-[#111111A3] md:text-[#5C5C5C] outline-none ${open ? "" : "max-md:line-clamp-3"} ${item.descriptionClass ?? ""}`}
              >
                {item.description}
              </p>

              {!open && (
                <button
                  type="button"
                  aria-label={`Read more: ${item.title.toLowerCase()}`}
                  aria-expanded={false}
                  aria-controls={`chapter-copy-${index}`}
                  onClick={() => readMore(index)}
                  className={`${INTER} block w-fit md:hidden p-0 text-[14px] leading-[17px] text-[#E6007E] underline underline-offset-[3px] cursor-pointer hover:text-[#EC008C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]`}
                >
                  Read more
                </button>
              )}
            </div>
          </article>
          );
        })}
      </div>
    </section>
  );
}
