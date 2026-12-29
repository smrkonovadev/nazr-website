"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Check, ImageIcon, X } from "lucide-react";
import {
  DELIVERY_ISSUES,
  MAX_PHOTOS,
  MAX_UPLOAD_BYTES,
  STAGES,
  issueLabel,
  platformLabel,
  type SavedRequest,
} from "./requestData";
import { shrinkImage } from "./shrinkImage";
import { ANTON, Arrow, BUTTON_PRIMARY, CAPS, FieldError, INPUT, INTER, Icon, LABEL } from "./requestUi";
import { submitForm } from "@/lib/submitForm";

// Figma "Request - 04 Tracking" (494:8057). Only what we know is shown: the request was received at
// the time the server gave back. Later stages are what happens next, not a live status.

const dateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });

const shortDateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

function stageNotes(request: SavedRequest): { meta?: string; text?: string }[] {
  const delivery = DELIVERY_ISSUES.includes(request.issue);
  return [
    {
      meta: shortDateTime(request.raisedAt),
      text: request.withPhotos ? `${delivery ? "Screenshots" : "Photos"} and order details received.` : "Order details received.",
    },
    { meta: "Usually within 24 hours", text: "Our support team checks your request." },
    { text: delivery ? "We confirm what happens with your parcel." : `We confirm your ${request.outcome.toLowerCase()} and next steps.` },
    { text: "We share the tracking link or refund details with you." },
    {},
  ];
}

function UpdateForm({ request }: { request: SavedRequest }) {
  const [message, setMessage] = useState("");
  const [photos, setPhotos] = useState<File[]>([]);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  const addPhotos = async (e: ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files ?? []).filter((f) => f.type.startsWith("image/"));
    e.target.value = "";
    if (!picked.length) return;
    const shrunk = await Promise.all(picked.map(shrinkImage));
    let budget = MAX_UPLOAD_BYTES - photos.reduce((sum, f) => sum + f.size, 0);
    const kept = shrunk.filter((f) => (f.size <= budget ? ((budget -= f.size), true) : false)).slice(0, MAX_PHOTOS - photos.length);
    setPhotos((prev) => [...prev, ...kept]);
    setError(kept.length < shrunk.length ? `You can attach up to ${MAX_PHOTOS} photos, 4 MB in total.` : null);
    setState("idle");
  };

  const send = async (e: FormEvent) => {
    e.preventDefault();
    if (state === "sending") return;
    if (!message.trim() && photos.length === 0) {
      setError("Write an update or attach a photo.");
      return;
    }
    setState("sending");
    setError(null);
    const body = new FormData();
    body.set("kind", "update");
    body.set("ticket", request.ticket);
    body.set("contact", request.contact);
    body.set("message", message.trim());
    photos.forEach((file) => body.append("photos", file));
    try {
      await submitForm("/api/request", body, "We couldn't send your update. Please try again.");
      setMessage("");
      setPhotos([]);
      setState("sent");
    } catch (err) {
      setError((err instanceof Error && err.message) || "We couldn't send your update. Please try again.");
      setState("idle");
    }
  };

  return (
    <form noValidate onSubmit={send} className="flex flex-col gap-3">
      <label htmlFor="request-update" className={LABEL}>
        Add an update
      </label>
      <textarea
        id="request-update"
        value={message}
        onChange={(e) => {
          setMessage(e.target.value);
          if (error) setError(null);
          if (state === "sent") setState("idle");
        }}
        placeholder="Send an update..."
        maxLength={2000}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? "request-update-error" : undefined}
        className={`${INPUT} min-h-24 resize-y p-4`}
      />
      {photos.length > 0 && (
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0" aria-label="Attached photos">
          {photos.map((file, i) => (
            <li
              key={`${file.name}-${i}`}
              className={`${INTER} flex items-center gap-1 rounded-full border border-[#111111]/12 bg-white py-1 pl-3 pr-1 text-[12px] leading-[1.5]`}
            >
              <span className="max-w-[160px] truncate">{file.name}</span>
              <button
                type="button"
                onClick={() => setPhotos((prev) => prev.filter((_, j) => j !== i))}
                aria-label={`Remove ${file.name}`}
                className="flex size-5 items-center justify-center rounded-full text-[#111111]/64 hover:bg-[#111111]/8 hover:text-[#111111]"
              >
                <Icon icon={X} size={12} />
              </button>
            </li>
          ))}
        </ul>
      )}
      {error && <FieldError id="request-update-error">{error}</FieldError>}
      {state === "sent" && (
        <p role="status" className={`${INTER} m-0 text-[12px] leading-[1.5] font-medium text-[#111111]`}>
          Update sent. Our support team will see it with {request.ticket}.
        </p>
      )}
      <div className="flex items-center justify-between gap-4">
        <label
          className={`${INTER} flex cursor-pointer items-center gap-2 rounded-[4px] text-[14px] leading-[1.5] font-medium whitespace-nowrap text-[#111111]/64 hover:text-[#111111] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#111111]`}
        >
          <input type="file" accept="image/png,image/jpeg,image/*" multiple onChange={addPhotos} className="sr-only" />
          <Icon icon={ImageIcon} size={18} />
          Attach photo
        </label>
        <button type="submit" disabled={state === "sending"} className={`${BUTTON_PRIMARY} h-[46px] text-[16px]`}>
          {state === "sending" ? "Sending…" : "Send update"}
          {state !== "sending" && <Arrow />}
        </button>
      </div>
    </form>
  );
}

export function RequestTracker({ request }: { request: SavedRequest }) {
  const label = issueLabel(request.issue);
  const notes = stageNotes(request);

  return (
    <div className="flex min-w-0 flex-col gap-5 px-4 md:w-[788px] md:shrink-0 md:px-0">
      {/* Ticket card */}
      <div className="flex flex-col gap-5 rounded-[16px] bg-[#111111] p-6 text-white md:p-10">
        <p className={`${INTER} m-0 flex items-center gap-3 text-[18px] leading-[1.2] font-semibold`}>
          <span className="icon-grad flex size-11 shrink-0 items-center justify-center rounded-full bg-[#E6007E]">
            <Icon icon={Check} size={22} />
          </span>
          Request received
        </p>
        <div className="flex flex-col gap-1">
          <p className={`${INTER} m-0 text-[16px] font-bold leading-none tracking-normal text-white/72 uppercase`}>Your ticket ID</p>
          <p className={`${ANTON} m-0 text-[48px] leading-none md:text-[64px]`}>{request.ticket}</p>
        </div>
        <p className={`${INTER} m-0 text-[16px] leading-[22px] md:leading-[1.5] text-white/72`}>
          We&apos;ll reply within 24 hours
          {request.contact && (
            <>
              {" "}
              on <span data-private>{request.contact}</span>
            </>
          )}
          . Keep this ticket ID to check on your request.
        </p>
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
          {[label, platformLabel(request.platform), request.outcome].map((chip) => (
            <li key={chip} className={`${INTER} rounded-full border border-white/24 px-3 py-[6px] text-[12px] leading-[1.2] font-medium`}>
              {chip}
            </li>
          ))}
        </ul>
      </div>

      {/* Tracker card */}
      <section aria-labelledby="request-tracker-heading" className="flex flex-col gap-6 rounded-[16px] border border-[#111111]/12 bg-white p-6 md:p-10">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex min-w-0 flex-col gap-2">
              <p className={CAPS}>Request tracker</p>
              <h2 id="request-tracker-heading" className={`${ANTON} m-0 text-[26px] leading-none text-[#111111] uppercase md:text-[30px]`}>
                {request.ticket} · {label}
              </h2>
            </div>
            <span
              className={`${INTER} flex items-center gap-[6px] rounded-full bg-[#E6007E]/8 px-[10px] py-1 text-[12px] leading-[1.5] font-medium text-[#E6007E]`}
            >
              <span aria-hidden="true" className="size-2 rounded-full bg-[#E6007E]" />
              {STAGES[0]}
            </span>
          </div>
          <p className={`${INTER} m-0 text-[16px] leading-[22px] md:leading-[1.5] text-[#111111]/64`}>
            Raised {dateTime(request.raisedAt)} · {platformLabel(request.platform)} · {request.outcome} requested
          </p>
        </div>

        <hr className="m-0 border-0 border-t border-[#111111]/12" />

        <ol aria-label="Request progress" className="m-0 flex list-none flex-col p-0">
          {STAGES.map((stage, i) => {
            const done = i === 0;
            const last = i === STAGES.length - 1;
            const { meta, text } = notes[i];
            return (
              <li key={stage} className="flex gap-4" aria-current={done ? "step" : undefined}>
                <span aria-hidden="true" className="flex w-[14px] shrink-0 flex-col items-center pt-[5px]">
                  <span
                    className={`size-[14px] shrink-0 rounded-full ${done ? "bg-[#E6007E]" : "border-[1.5px] border-[#111111]/24 bg-white"}`}
                  />
                  {!last && <span className={`w-[2px] flex-1 ${done ? "bg-[#E6007E]" : "bg-[#111111]/12"}`} />}
                </span>
                <div className={`${INTER} flex min-w-0 flex-col gap-1 ${last ? "" : "pb-6"}`}>
                  <p className="m-0 flex flex-wrap items-baseline gap-x-2">
                    <span className={`text-[16px] leading-[1.5] ${done ? "font-semibold text-[#111111]" : "text-[#111111]/64"}`}>{stage}</span>
                    {meta && <span className="text-[12px] leading-[1.5] text-[#111111]/48">{meta}</span>}
                  </p>
                  {text && <p className="m-0 text-[16px] leading-[22px] md:leading-[1.5] text-[#111111]/64">{text}</p>}
                </div>
              </li>
            );
          })}
        </ol>

        <hr className="m-0 border-0 border-t border-[#111111]/12" />

        <UpdateForm request={request} />
      </section>
    </div>
  );
}
