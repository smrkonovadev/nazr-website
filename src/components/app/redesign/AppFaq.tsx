"use client";

import { useState } from "react";
import { ANTON, INTER } from "@/components/home/shared";
import { WHATSAPP_URL } from "./links";

// Figma WebReDesign "Section - 05 FAQ" (node 32:685). The Figma section starts 23px above the bottom
// of the "Follow her day" tabs, which overlap its 120px top padding.
// Only the first answer is written in Figma; the rest come from the existing app FAQ and privacy copy.
// Mobile follows "Section / FAQ" on "AppPage - Mobile" (426:14180): a rounded card with the list under
// the heading, then the WhatsApp line and a full-width button.

/** `qShort` and `aShort` are the mobile wording where the mobile Figma differs. */
const FAQS: { q: string; a: string; qShort?: string; aShort?: string }[] = [
  {
    q: "Is the NAZR app free?",
    a: "Yes. The NAZR app is free to download and use on iOS and Android.",
    aShort: "Yes. Free to download and use on iOS and Android.",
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
    qShort: "Which phones does the app work on?",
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
      className="mx-4 mb-4 rounded-[20px] bg-[#F5F5F5] text-[#111111] px-5 py-6 md:mx-0 md:mb-0 md:w-full md:rounded-none md:px-[120px] md:pt-[120px] md:pb-0 md:h-[779px]"
    >
      {/* Mobile: the left column's items join the outer column (contents) so the list can sit between them. */}
      <div className="flex flex-col items-center gap-4 md:flex-row md:items-start md:gap-20">
        <div className="max-md:contents flex flex-col items-start md:gap-6 md:w-[400px] md:shrink-0">
          <p
            className={`translate-y-[0px] md:translate-y-[0px] ${INTER} order-1 m-0 flex items-center gap-[10px] text-[14px] font-medium leading-[1.45] tracking-[1.44px] uppercase md:font-semibold md:leading-[20px] md:tracking-[1.68px] text-[#111111] md:gap-3 md:text-[#252525]`}
          >
            <span aria-hidden="true" className="block w-6 h-[3px] bg-[#E6007E] md:w-8 md:h-1 md:bg-[#EC008C]" />
            NEED TO KNOW?
          </p>
          <h2
            id="app-faq-heading"
            className={`${ANTON} order-2 m-0 text-center md:text-left uppercase text-[40px] leading-[1.08] md:-mt-6 md:text-[64px] md:leading-[64px] md:tracking-[-0.72px] md:whitespace-nowrap`}
          >
            Got questions? <br className="hidden md:block" />
            We&apos;ve got <br className="hidden md:block" />
            answers.
          </h2>
          <p className={`${INTER} order-4 m-0 md:-mt-4 text-center md:text-left text-[16px] leading-[22px] text-[#111111]/80 md:text-[#252525]`}>
            Still stuck? Message the NAZR team on <br className="hidden md:block" />
            WhatsApp.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with NAZR on WhatsApp"
            className={`${INTER} order-5 max-md:w-full rounded-[4px] border-2 border-[#111111] px-7 py-[14px] text-center text-[18px] leading-[1.45] font-semibold transition-colors hover:bg-[#111111] hover:text-white md:py-4 md:text-[20px] md:leading-[24px] md:font-bold`}
          >
            Chat on WhatsApp
          </a>
        </div>

        <ul className={`${INTER} order-3 max-md:w-full list-none m-0 p-0 border-t border-[#111111]/15 md:border-[#BDBDBD] md:flex-1`}>
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            const id = `app-faq-${i}`;
            return (
              <li key={item.q} className="border-b border-[#111111]/15 py-4 md:border-[#BDBDBD] md:py-7">
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={id}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-[10px] text-left md:gap-4"
                  >
                    <span className="flex min-w-0 items-center gap-[10px] md:items-start md:gap-4">
                      <span className="shrink-0 text-[14px] leading-[1.45] font-medium text-[#111111]/60 md:text-[18px] md:leading-[26px] md:text-[#252525]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[14px] leading-[1.45] font-semibold max-md:tracking-[-0.1px] md:text-[18px] md:leading-[26px]">
                        {item.qShort ? (
                          <>
                            <span className="md:hidden">{item.qShort}</span>
                            <span className="hidden md:inline">{item.q}</span>
                          </>
                        ) : (
                          item.q
                        )}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex shrink-0 items-center justify-center w-7 h-7 rounded-full border-[1.5px] transition-colors md:w-9 md:h-9 md:border-2 ${
                        isOpen
                          ? "bg-[#E6007E] border-[#E6007E] text-white md:border-[#EC008C]"
                          : "border-[#111111] text-[#111111] group-hover:bg-[#111111] group-hover:text-white"
                      }`}
                    >
                      {/* Drawn, not typed: a text + or − sits off-centre in the circle. */}
                      <svg viewBox="0 0 12 12" className="block w-[10px] h-[10px] md:w-[12px] md:h-[12px]" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M0 6h12" />
                        {!isOpen && <path d="M6 0v12" />}
                      </svg>
                    </span>
                  </button>
                </h3>
                <div id={id} hidden={!isOpen} className="pt-2 md:pt-3 md:pl-10 md:pr-[60px]">
                  <p className="m-0 text-[14px] leading-[1.45] text-[#111111]/80 md:text-[16px] md:leading-[22px] md:text-[#252525]">
                    {item.aShort ? (
                      <>
                        <span className="md:hidden">{item.aShort}</span>
                        <span className="hidden md:inline">{item.a}</span>
                      </>
                    ) : (
                      item.a
                    )}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
