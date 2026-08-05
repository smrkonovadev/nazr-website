"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { ScrollRevealText } from "./ScrollRevealText";

export function ProblemStatement() {
  const textContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: textContainerRef,
    offset: ["start 95%", "end 45%"]
  });

  return (
    <section className="w-full bg-[#161616] flex justify-center pt-4 pb-2 md:pt-0 md:pb-0 z-[60] relative">
      <div className="w-full max-w-[1440px] px-4 md:px-0 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 relative">

        {/* Left Side: Text Column */}
        <div ref={textContainerRef} className="w-full max-w-[670px] flex flex-col gap-4 md:gap-6 z-10 pl-[30px] md:pl-[30px]">

          {/* Mobile Text (Exact specs match: 30px font size, Bebas Neue, 120% line-height, -1% letter-spacing) */}
          <div className="md:hidden flex flex-col gap-6 pt-2 pb-2 mx-auto w-full max-w-[360px] px-2 text-center">
            <ScrollRevealText
              text={"FOR MANY WOMEN IN INDIA, SAFETY HAS BECOME A ROUTINE OF WORKAROUNDS. SHARED LOCATIONS. CHECK-INS. CALLS ON THE WAY HOME."}
              className="m-0 font-[family-name:var(--font-bebas)] text-[30px] text-center text-[#FFF9EB]"
              style={{
                fontFamily: 'var(--font-bebas), Bebas Neue, sans-serif',
                fontWeight: 400,
                lineHeight: '120%',
                letterSpacing: '-0.01em',
              }}
              scrollYProgress={scrollYProgress}
              progressRange={[0, 0.45]}
            />
            <ScrollRevealText
              text={"WHEN SOMETHING FEELS WRONG, HELP SHOULD BE IMMEDIATE. NOT DEPENDENT ON FINDING A PHONE, UNLOCKING IT, AND ASKING FOR IT."}
              className="m-0 font-[family-name:var(--font-bebas)] text-[30px] text-center text-[#FFF9EB]"
              style={{
                fontFamily: 'var(--font-bebas), Bebas Neue, sans-serif',
                fontWeight: 400,
                lineHeight: '120%',
                letterSpacing: '-0.01em',
              }}
              scrollYProgress={scrollYProgress}
              progressRange={[0.45, 0.9]}
            />
          </div>

          {/* Desktop Text (Left-aligned, natural wrapping) */}
          <div className="hidden md:flex flex-col gap-6">
            <ScrollRevealText
              text={"FOR MANY WOMEN IN INDIA, SAFETY HAS BECOME A ROUTINE OF WORKAROUNDS. SHARED LOCATIONS. CHECK-INS. CALLS ON THE WAY HOME."}
              className="m-0 font-[family-name:var(--font-bebas)] text-left text-[#FFF9EB] text-[36px]"
              style={{
                fontFamily: 'var(--font-bebas), Bebas Neue, sans-serif',
                fontWeight: 400,
                lineHeight: '120%',
                letterSpacing: '-0.01em',
              }}
              scrollYProgress={scrollYProgress}
              progressRange={[0.05, 0.50]}
            />
            <ScrollRevealText
              text={"WHEN SOMETHING FEELS WRONG, HELP SHOULD BE IMMEDIATE. NOT DEPENDENT ON FINDING A PHONE, UNLOCKING IT, AND ASKING FOR IT."}
              className="m-0 font-[family-name:var(--font-bebas)] text-left text-[#FFF9EB] text-[36px]"
              style={{
                fontFamily: 'var(--font-bebas), Bebas Neue, sans-serif',
                fontWeight: 400,
                lineHeight: '120%',
                letterSpacing: '-0.01em',
              }}
              scrollYProgress={scrollYProgress}
              progressRange={[0.50, 0.95]}
            />
          </div>
        </div>

        {/* Right Side: Proportional Stacked Circular Badges (Shifted left towards text) */}
        <div className="hidden md:block relative md:w-[440px] md:h-[440px] lg:w-[500px] lg:h-[500px] shrink-0 pointer-events-none z-10 mt-4 md:mt-6 md:-ml-8 lg:-ml-16">
          
          {/* Back Image (Pink) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 15 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.2 }}
            className="absolute top-4 right-[50px] lg:right-[90px] w-[240px] h-[240px] sm:w-[290px] sm:h-[290px] md:w-[330px] md:h-[330px] lg:w-[370px] lg:h-[370px]"
          >
            <Image unoptimized quality={100} src="/images/new1.webp"
              alt="NAZR Badge Pink"
              fill
              className="object-contain drop-shadow-xl"
            />
          </motion.div>

          {/* Front Image (Purple) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -35 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -10 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.1 }}
            className="absolute top-10 right-[190px] lg:right-[250px] w-[240px] h-[240px] sm:w-[290px] sm:h-[290px] md:w-[330px] md:h-[330px] lg:w-[370px] lg:h-[370px] z-20"
          >
            <Image unoptimized quality={100} src="/images/new2.webp"
              alt="NAZR Badge Purple"
              fill
              className="object-contain drop-shadow-2xl"
            />
          </motion.div>

        </div>

      </div>
    </section>
  );
}
