"use client";

import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Check, Package, TriangleAlert, Truck } from "lucide-react";
import { ANTON, INTER, Eyebrow, Icon, PRIMARY_BUTTON, ButtonArrow, useIsDesktop } from "./ui";
import { SECTION, whatsappWith } from "./helpData";

// Figma "Where's Your NAZR Order": desktop node 426:17752 (1440 x 645 on #F5F5F5), mobile node
// 426:18374 (on #111, stacked fields, two example states). There is no order lookup API yet, so
// "Track My Order" hands the details to support on WhatsApp.

const NOTES: { title: string; text: string; icon: LucideIcon; color: string }[] = [
  { title: "Order found", text: "[Status, courier and expected delivery date]", icon: Check, color: "text-[#E6007E]" },
  { title: "Order not found", text: "Check your order ID and phone or email, then try again.", icon: TriangleAlert, color: "text-[#5C5C5C]" },
  {
    title: "Out for delivery?",
    text: "Record a video while unboxing. It helps us approve any claim faster.",
    icon: Package,
    color: "text-[#E6007E]",
  },
  { title: "Not moving for [X days]?", text: "Raise a request below and pick \"Delivery delayed\".", icon: Truck, color: "text-[#E6007E]" },
];

const MOBILE_STATES: { title: string; text: string; icon: LucideIcon; color: string }[] = [
  { title: "Order found", text: "[Status, courier and expected delivery date]", icon: Check, color: "text-[#E6007E]" },
  { title: "Order not found", text: "Check your order ID and email or phone, then try again.", icon: TriangleAlert, color: "text-[#BDBDBD]" },
];

const FIELD =
  "h-12 w-full min-w-0 rounded-[4px] bg-[#F5F5F5] px-5 text-[16px] leading-[1.6] text-[#111111] outline-none placeholder:text-[14px] placeholder:text-[#111111]/48 focus:ring-2 focus:ring-[#E6007E]/40 md:h-[52px] md:flex-1 md:placeholder:text-[16px] md:placeholder:text-[#8A8A8A]";

export function HelpTrackOrder() {
  const [orderId, setOrderId] = useState("");
  const [contact, setContact] = useState("");
  const isDesktop = useIsDesktop();

  return (
    <section
      id={SECTION.track}
      aria-labelledby="track-heading"
      className={`${INTER} w-full scroll-mt-4 bg-[#111111] text-white px-4 py-14 md:bg-[#F5F5F5] md:text-[#111111] md:px-[120px]`}
    >
      <div className="flex flex-col items-center gap-4 text-center md:flex-row md:items-center md:gap-5 md:text-left">
        <span className="icon-grad flex shrink-0 rounded-[12px] bg-[#E6007E] p-3 text-white md:p-4">
          <Icon icon={Package} size={32} className="md:size-7" />
        </span>
        <div className="flex flex-col items-center gap-3 md:items-start md:gap-2">
          <Eyebrow className="translate-y-[-4px] md:translate-y-[-8px] ">Order Support</Eyebrow>
          <h2 id="track-heading" className={`${ANTON} m-0 text-[40px] leading-none md:text-[64px] md:leading-[0.95] md:whitespace-nowrap`}>
            WHERE&apos;S YOUR NAZR ORDER?
          </h2>
        </div>
      </div>

      <p className="m-0 mt-6 text-center text-[16px] leading-[22px] md:leading-[1.5] text-white/72 md:hidden">
        Enter your order details to check the latest delivery status.
      </p>

      <form
        className="mt-6 flex flex-col gap-3 md:mt-[26.1px] md:flex-row md:items-center md:rounded-[8px] md:border md:border-[#E2E2E2] md:bg-white md:p-3"
        onSubmit={(e) => {
          e.preventDefault();
          const text = `Hi NAZR, please share the status of my order.\nOrder ID: ${orderId.trim()}\nPhone or email: ${contact.trim()}`;
          window.open(whatsappWith(text), "_blank", "noopener,noreferrer");
        }}
      >
        <label className="contents">
          <span className="sr-only">Order ID</span>
          <input
            id="track-order-id"
            required
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="Order ID"
            autoComplete="off"
            className={FIELD}
          />
        </label>
        <label className="contents">
          <span className="sr-only">Phone or email used for the order</span>
          <input
            required
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder={isDesktop ? "Phone or email used for the order" : "Email or phone number"}
            autoComplete="email"
            className={FIELD}
          />
        </label>
        <button type="submit" className={`${PRIMARY_BUTTON} shrink-0`}>
          Track My Order
          <ButtonArrow />
        </button>
      </form>

      {/* Mobile: two example states */}
      <ul className="m-0 mt-6 flex list-none flex-col gap-3 p-0 md:hidden">
        {MOBILE_STATES.map((n) => (
          <li key={n.title} className="flex items-center gap-3 rounded-[16px] border border-white/12 bg-black px-[18px] py-4">
            <Icon icon={n.icon} size={18} className={n.color} />
            <span className="flex min-w-0 flex-col gap-[2px]">
              <span className="text-[15px] leading-[1.2] font-semibold">{n.title}</span>
              <span className="text-[12px] leading-[1.5] text-[#BDBDBD]">{n.text}</span>
            </span>
          </li>
        ))}
      </ul>

      {/* Desktop: four notes and the marketplace note */}
      <ul className="m-0 mt-8 hidden list-none grid-cols-4 gap-4 p-0 md:grid">
        {NOTES.map((n) => (
          <li key={n.title} className="flex flex-col gap-2 rounded-[16px] bg-white px-[18px] py-4">
            <p className="m-0 flex items-center gap-2 text-[15px] leading-[1.2] font-semibold">
              <Icon icon={n.icon} size={16} className={n.color} />
              {n.title}
            </p>
            <p className="m-0 text-[12px] leading-[1.5] text-[#5C5C5C]">{n.text}</p>
          </li>
        ))}
      </ul>

      <p className="m-0 mt-8 hidden items-center gap-3 rounded-[14px] bg-[#111111] px-5 py-4 text-[14px] leading-[1.55] text-white md:flex">
        <Icon icon={TriangleAlert} size={18} className="text-[#E6007E]" />
        Bought on Amazon or Blinkit? Please track and raise returns there. Website tracking only covers orders placed on the
        NAZR website.
      </p>
    </section>
  );
}
