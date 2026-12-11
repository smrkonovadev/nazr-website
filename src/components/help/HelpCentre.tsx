"use client";

import { useState } from "react";
import { HelpHero } from "./HelpHero";
import { HelpCategories } from "./HelpCategories";
import { HelpTrackOrder } from "./HelpTrackOrder";
import { HelpRaiseRequest } from "./HelpRaiseRequest";
import { HelpOrderInfo } from "./HelpOrderInfo";
import { HelpFaqs, faqRowId } from "./HelpFaqs";
import { HelpContact } from "./HelpContact";
import { HelpPolicies } from "./HelpPolicies";
import { scrollToId } from "./ui";
import { SECTION } from "./helpData";

// Figma WebReDesign "HelpPage - Desktop" (node 426:17669) and "HelpPage - Mobile" (node 426:18265),
// below the safety strip and header.
// Holds the FAQ tab and open row, so the hero search and the category tiles can jump into the FAQs.

export function HelpCentre() {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState<number | null>(0);

  const openFaq = (t: number, index: number) => {
    setTab(t);
    setOpen(index);
    // Scroll once the row for the new tab has rendered.
    requestAnimationFrame(() => scrollToId(faqRowId(t, index), "center"));
  };

  const openTab = (t: number) => {
    setTab(t);
    setOpen(0);
    requestAnimationFrame(() => scrollToId(SECTION.faqs));
  };

  // Mobile (node 426:18265) puts the FAQs straight after the categories; the flex order does that
  // without rendering the sections twice. Sections not in the mobile design hide themselves.
  return (
    <div className="flex w-full flex-col">
      <div className="max-md:order-1">
        <HelpHero onOpenFaq={openFaq} />
        <HelpCategories onOpenTab={openTab} />
      </div>
      <div className="max-md:order-3">
        <HelpTrackOrder />
        <HelpRaiseRequest />
        <HelpOrderInfo />
      </div>
      <div className="max-md:order-2">
        <HelpFaqs
          tab={tab}
          open={open}
          onTab={(t) => {
            setTab(t);
            setOpen(0);
          }}
          onToggle={setOpen}
        />
      </div>
      <div className="max-md:order-3">
        <HelpContact />
        <HelpPolicies />
      </div>
    </div>
  );
}
