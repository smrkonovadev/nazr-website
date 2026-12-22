import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Package, RotateCcw, TriangleAlert, Truck } from "lucide-react";
import { ANTON, INTER, Eyebrow, Icon } from "./ui";
import { RETURNS_POLICY_HREF, SECTION, SHIPPING_POLICY_HREF } from "./helpData";

// Figma "05 Everything About Your Order (draft content)" (desktop node 426:17789, 1440 x 1020 on #111).
// The [brackets] are Figma's draft placeholders, kept until the founders approve each policy.

const COLUMNS: { title: string; icon: LucideIcon; rows: [string, string][] }[] = [
  {
    title: "Shipping",
    icon: Truck,
    rows: [
      ["Delivery areas", "We deliver across India to [most pin codes]. Enter your pin code at checkout to confirm."],
      ["Shipping charges", "[Free above Rs X / Flat Rs X]."],
      ["Processing time", "Orders are packed and dispatched within [1 to 2 working days]. No dispatch on Sundays."],
      ["Delivery time", "Metro cities [X to Y days], other areas [X to Y days]."],
      ["Tracking", "You get a tracking link by [SMS / email / WhatsApp] once your order ships."],
    ],
  },
  {
    title: "Returns & Replacements",
    icon: RotateCcw,
    rows: [
      ["Eligibility", "[To be decided by the founders.]"],
      ["Window", "Raise a request within [48 hours / 7 days] of delivery."],
      ["Condition", "Unused, original packaging, seal intact."],
      [
        "Replacement",
        "Damaged, defective or wrong item: replaced at no cost after we check your photos or video. Ships within [X working days] of approval.",
      ],
    ],
  },
  {
    title: "Refunds & Damaged Items",
    icon: Package,
    rows: [
      ["Refunds", "Approved refunds go back to the original payment method within [5 to 7 working days]."],
      ["COD orders", "[Bank transfer / UPI, to be decided]."],
      ["Damaged on arrival", "If the outer box looks damaged, take a photo before opening. Record a video while unboxing."],
      ["Raise it fast", "Raise a request within [48 hours] with photos."],
    ],
  },
];

// Mobile (node 426:18399) is a white section with two numbered cards and its own placeholders.
const MOBILE_CARDS: { title: string; icon: LucideIcon; rows: [string, string][] }[] = [
  {
    title: "SHIPPING INFORMATION",
    icon: Truck,
    rows: [
      ["Delivery locations", "[Approved list of locations]"],
      ["Shipping charges", "[Approved charges]"],
      ["Estimated delivery", "[Approved timelines]"],
      ["Order processing", "[Approved processing time]"],
    ],
  },
  {
    title: "RETURNS & EXCHANGES",
    icon: RotateCcw,
    rows: [
      ["Return eligibility", "[Approved conditions]"],
      ["Exchange conditions", "[Approved conditions]"],
      ["Refund process", "[Approved process]"],
      ["Raise a request", "[Approved steps or link]"],
    ],
  },
];

export function HelpOrderInfo() {
  return (
    <section
      id={SECTION.info}
      aria-labelledby="order-info-heading"
      className={`${INTER} w-full scroll-mt-4 bg-white text-[#111111] px-4 py-14 md:bg-[#111111] md:text-white md:px-[120px]`}
    >
      <div className="flex flex-col md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col items-center gap-3 text-center md:items-start md:gap-4 md:text-left">
          <Eyebrow className="translate-y-[-4px] md:translate-y-[0px] ">Delivery Information</Eyebrow>
          <h2 id="order-info-heading" className={`md:-mb-[5.9px] ${ANTON} m-0 text-[40px] leading-none md:text-[64px] md:leading-[0.95] md:whitespace-nowrap`}>
            EVERYTHING ABOUT YOUR ORDER.
          </h2>
        </div>
        <p className="m-0 hidden w-[300px] text-[12px] leading-[1.5] text-[#E6007E] md:block">
          Draft content. Fill the [brackets] only after the founders approve each policy.
        </p>
      </div>

      {/* Mobile */}
      <div className="md:hidden">
        <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-3 text-[15px] leading-[1.2] font-semibold text-[#E6007E]">
          <Link href={SHIPPING_POLICY_HREF} className="flex items-center gap-2">
            Shipping Policy
            <Icon icon={ArrowRight} size={16} />
          </Link>
          <Link href={RETURNS_POLICY_HREF} className="flex items-center gap-2">
            Returns Policy
            <Icon icon={ArrowRight} size={16} />
          </Link>
        </div>

        <div className="mt-6 flex flex-col gap-4">
          {MOBILE_CARDS.map((card) => (
            <div key={card.title} className="flex flex-col rounded-[16px] bg-white p-5">
              <h3 className={`${ANTON} m-0 flex items-center gap-[14px] pb-5 text-[24px] leading-none`}>
                <span className="flex shrink-0 rounded-[12px] bg-[#111111] p-[10px] text-white">
                  <Icon icon={card.icon} size={20} />
                </span>
                {card.title}
              </h3>
              <ol className="m-0 list-none p-0">
                {card.rows.map(([term, text], i) => (
                  <li key={term} className="flex items-start gap-5 border-t border-[#E2E2E2] py-[18px]">
                    <span className="w-5 shrink-0 text-[15px] leading-[1.2] font-semibold tabular-nums text-[#E6007E]">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex min-w-0 flex-col gap-1">
                      <span className="text-[16px] leading-[1.4] font-semibold">{term}</span>
                      <span className="text-[14px] leading-[1.55] text-[#5C5C5C]">{text}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="m-0 rounded-[12px] border-l-[3px] border-[#E6007E] bg-[#F5F5F5] px-4 py-[14px] text-[14px] leading-[1.55]">
                Important: [Key condition to highlight]
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop */}
      <div className="mt-8 hidden grid-cols-3 gap-5 md:grid">
        {COLUMNS.map((col) => (
          <div key={col.title} className="flex flex-col gap-[14px] rounded-[20px] bg-[#252525] p-7">
            <h3 className="m-0 flex items-center gap-3 whitespace-nowrap text-[22px] leading-[1.3] font-bold">
              <span className="icon-grad flex shrink-0 rounded-[12px] bg-[#E6007E] p-[10px]">
                <Icon icon={col.icon} size={20} />
              </span>
              {col.title}
            </h3>
            <dl className="m-0 flex flex-col gap-[14px]">
              {col.rows.map(([term, text]) => (
                <div key={term} className="flex flex-col gap-1 border-t border-[#2E2E2E] pt-[14px] text-[14px]">
                  <dt className="leading-[1.4] font-medium">{term}</dt>
                  <dd className="m-0 leading-[1.55] text-[#BDBDBD]">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      <div className="mt-8 hidden items-center gap-3 rounded-[14px] bg-[#E6007E] px-5 py-4 text-[15px] leading-[1.2] font-semibold md:flex">
        <p className="m-0 flex flex-1 items-center gap-3">
          <Icon icon={TriangleAlert} size={18} />
          Bought on Amazon or Blinkit? Please raise returns there.
        </p>
        <div className="flex gap-6">
          <Link href={SHIPPING_POLICY_HREF} className="whitespace-nowrap underline-offset-4 hover:underline">
            Shipping Policy <span aria-hidden="true">→</span>
          </Link>
          <Link href={RETURNS_POLICY_HREF} className="whitespace-nowrap underline-offset-4 hover:underline">
            Returns Policy <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
