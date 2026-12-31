import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Package, RotateCcw, TriangleAlert, Truck } from "lucide-react";
import { ANTON, INTER, Icon } from "./ui";
import { RETURNS_POLICY_HREF, SECTION, SHIPPING_POLICY_HREF } from "./helpData";

// Figma "05 Everything About Your Order (draft content)" (desktop node 426:17789, 1440 x 1020 on #111).
// The copy is the client's approved policy text; desktop and mobile show the same rows.
// TODO: "Shipping charges" waits for the free-shipping limit and the flat rate from the client.

const COLUMNS: { title: string; icon: LucideIcon; rows: [string, string][] }[] = [
  {
    title: "Shipping",
    icon: Truck,
    rows: [
      ["Delivery areas", "We deliver to most pin codes across India. Enter yours at checkout to confirm."],
      ["Shipping charges", "Any shipping charge is shown at checkout before you pay."],
      ["Processing time", "Orders are packed and dispatched within 1 to 2 working days. No dispatch on Sundays."],
      ["Delivery time", "Metro cities 5 to 7 days, other areas 7 to 9 days after dispatch."],
      ["Tracking", "You get a tracking link by SMS and email once your order ships."],
    ],
  },
  {
    title: "Returns & Replacements",
    icon: RotateCcw,
    rows: [
      ["Eligibility", "Unopened products bought on the NAZR website. Used or opened items can't be returned unless they're damaged, defective or wrong."],
      ["Window", "Raise a return request within 7 days of delivery."],
      ["Condition", "Unused, original packaging, seal intact. This doesn't apply to damaged, defective or wrong items."],
      [
        "Replacement",
        "Damaged, defective or wrong item: replaced at no cost after we check your photos or video. Ships within 2 working days of approval.",
      ],
    ],
  },
  {
    title: "Refunds & Damaged Items",
    icon: Package,
    rows: [
      ["Refunds", "Approved refunds go back to the original payment method within 5 to 7 working days."],
      ["Damaged on arrival", "If the outer box looks damaged, take a photo before opening. Record a video while unboxing."],
      ["Raise it fast", "Report damage within 48 hours of delivery, with photos or your unboxing video."],
    ],
  },
];

/** The mobile numbers run on from one card to the next: how many rows come before card `index`. */
const rowsBefore = (index: number) => COLUMNS.slice(0, index).reduce((sum, card) => sum + card.rows.length, 0);

export function HelpOrderInfo() {
  return (
    <section
      id={SECTION.info}
      aria-labelledby="order-info-heading"
      className={`${INTER} w-full scroll-mt-4 bg-white text-[#111111] px-4 py-14 md:bg-[#111111] md:text-white md:px-[120px]`}
    >
      <div className="flex flex-col md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <p className="sec-eyebrow sec-dash-mobile">Delivery Information</p>
          <h2 id="order-info-heading" className="sec-title md:whitespace-nowrap">
            EVERYTHING ABOUT YOUR ORDER.
          </h2>
        </div>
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
          {COLUMNS.map((card, cardIndex) => (
            <div key={card.title} className="flex flex-col rounded-[16px] bg-white p-5">
              <h3 className={`${ANTON} m-0 flex items-center gap-[14px] pb-5 text-[24px] leading-none`}>
                <span className="flex shrink-0 rounded-[12px] bg-[#111111] p-[10px] text-white">
                  <Icon icon={card.icon} size={20} />
                </span>
                {card.title.toUpperCase()}
              </h3>
              <ol start={rowsBefore(cardIndex) + 1} className="m-0 list-none p-0">
                {card.rows.map(([term, text], i) => (
                  <li key={term} className="flex items-start gap-5 border-t border-[#E2E2E2] py-[18px]">
                    <span className="w-5 shrink-0 text-[15px] leading-[1.2] font-semibold tabular-nums text-[#E6007E]">{String(rowsBefore(cardIndex) + i + 1).padStart(2, "0")}</span>
                    <span className="flex min-w-0 flex-col gap-1">
                      <span className="text-[16px] leading-[1.4] font-semibold">{term}</span>
                      <span className="text-[14px] leading-[1.55] text-[#5C5C5C]">{text}</span>
                    </span>
                  </li>
                ))}
              </ol>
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
