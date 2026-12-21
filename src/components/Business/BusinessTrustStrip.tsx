import Image from "next/image";
import { INTER } from "@/components/home/shared";

interface TrustItem {
  icon: string;
  label: string;
  /** Desktop label width from Figma 986:45824 (a few px wider where the browser wraps earlier); omitted labels stay on one line. */
  labelWidth?: string;
}

const TRUST_ITEMS: TrustItem[] = [
  {
    icon: "/images/Business/Icon.svg",
    label: "DPIIT Recognised Startup",
    labelWidth: "md:w-[118px]",
  },
  {
    icon: "/images/Business/Icon (1).svg",
    label: "Made in India",
  },
  {
    icon: "/images/Business/Icon (2).svg",
    label: "Live on the App Store and Google Play",
    labelWidth: "md:w-[150px]",
  },
  {
    icon: "/images/Business/Icon (3).svg",
    label: "Data hosted in India",
  },
  {
    icon: "/images/Business/Icon (4).svg",
    label: "India's first anti-spiking drink seal",
    labelWidth: "md:w-[120px]",
  },
  {
    icon: "/images/Business/Icon (5).svg",
    label: "Built with psychologists, legal experts and self-defence coaches",
    labelWidth: "md:w-[136px]",
  },
];

// Figma WebReDesign "02 Trust Strip" (node 986:45823), desktop only.
export function BusinessTrustStrip() {
  return (
    <div
      aria-label="NAZR credentials and trust highlights"
      className="w-full bg-[#252525] text-white opacity-100 px-4 py-8 md:w-[1440px] md:h-[168px] md:px-[120px] md:py-[40px] md:flex md:items-center"
    >
      <ul
        role="list"
        className={`${INTER} list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 gap-6 md:flex md:w-full md:items-center md:justify-between`}
      >
        {TRUST_ITEMS.map((item) => (
          <li
            key={item.label}
            className="flex items-center gap-3 md:shrink-0"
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
              className={`font-normal text-[14px] leading-[1.55] tracking-[0] text-white ${
                item.labelWidth ?? "md:whitespace-nowrap"
              }`}
            >
              {item.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
