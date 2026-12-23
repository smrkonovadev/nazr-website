"use client";

import { useState, type FormEvent } from "react";
import { Check, MessageCircle, TriangleAlert } from "lucide-react";
import { whatsappWith } from "../helpData";
import { PROMISES, STAGES, STATUS_CARD_ID, TICKET_RE, loadRequests, normaliseTicket, type SavedRequest } from "./requestData";
import { Arrow, BUTTON_OUTLINE, CAPS, INPUT, INTER, Icon, LABEL } from "./requestUi";

// Right column of "Request - 01 Default" (494:7406) and "04 Tracking" (494:8057); under the form on
// mobile ("03 Status & promise", 494:8364).

/** The dark "Request received" card: a preview of what the customer gets after submitting. */
export function ReceivedPreview() {
  return (
    <div className="flex flex-col gap-3 rounded-[16px] bg-[#111111] p-6 text-white">
      <p className={`${INTER} m-0 flex items-center gap-3 text-[18px] leading-[1.3] font-semibold`}>
        <span className="icon-grad flex size-8 shrink-0 items-center justify-center rounded-full bg-[#E6007E]">
          <Icon icon={Check} size={16} />
        </span>
        Request received
      </p>
      <p className={`${INTER} m-0 text-[14px] leading-[1.5] md:leading-[22px] md:text-[16px]`}>Your ticket ID is NZR-XXXX. We&apos;ll reply within 24 hours.</p>
      <p className={`${INTER} m-0 text-[12px] leading-[1.5] text-white/72`}>
        We reply on the phone number or email you give us. Keep the ticket ID to check on your request.
      </p>
    </div>
  );
}

type Lookup = { kind: "idle" } | { kind: "invalid" } | { kind: "elsewhere"; ticket: string };

/**
 * "Check my request status". There is no ticket database behind this page, so a ticket raised in
 * this browser opens its tracker; any other well-formed ID is handed to the support team on WhatsApp.
 */
export function StatusCard({ onOpen, showStages }: { onOpen: (request: SavedRequest) => void; showStages: boolean }) {
  const [value, setValue] = useState("");
  const [lookup, setLookup] = useState<Lookup>({ kind: "idle" });

  const check = (e: FormEvent) => {
    e.preventDefault();
    const ticket = normaliseTicket(value);
    if (!TICKET_RE.test(ticket)) {
      setLookup({ kind: "invalid" });
      return;
    }
    setValue(ticket);
    const saved = loadRequests().find((r) => r.ticket === ticket);
    if (saved) {
      setLookup({ kind: "idle" });
      onOpen(saved);
    } else {
      setLookup({ kind: "elsewhere", ticket });
    }
  };

  const invalid = lookup.kind === "invalid";

  return (
    <section
      id={STATUS_CARD_ID}
      aria-labelledby="request-status-heading"
      className="flex scroll-mt-24 flex-col gap-4 rounded-[16px] border border-[#111111]/12 bg-white p-6"
    >
      <h2 id="request-status-heading" className={`${INTER} m-0 text-[18px] leading-[1.3] font-semibold text-[#111111]`}>
        Check my request status
      </h2>
      <form noValidate onSubmit={check} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="request-ticket" className={LABEL}>
            Ticket ID
          </label>
          <input
            id="request-ticket"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (lookup.kind !== "idle") setLookup({ kind: "idle" });
            }}
            placeholder="NZR-XXXX"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            aria-invalid={invalid ? true : undefined}
            aria-describedby={invalid ? "request-ticket-error" : undefined}
            className={`${INPUT} h-[46px]`}
          />
        </div>

        {invalid && (
          <div id="request-ticket-error" role="alert" className={`${INTER} flex items-start gap-[10px] rounded-[12px] bg-[#E6007E]/8 px-[14px] py-3`}>
            <Icon icon={TriangleAlert} size={16} className="mt-px text-[#E6007E]" />
            <div className="flex flex-col gap-[2px]">
              <p className="m-0 text-[14px] leading-[1.2] font-semibold text-[#E6007E]">Ticket not found</p>
              <p className="m-0 text-[12px] leading-[1.5] text-[#111111]/64">
                Check the ID you got when you raised the request. It looks like NZR-10248.
              </p>
            </div>
          </div>
        )}

        {lookup.kind === "elsewhere" && (
          <div role="status" className={`${INTER} flex items-start gap-[10px] rounded-[12px] bg-[#F5F5F5] px-[14px] py-3`}>
            <Icon icon={MessageCircle} size={16} className="mt-px text-[#111111]" />
            <div className="flex flex-col gap-[2px]">
              <p className="m-0 text-[14px] leading-[1.2] font-semibold text-[#111111]">Ask us on WhatsApp</p>
              <p className="m-0 text-[12px] leading-[1.5] text-[#111111]/64">
                {lookup.ticket} wasn&apos;t raised in this browser, so we can&apos;t show it here.{" "}
                <a
                  href={whatsappWith(`Hi NAZR, I'd like an update on my request ${lookup.ticket}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#111111] underline underline-offset-2 hover:text-[#E6007E]"
                >
                  Message us with your ticket ID
                </a>{" "}
                and we&apos;ll update you.
              </p>
            </div>
          </div>
        )}

        <button type="submit" className={`${BUTTON_OUTLINE} h-[54px] w-full text-[15px] md:text-[18px]`}>
          Check Status
          <Arrow />
        </button>
      </form>

      {showStages && (
        <ol aria-label="How a request moves" className="m-0 flex list-none flex-col p-0">
          {STAGES.map((stage, i) => {
            const first = i === 0;
            const last = i === STAGES.length - 1;
            return (
              <li key={stage} className="flex gap-3">
                <span aria-hidden="true" className="flex w-[14px] shrink-0 flex-col items-center pt-[3px]">
                  <span className={`size-[14px] shrink-0 rounded-full ${first ? "bg-[#E6007E]" : "bg-[#111111]/12"}`} />
                  {!last && <span className="w-[2px] flex-1 bg-[#111111]/12" />}
                </span>
                <span
                  className={`${INTER} text-[14px] leading-[1.5] whitespace-nowrap ${last ? "" : "pb-[22px]"} ${
                    first ? "font-medium text-[#111111]" : "text-[#111111]/64"
                  }`}
                >
                  {stage}
                </span>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}

export function PromiseCard() {
  return (
    <div className="flex flex-col gap-3 rounded-[16px] bg-[#F5F5F5] p-6">
      <h2 className={CAPS}>Our promise</h2>
      <ul className="m-0 flex list-none flex-col p-0">
        {PROMISES.map(({ title, text }) => (
          <li key={title} className={`${INTER} flex flex-col gap-[2px] border-t border-[#111111]/12 py-3`}>
            <span className="text-[14px] leading-[1.5] font-medium text-[#111111]">{title}</span>
            <span className="text-[12px] leading-[1.5] text-[#111111]/64">{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
