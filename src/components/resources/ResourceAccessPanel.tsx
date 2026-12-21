"use client";

import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import { Check, X } from "lucide-react";
import { ORG_RESOURCES } from "./resourcesData";
import { ResourceAccessForm } from "./ResourceAccessForm";
import { ANTON, Arrow, BUTTON_PRIMARY_FIT, Eyebrow, INTER } from "./ui";

// "06 Resources for Organisations" (Figma desktop 1022:48857, mobile 1022:48884) as a pop-up: the intro column
// and the "Get your safety resources" form. It opens from "Read more" on /resources and on a locked article page.
// It renders outside the page's DesktopScaler (real screen px), so the two columns sit side by side from xl
// (1280px) and stack below that.

const CLOSE =
  "absolute top-2 right-2 z-10 flex size-10 items-center justify-center rounded-full bg-white text-[#111111] shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6007E] md:top-5 md:right-5";

export function ResourceAccessPanel({
  slug,
  topic,
  title,
  onClose,
  closeHref,
  onSuccess,
}: {
  slug: string;
  topic: string;
  title: string;
  /** Close as a button (pop-up over the listing)... */
  onClose?: () => void;
  /** ...or as a link away (locked article page). */
  closeHref?: string;
  onSuccess: () => void;
}) {
  const id = useId();
  const headingId = `${id}-heading`;
  const nameId = `${id}-name`;
  const panelRef = useRef<HTMLDivElement>(null);

  // Move focus into the dialog so keyboard and screen reader users start inside it.
  useEffect(() => {
    panelRef.current?.focus({ preventScroll: true });
  }, []);

  const focusForm = () => {
    const input = document.getElementById(nameId);
    input?.scrollIntoView({ behavior: "smooth", block: "center" });
    input?.focus({ preventScroll: true });
  };

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={headingId}
      tabIndex={-1}
      className="relative w-full max-w-[1296px] bg-[#F5F5F5] px-4 py-14 outline-none md:rounded-[24px] md:px-12 md:pt-16 md:pb-12"
    >
      {onClose ? (
        <button type="button" aria-label="Close" onClick={onClose} className={CLOSE}>
          <X size={20} />
        </button>
      ) : (
        <Link href={closeHref ?? "/resources"} aria-label="Back to Resources" className={CLOSE}>
          <X size={20} />
        </Link>
      )}

      <div className="flex flex-col gap-8 md:gap-6 xl:flex-row xl:items-start xl:gap-[72px]">
        <div className="flex flex-col items-center gap-4 text-center md:items-start md:gap-[22px] md:text-left xl:w-[460px] xl:shrink-0">
          <div className="flex flex-col items-center gap-4 md:items-start md:gap-[22px]">
            <Eyebrow className="!gap-3 !text-[12px] !leading-[15px] !font-medium !tracking-[0.24em] max-[379px]:!tracking-[0.14em] md:!leading-[1.2] md:!font-semibold md:!tracking-[0.14em]">Resources for Organisations</Eyebrow>
            <h2 id={headingId} className={`${ANTON} m-0 text-[40px] leading-none uppercase text-[#111111] md:text-[64px] md:leading-[0.95]`}>
              Educational resources for your campus <span className="text-[#E6007E] md:text-[#EC008C]">or team.</span>
            </h2>
          </div>
          <p className={`${INTER} m-0 text-[14px] leading-[1.5] text-[#111111]/[0.64] md:text-[16px] md:leading-[1.6] md:text-[#5C5C5C]`}>
            Approved materials for colleges, companies and institutions.
          </p>
          <ul className="m-0 flex list-none flex-col gap-3 p-0 md:gap-[22px]">
            {ORG_RESOURCES.map((r) => (
              <li key={r} className={`${INTER} flex items-center gap-3 text-[14px] leading-[1.3] text-[#111111] md:text-[16px] md:leading-[1.6]`}>
                <Check aria-hidden="true" size={18} strokeWidth={2} className="shrink-0 text-[#E6007E]" />
                {r}
              </li>
            ))}
          </ul>
          <button type="button" onClick={focusForm} className={`${BUTTON_PRIMARY_FIT} group md:rounded-full`}>
            Request Access
            <Arrow className="max-md:-mx-1 max-md:size-[22px] transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        <div className="w-full min-w-0 xl:flex-1">
          <ResourceAccessForm
            slug={slug}
            topic={topic}
            title={title}
            headingAs="h3"
            nameInputId={nameId}
            onSuccess={onSuccess}
          />
        </div>
      </div>
    </div>
  );
}
