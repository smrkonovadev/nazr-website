import Image from "next/image";
import { ANTON, INTER } from "@/components/home/shared";

interface JourneyMilestone {
  date: string;
  badge?: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  imageBgClass?: string;
  /** Figma's mobile photo and its crop, where they differ from desktop. */
  mobile?: { src: string; className: string };
  active?: boolean;
}

const MILESTONES: JourneyMilestone[] = [
  {
    date: "09/2025",
    title: "The idea",
    description:
      "Everywhere else we'd lived had clear safety systems. Back in India, safety felt scattered and hard to trust. We started with one question: why don't people use safety products? And we set out to build ones they would.",
    image: "/images/About/Vector.png",
    mobile: { src: "/images/About/mobile/journey-idea.webp", className: "object-cover" },
    alt: "Early NAZR owl logo and product concept sketches in a notebook",
  },
  {
    date: "03/2026",
    title: "First prototypes",
    description:
      "Our first prototypes were ready. Over the next few months, we built our supply chain, refined On Me, developed Sip Check and built the NAZR App.",
    image: "/images/About/Vector (1).png",
    alt: "Early 3D-printed On Me spray prototypes and Sip Check disc samples",
  },
  {
    date: "08/2026",
    title: "Products launch",
    description:
      "On Me and Sip Check went live, made in India, with Sip Check as India's first anti-spiking drink seal.",
    image: "/images/About/Vector (2).png",
    mobile: { src: "/images/About/mobile/practical-products.webp", className: "object-cover object-[50%_36%]" },
    alt: "Official launch packaging for On Me pepper spray and Sip Check drink covers",
    imageBgClass: "bg-white",
  },
  {
    date: "08/2026",
    title: "App launch",
    description:
      "The NAZR App went live on Google Play and the App Store, putting SOS, Shield Mode and Trusted Circle on every phone.",
    image: "/images/About/Vector (3).png",
    alt: "Hand tapping SOS on the launched NAZR mobile application",
  },
  {
    date: "09/2026",
    badge: "ONWARDS",
    title: "Piloting now",
    description:
      "We launched the full NAZR ecosystem with our first community events in Delhi, ran our first college workshop, became a DPIIT recognised startup and partnered with a state MMA championship. Now, we're opening pilots with colleges and organisations across India.",
    image: "/images/About/Vector (4).png",
    alt: "NAZR branded octagon and community safety event setup in Delhi",
    active: true,
  },
];

export function AboutJourneySection() {
  return (
    <section
      aria-labelledby="nazr-journey-heading"
      className="w-full bg-[#111111] text-white opacity-100 px-4 py-12 flex flex-col gap-6 md:w-[1440px] md:min-h-[1032px] md:p-[120px] md:gap-[48px]"
    >
      {/* ---------- Label & Header Container ---------- */}
      <div className="w-full md:w-[1200px] md:min-h-[174px] flex flex-col items-start gap-[14px] md:gap-[20px] opacity-100">
        <p
          className={`${INTER} m-0 flex items-center gap-3 font-medium text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E] md:font-semibold md:text-[#EC008C]`}
        >
          <span aria-hidden="true" className="block w-7 h-[2px] bg-[#E6007E] md:bg-[#EC008C]" />
          THE NAZR JOURNEY
        </p>

        <h2
          id="nazr-journey-heading"
          className={`${ANTON} m-0 font-normal text-[40px] leading-[1.05] tracking-[0] uppercase text-white md:text-[64px] md:leading-[0.95]`}
        >
          EVERY STEP MOVES US
          <br />
          FORWARD.
        </h2>
      </div>

      {/* ---------- Horizontal Timeline Connector ---------- */}
      <div
        aria-hidden="true"
        className="hidden md:flex items-center justify-between relative w-[1200px] h-[14px] opacity-100"
      >
        <span className="absolute left-[7px] right-[7px] top-1/2 -translate-y-1/2 h-px bg-[#2C2C2C]" />
        {MILESTONES.map((item, idx) => (
          <span
            key={`${item.date}-${idx}`}
            className={`relative z-10 w-[14px] h-[14px] rounded-full ${
              item.active ? "bg-[#EC008C]" : "bg-[#2C2C2C]"
            }`}
          />
        ))}
      </div>

      {/* ---------- 5 Milestone Cards ---------- */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-[14px] w-full md:w-[1200px] md:min-h-[481px] md:justify-between md:gap-[16.25px] opacity-100">
        {MILESTONES.map((item) => (
          <article
            key={item.title}
            className="w-full md:w-[227px] md:min-h-[481px] rounded-[14px] md:rounded-[16px] bg-white/[0.06] md:bg-[#252525] overflow-hidden flex flex-col opacity-100"
          >
            {/* Card Image */}
            <div
              className={`relative w-full h-[200px] md:h-[156px] shrink-0 overflow-hidden ${
                item.imageBgClass ?? "bg-[#1A1A1A]"
              }`}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 767px) 100vw, 227px"
                className={`object-cover ${item.mobile ? "max-md:hidden" : ""}`}
              />
              {item.mobile && (
                <Image src={item.mobile.src} alt={item.alt} fill sizes="400px" className={`${item.mobile.className} md:hidden`} />
              )}
            </div>

            {/* Card Copy */}
            <div className="px-4 pt-4 pb-5 md:p-5 flex-1 flex flex-col gap-2.5">
              <div className="flex items-center gap-[10px] md:items-baseline md:justify-between md:gap-2">
                <span
                  className={`${ANTON} rounded-[4px] bg-[#E6007E] px-[10px] py-1 text-[24px] leading-[1.1] text-white md:rounded-none md:bg-transparent md:p-0 md:text-[30px] md:leading-[1] md:text-[#EC008C] tracking-[0]`}
                >
                  {item.date}
                </span>
                {item.badge && (
                  <span
                    className={`${INTER} font-medium text-[12px] leading-[1.2] tracking-[0.14em] uppercase text-white md:font-[family-name:var(--font-anton)] md:font-normal md:leading-[1] md:tracking-[0.06em] md:text-[#EC008C]`}
                  >
                    {item.badge}
                  </span>
                )}
              </div>

              <h3
                className={`${INTER} m-0 font-semibold text-[18px] leading-[1.3] md:font-bold md:leading-[1.15] tracking-[0] text-white`}
              >
                {item.title}
              </h3>

              <p
                className={`${INTER} m-0 font-normal text-[14px] leading-[1.6] md:leading-[1.35] tracking-[0] text-white/[0.72] md:text-[#BDBDBD]`}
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
