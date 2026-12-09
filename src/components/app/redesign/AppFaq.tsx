"use client";

import { useState } from "react";
import { ANTON, INTER } from "@/components/home/shared";
import { WHATSAPP_URL } from "./links";

// Figma WebReDesign "Section - 05 FAQ" (node 32:685). The Figma section starts 23px above the bottom
// of the "Follow her day" tabs, so the desktop top padding here is 97px instead of 120px.
// Only the first answer is written in Figma; the rest come from the existing app FAQ and privacy copy.

const FAQS = [
  {
    q: "Is the NAZR app free?",
    a: "Yes. The NAZR app is free to download and use on iOS and Android.",
  },
  {
    q: "How do I set up my guardians?",
    a: "Add up to five people you trust to your Trusted Circle in the app: family, friends, roommates or a partner. They get your alerts on WhatsApp, with SMS as backup, and don't need the app themselves.",
  },
  {
    q: "Is my location shared all the time?",
    a: "No. Your location is only shared while a Shield Mode or SOS session is active. Nazr doesn't track your location in the background at other times.",
  },
  {
    q: "Which phones does the NAZR app work on?",
    a: "The NAZR app is available for iPhone on the App Store and for Android phones on Google Play.",
  },
  {
    q: "What happens after I trigger SOS?",
    a: "You get 5 seconds to cancel. Then your Trusted Circle gets an alert with your live location and a timestamp, your location keeps updating and audio records in the background.",
  },
  {
    q: "Can I delete my data?",
    a: "Yes. You can remove your contacts, your recordings or your whole account.",
  },
];

export function AppFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="app-faq-heading"
      className="w-full bg-[#F5F5F5] text-[#111111] px-4 pt-12 pb-16 md:px-[120px] md:pt-[97px] md:pb-0 md:h-[756px]"
    >
      <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-20">
        <div className="flex flex-col items-start gap-5 md:gap-6 md:w-[400px] md:shrink-0">
          <p className={`${INTER} m-0 flex items-center gap-3 text-[14px] leading-[20px] font-semibold tracking-[1.68px] text-[#252525]`}>
            <span aria-hidden="true" className="block w-8 h-1 bg-[#EC008C]" />
            NEED TO KNOW?
          </p>
          <h2
            id="app-faq-heading"
            className={`${ANTON} m-0 uppercase text-[44px] leading-[50px] tracking-[-0.72px] md:text-[64px] md:leading-[72px] md:whitespace-nowrap`}
          >
            Got questions?
            <br />
            We&apos;ve got
            <br />
            answers.
          </h2>
          <p className={`${INTER} m-0 text-[16px] leading-[25px] text-[#252525] md:text-[18px] md:leading-[28px]`}>
            Still stuck? Message the NAZR team on <br className="hidden md:block" />
            WhatsApp.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${INTER} rounded-full border-2 border-[#111111] px-7 py-4 text-[18px] leading-[24px] font-bold transition-colors hover:bg-[#111111] hover:text-white md:text-[20px]`}
          >
            Chat on WhatsApp
          </a>
        </div>

        <ul className={`${INTER} list-none m-0 p-0 border-t border-[#BDBDBD] md:flex-1`}>
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            const id = `app-faq-${i}`;
            return (
              <li key={item.q} className="border-b border-[#BDBDBD] py-6 md:py-7">
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={id}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="flex items-start gap-3 md:gap-4">
                      <span className="shrink-0 text-[17px] leading-[26px] font-medium text-[#252525] md:text-[20px] md:leading-[28px]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[17px] leading-[26px] font-semibold md:text-[20px] md:leading-[28px]">{item.q}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex shrink-0 items-center justify-center w-9 h-9 rounded-full border-2 text-[22px] leading-[22px] font-medium transition-colors ${
                        isOpen
                          ? "bg-[#E6007E] border-[#EC008C] text-white"
                          : "border-[#111111] text-[#111111] group-hover:bg-[#111111] group-hover:text-white"
                      }`}
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                <div id={id} hidden={!isOpen} className="pt-3 pl-[36px] pr-0 md:pl-10 md:pr-[60px]">
                  <p className="m-0 text-[16px] leading-[26px] text-[#252525]">{item.a}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
