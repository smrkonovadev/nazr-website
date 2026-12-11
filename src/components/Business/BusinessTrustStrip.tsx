import Image from "next/image";
import { INTER } from "@/components/home/shared";

interface TrustItem {
  icon: string;
  label: string;
  nowrap?: boolean;
}

const TRUST_ITEMS: TrustItem[] = [
  {
    icon: "/images/Business/Icon.svg",
    label: "DPIIT Recognised Startup",
  },
  {
    icon: "/images/Business/Icon (1).svg",
    label: "Made in India",
    nowrap: true,
  },
  {
    icon: "/images/Business/Icon (2).svg",
    label: "Live on the App Store and Google Play",
  },
  {
    icon: "/images/Business/Icon (3).svg",
    label: "Data hosted in India",
    nowrap: true,
  },
  {
    icon: "/images/Business/Icon (4).svg",
    label: "India's first anti-spiking drink seal",
  },
  {
    icon: "/images/Business/Icon (5).svg",
    label: "Built with psychologists, legal experts and self-defence coaches",
  },
];

// Desktop only: on mobile these credentials are the 2x2 trust badges inside BusinessHero (Figma 426:15836).
export function BusinessTrustStrip() {
  return (
    <section
      aria-label="NAZR credentials and trust highlights"
      className="max-md:hidden w-full bg-[#252525] text-white opacity-100 px-4 py-8 md:w-[1440px] md:h-[168px] md:px-[60px] md:py-[40px] md:flex md:items-center"
    >
      <ul
        role="list"
        className={`${INTER} list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 gap-6 md:flex md:w-full md:items-center md:gap-[50px]`}
      >
        {TRUST_ITEMS.map((item) => (
          <li
            key={item.label}
            className={`flex items-center gap-3 ${
              item.nowrap ? "md:shrink-0" : "md:flex-1 md:min-w-[150px]"
            }`}
          >
            <span className="inline-flex items-center justify-center w-[34px] h-[34px] shrink-0 rounded-[999px] overflow-hidden opacity-100">
              <Image
                src={item.icon}
                alt=""
                width={34}
                height={34}
                className="w-full h-full object-contain pointer-events-none"
              />
            </span>
            <span
              className={`font-normal text-[14px] leading-[1.55] tracking-[0] text-[#F5F5F5] `}
            >
              {item.label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
