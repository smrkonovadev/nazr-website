"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { ExternalLink, ImageIcon, Play, TriangleAlert, X } from "lucide-react";
import { validateContact } from "@/lib/validateContact";
import { whatsappWith } from "../helpData";
import {
  DELIVERY_ISSUES,
  ISSUES,
  MARKETPLACES,
  MAX_PHOTOS,
  MAX_UPLOAD_BYTES,
  OUTCOMES,
  PHOTO_ISSUES,
  PLATFORMS,
  STEPS,
  saveRequest,
  type IssueId,
  type Platform,
  type SavedRequest,
} from "./requestData";
import { formatBytes, shrinkImage } from "./shrinkImage";
import {
  ANTON,
  Arrow,
  BUTTON_OUTLINE,
  BUTTON_PRIMARY,
  CAPS,
  FieldError,
  INPUT,
  INTER,
  Icon,
  LABEL,
  StepHeader,
  tileClass,
} from "./requestUi";

// Figma "Request - 01 Default" (494:7420; mobile "Request - 01 Default - Mobile" 494:8208). Picking Amazon or Blinkit swaps steps 3 and 4 for the
// marketplace card ("02 Marketplace", 494:7756); delivery problems get the screenshot upload and
// delivery outcomes ("03 Delivery", 494:7961 and 494:7985).

type ErrorKey = "issue" | "orderId" | "contact" | "photos" | "outcome" | "submit";
type Errors = Partial<Record<ErrorKey, string>>;

// Where to scroll for each error, in page order.
const ERROR_TARGETS: [ErrorKey, string][] = [
  ["issue", "request-issue"],
  ["orderId", "request-order-id"],
  ["contact", "request-contact"],
  ["photos", "request-photos"],
  ["outcome", "request-outcome"],
];

function Stepper({ current }: { current: number }) {
  // Mobile shows one label: the current step, or the last one once everything is filled in.
  const labelled = Math.min(current, STEPS.length - 1);
  return (
    <ol className="m-0 flex list-none items-center gap-2 p-0" aria-label="Request steps">
      {STEPS.map((label, i) => {
        const reached = i <= current;
        return (
          <li key={label} className={`flex items-center gap-2 ${i > 0 ? "flex-1" : ""}`} aria-current={i === current ? "step" : undefined}>
            {i > 0 && <span aria-hidden="true" className="h-px min-w-3 flex-1 bg-[#111111]/24" />}
            <span
              className={`${INTER} flex size-7 shrink-0 items-center justify-center rounded-full text-[14px] leading-none transition-colors ${
                reached ? "bg-[#E6007E] font-semibold text-white" : "border border-[#111111]/12 bg-white font-medium text-[#111111]/64"
              }`}
            >
              {i + 1}
            </span>
            <span
              className={`${INTER} text-[14px] leading-[1.5] whitespace-nowrap ${reached ? "font-medium text-[#111111]" : "text-[#111111]/64"} ${
                i === labelled ? "" : "max-md:sr-only"
              }`}
            >
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function PhotoThumb({ file, onRemove }: { file: File; onRemove: () => void }) {
  // The preview URL is made and revoked in one effect, so a remount (Strict Mode) gets a fresh one.
  const img = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const url = URL.createObjectURL(file);
    if (img.current) img.current.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file]);
  return (
    <li className="relative size-16 overflow-hidden rounded-[10px] border border-[#111111]/12 bg-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={img} alt={file.name} className="size-full object-cover" />
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${file.name}`}
        className="absolute right-1 top-1 flex size-5 items-center justify-center rounded-full bg-[#111111]/80 text-white hover:bg-[#E6007E]"
      >
        <Icon icon={X} size={12} />
      </button>
    </li>
  );
}

function MarketplaceCard({ platform }: { platform: Exclude<Platform, "website"> }) {
  const shop = MARKETPLACES[platform];
  const other = MARKETPLACES[platform === "amazon" ? "blinkit" : "amazon"];
  return (
    <div aria-live="polite" className="flex flex-col gap-5 rounded-[14px] border border-[#111111]/12 bg-white p-6 md:p-8">
      <span className="icon-grad flex size-11 items-center justify-center rounded-full bg-[#E6007E] text-white">
        <Icon icon={ExternalLink} size={20} />
      </span>
      <div className="flex flex-col gap-2">
        <p className={CAPS}>Bought on {shop.name}</p>
        <h2 className={`${ANTON} m-0 text-[26px] leading-none text-[#111111] uppercase md:text-[30px]`}>Raise it on {shop.name}</h2>
        <p className={`${INTER} m-0 text-[16px] leading-[22px] md:leading-[1.5] text-[#111111]/64`}>
          Orders from Amazon and Blinkit are handled by the platform you bought from. Raise your return or replacement there — it is the
          fastest route to a fix.
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <a href={shop.href} target="_blank" rel="noopener noreferrer" className={`${BUTTON_PRIMARY} h-[54px] text-[18px]`}>
          Open {shop.name}
          <Arrow />
        </a>
        <a href={other.href} target="_blank" rel="noopener noreferrer" className={`${BUTTON_OUTLINE} h-[54px] text-[18px]`}>
          Open {other.name}
          <Arrow />
        </a>
      </div>
      <p className={`${INTER} m-0 text-[12px] leading-[1.5] text-[#111111]/64`}>
        Still stuck after 48 hours? Reach us from the{" "}
        <Link href="/help#contact" className="font-medium text-[#111111] underline underline-offset-2 hover:text-[#E6007E]">
          Help Centre
        </Link>{" "}
        with your order details.
      </p>
    </div>
  );
}

export function RequestForm({ onSubmitted }: { onSubmitted: (request: SavedRequest) => void }) {
  const [issue, setIssue] = useState<IssueId | null>(null);
  const [orderId, setOrderId] = useState("");
  const [contact, setContact] = useState("");
  const [platform, setPlatform] = useState<Platform>("website");
  const [photos, setPhotos] = useState<File[]>([]);
  const [video, setVideo] = useState<File | null>(null);
  const [description, setDescription] = useState("");
  const [outcome, setOutcome] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [uploadNote, setUploadNote] = useState<string | null>(null);
  const [preparing, setPreparing] = useState(false);
  const [sending, setSending] = useState(false);

  const delivery = issue !== null && DELIVERY_ISSUES.includes(issue);
  const photosRequired = issue === null || PHOTO_ISSUES.includes(issue);
  const outcomes: readonly string[] = delivery ? OUTCOMES.delivery : OUTCOMES.product;
  const marketplace = platform !== "website";
  const attachedVideo = delivery ? null : video;
  const usedBytes = photos.reduce((sum, f) => sum + f.size, 0) + (attachedVideo?.size ?? 0);

  // Highlight the first step that still needs something.
  const done = [
    issue !== null,
    orderId.trim() !== "" && validateContact(contact) === null && !marketplace,
    !photosRequired || photos.length > 0,
    outcome !== null && outcomes.includes(outcome),
  ];
  const firstOpen = done.indexOf(false);
  const current = marketplace ? Math.min(firstOpen === -1 ? 1 : firstOpen, 1) : firstOpen === -1 ? STEPS.length : firstOpen;

  const clearError = (key: ErrorKey) => setErrors((e) => (e[key] || e.submit ? { ...e, [key]: undefined, submit: undefined } : e));

  const pickIssue = (id: IssueId) => {
    setIssue(id);
    clearError("issue");
    const nextOutcomes: readonly string[] = DELIVERY_ISSUES.includes(id) ? OUTCOMES.delivery : OUTCOMES.product;
    if (outcome && !nextOutcomes.includes(outcome)) setOutcome(null);
    if (!PHOTO_ISSUES.includes(id)) clearError("photos");
  };

  const addPhotos = async (e: ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files ?? []).filter((f) => f.type.startsWith("image/"));
    e.target.value = "";
    if (!picked.length) return;
    setPreparing(true);
    const shrunk = await Promise.all(picked.map(shrinkImage));
    setPreparing(false);

    let budget = MAX_UPLOAD_BYTES - usedBytes;
    const room = MAX_PHOTOS - photos.length;
    const kept: File[] = [];
    let tooBig = 0;
    for (const file of shrunk) {
      if (kept.length >= room) break;
      if (file.size > budget) {
        tooBig += 1;
        continue;
      }
      kept.push(file);
      budget -= file.size;
    }
    const skippedForCount = Math.max(0, shrunk.length - tooBig - room);
    setPhotos((prev) => [...prev, ...kept]);
    if (kept.length) clearError("photos");
    setUploadNote(
      skippedForCount > 0
        ? `You can add up to ${MAX_PHOTOS} photos.`
        : tooBig > 0
          ? "Some photos were too large to add. Uploads are limited to 4 MB in total."
          : null,
    );
  };

  const addVideo = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const photoBytes = photos.reduce((sum, f) => sum + f.size, 0);
    if (file.size > MAX_UPLOAD_BYTES - photoBytes) {
      setVideo(null);
      setUploadNote(
        `This video is ${formatBytes(file.size)}, too big to upload here (4 MB in total). Submit without it, then send it to us on WhatsApp with your ticket ID.`,
      );
      return;
    }
    setVideo(file);
    setUploadNote(null);
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (!issue) next.issue = "Pick what happened.";
    if (!orderId.trim()) next.orderId = "Enter your order ID.";
    const contactError = validateContact(contact);
    if (contactError) next.contact = contactError;
    if (photosRequired && photos.length === 0) next.photos = "Add at least one photo of the item.";
    if (!outcome || !outcomes.includes(outcome)) next.outcome = "Choose what you would like.";
    return next;
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (marketplace || sending || preparing) return;
    const found = validate();
    if (Object.keys(found).length) {
      setErrors(found);
      const target = ERROR_TARGETS.find(([key]) => found[key]);
      const el = target && document.getElementById(target[1]);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        (el.matches("input, textarea") ? el : el.querySelector<HTMLElement>("input"))?.focus({ preventScroll: true });
      }
      return;
    }

    setSending(true);
    const body = new FormData();
    body.set("kind", "new");
    body.set("issue", issue!);
    body.set("platform", platform);
    body.set("orderId", orderId.trim());
    body.set("contact", contact.trim());
    body.set("outcome", outcome!);
    body.set("description", description.trim());
    photos.forEach((file) => body.append("photos", file));
    if (attachedVideo) body.append("video", attachedVideo);

    try {
      const res = await fetch("/api/request", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || typeof data.ticket !== "string") throw new Error(typeof data.error === "string" ? data.error : "");
      const saved: SavedRequest = {
        ticket: data.ticket,
        issue: issue!,
        platform,
        outcome: outcome!,
        contact: contact.trim(),
        raisedAt: typeof data.raisedAt === "string" ? data.raisedAt : new Date().toISOString(),
        withPhotos: photos.length > 0,
      };
      saveRequest(saved);
      onSubmitted(saved);
    } catch (err) {
      setErrors({ submit: (err instanceof Error && err.message) || "We couldn't send your request. Please try again." });
    } finally {
      setSending(false);
    }
  };

  return (
    <form
      noValidate
      onSubmit={submit}
      aria-label="Raise a request"
      className="flex min-w-0 flex-col gap-8 bg-[#F5F5F5] px-4 py-6 md:w-[788px] md:shrink-0 md:gap-10 md:rounded-[16px] md:p-10"
    >
      <Stepper current={current} />

      {/* ---------- Step 1 ---------- */}
      <div className="flex flex-col gap-5">
        <StepHeader step={1} title="WHAT HAPPENED?" sub="Pick one. Big tiles, not a dropdown." id="request-issue-heading" />
        <div
          id="request-issue"
          role="radiogroup"
          aria-labelledby="request-issue-heading"
          aria-describedby={errors.issue ? "request-issue-error" : undefined}
          className="grid grid-cols-2 items-start gap-2 scroll-mt-24 md:flex md:flex-wrap md:gap-3"
        >
          {ISSUES.map(({ id, label, icon }) => {
            const selected = issue === id;
            return (
              <label key={id} className={tileClass(selected, true)}>
                <input type="radio" name="issue" value={id} checked={selected} onChange={() => pickIssue(id)} className="sr-only" />
                <Icon icon={icon} size={20} className={selected ? "text-[#E6007E]" : "text-[#111111]"} />
                <span className="min-w-0 flex-1">{label}</span>
              </label>
            );
          })}
        </div>
        {errors.issue && <FieldError id="request-issue-error">{errors.issue}</FieldError>}
      </div>

      {/* ---------- Step 2 ---------- */}
      <div className="flex flex-col gap-5">
        <StepHeader step={2} title="ORDER DETAILS" />
        <div className="flex flex-col gap-4 md:flex-row">
          <div className="flex flex-1 flex-col gap-2">
            <label htmlFor="request-order-id" className={LABEL}>
              Order ID *
            </label>
            <input
              id="request-order-id"
              value={orderId}
              onChange={(e) => {
                setOrderId(e.target.value);
                clearError("orderId");
              }}
              placeholder="Your order ID"
              maxLength={64}
              autoComplete="off"
              aria-invalid={errors.orderId ? true : undefined}
              aria-describedby={errors.orderId ? "request-order-id-error" : undefined}
              className={`${INPUT} h-[46px] scroll-mt-24`}
            />
            {errors.orderId && <FieldError id="request-order-id-error">{errors.orderId}</FieldError>}
          </div>
          <div className="flex flex-1 flex-col gap-2">
            <label htmlFor="request-contact" className={LABEL}>
              Phone or email used for the order *
            </label>
            <input
              id="request-contact"
              value={contact}
              onChange={(e) => {
                setContact(e.target.value);
                clearError("contact");
              }}
              placeholder="As used at checkout"
              autoComplete="email"
              aria-invalid={errors.contact ? true : undefined}
              aria-describedby={errors.contact ? "request-contact-error" : undefined}
              className={`${INPUT} h-[46px] scroll-mt-24`}
            />
            {errors.contact && <FieldError id="request-contact-error">{errors.contact}</FieldError>}
          </div>
        </div>

        <div className="flex flex-col gap-[10px]">
          <p id="request-platform-label" className={`${LABEL} m-0`}>
            Where did you buy?
          </p>
          <div
            role="radiogroup"
            aria-labelledby="request-platform-label"
            className="flex w-full rounded-full border border-[#111111]/12 bg-white p-1 md:w-auto md:self-start"
          >
            {PLATFORMS.map(({ id, label }) => {
              const selected = platform === id;
              return (
                <label
                  key={id}
                  className={`${INTER} flex h-[38px] min-w-0 flex-1 cursor-pointer items-center justify-center rounded-full px-1 text-[15px] leading-[1.2] whitespace-nowrap transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-1 has-[:focus-visible]:outline-[#E6007E] md:flex-none md:px-5 md:text-[16px] ${
                    selected ? "bg-[#111111] font-semibold text-white" : "font-medium text-[#111111]/64 hover:text-[#111111]"
                  }`}
                >
                  <input
                    type="radio"
                    name="platform"
                    value={id}
                    checked={selected}
                    onChange={() => setPlatform(id)}
                    className="sr-only"
                  />
                  {label}
                </label>
              );
            })}
          </div>
        </div>

        {!marketplace && (
          <p className={`${INTER} m-0 flex items-center gap-[10px] rounded-[12px] border-l-[3px] border-[#E6007E] bg-white px-4 py-3 text-[12px] leading-[1.5] text-[#111111]`}>
            <Icon icon={TriangleAlert} size={16} className="text-[#E6007E]" />
            If Amazon or Blinkit: please raise this on the platform you bought from.
          </p>
        )}
      </div>

      {marketplace ? (
        <MarketplaceCard platform={platform} />
      ) : (
        <>
          {/* ---------- Step 3 ---------- */}
          <div className="flex flex-col gap-5">
            <StepHeader
              step={3}
              title="PROOF"
              sub={
                delivery
                  ? "Photos are not required for delivery issues. Add anything that helps us trace your parcel."
                  : "Only for damaged, defective, wrong or missing items."
              }
            />

            {delivery ? (
              <label className="flex cursor-pointer items-center gap-4 rounded-[14px] border-[1.5px] border-dashed border-[#111111]/24 bg-white p-5 transition-colors hover:border-[#111111]/48 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#111111]">
                <input id="request-photos" type="file" accept="image/png,image/jpeg,image/*" multiple onChange={addPhotos} className="sr-only" />
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#111111] text-white">
                  <Icon icon={ImageIcon} size={20} />
                </span>
                <span className={`${INTER} flex min-w-0 flex-1 flex-col gap-[2px] leading-[1.5]`}>
                  <span className="text-[15px] font-semibold text-[#111111] md:text-[16px]">Add a screenshot (optional)</span>
                  <span className="text-[12px] text-[#111111]/64">
                    {photos.length ? `${photos.length} added. Tap to add more.` : "Tracking page or courier message. JPG or PNG."}
                  </span>
                </span>
              </label>
            ) : (
              <div className="flex flex-col gap-4 md:flex-row">
                <label
                  className={`flex h-[136px] cursor-pointer md:h-[154px] md:flex-1 flex-col items-center justify-center gap-2 rounded-[14px] border-[1.5px] border-dashed px-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#111111] ${
                    photosRequired ? "border-[#E6007E]" : "border-[#111111]/24 hover:border-[#111111]/48"
                  } ${errors.photos ? "bg-[#E6007E]/[0.04]" : "bg-white"}`}
                >
                  <input
                    id="request-photos"
                    type="file"
                    accept="image/png,image/jpeg,image/*"
                    multiple
                    onChange={addPhotos}
                    aria-describedby={errors.photos ? "request-photos-error" : undefined}
                    className="sr-only scroll-mt-24"
                  />
                  <span className={`flex size-11 items-center justify-center rounded-full text-white ${photosRequired ? "icon-grad bg-[#E6007E]" : "bg-[#111111]"}`}>
                    <Icon icon={ImageIcon} size={20} />
                  </span>
                  <span className={`${INTER} flex flex-col items-center gap-[2px] pt-1 text-center leading-[1.5]`}>
                    <span className="text-[15px] font-semibold text-[#111111] md:text-[16px]">{photosRequired ? "Upload photos *" : "Upload photos"}</span>
                    <span className="text-[12px] text-[#111111]/64">
                      {photos.length
                        ? `${photos.length} of ${MAX_PHOTOS} added. Tap to add more.`
                        : photosRequired
                          ? "Required. JPG or PNG."
                          : "Optional. JPG or PNG."}
                    </span>
                  </span>
                </label>
                <label className="flex h-[136px] cursor-pointer md:h-[154px] md:flex-1 flex-col items-center justify-center gap-2 rounded-[14px] border-[1.5px] border-dashed border-[#111111]/24 bg-white px-4 transition-colors hover:border-[#111111]/48 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#111111]">
                  <input type="file" accept="video/*" onChange={addVideo} className="sr-only" />
                  <span className="flex size-11 items-center justify-center rounded-full bg-[#111111] text-white">
                    <Play aria-hidden="true" size={16} fill="currentColor" strokeWidth={0} className="ml-0.5" />
                  </span>
                  <span className={`${INTER} flex max-w-full flex-col items-center gap-[2px] pt-1 text-center leading-[1.5]`}>
                    <span className="text-[15px] font-semibold text-[#111111] md:text-[16px]">Upload unboxing video</span>
                    <span className="max-w-full truncate text-[12px] text-[#111111]/64">
                      {video ? `${video.name} · ${formatBytes(video.size)}` : "Optional, recommended."}
                    </span>
                  </span>
                </label>
              </div>
            )}

            {(photos.length > 0 || attachedVideo) && (
              <ul className="m-0 flex list-none flex-wrap items-center gap-3 p-0" aria-label="Added files">
                {photos.map((file, i) => (
                  <PhotoThumb key={`${file.name}-${i}-${file.size}`} file={file} onRemove={() => setPhotos((prev) => prev.filter((_, j) => j !== i))} />
                ))}
                {attachedVideo && (
                  <li className={`${INTER} flex h-16 items-center gap-2 rounded-[10px] border border-[#111111]/12 bg-white pl-3 pr-2 text-[12px] leading-[1.5]`}>
                    <Play aria-hidden="true" size={14} fill="currentColor" strokeWidth={0} />
                    <span className="max-w-[160px] truncate">{attachedVideo.name}</span>
                    <button
                      type="button"
                      onClick={() => setVideo(null)}
                      aria-label={`Remove ${attachedVideo.name}`}
                      className="flex size-6 items-center justify-center rounded-full text-[#111111]/64 hover:bg-[#111111]/8 hover:text-[#111111]"
                    >
                      <Icon icon={X} size={14} />
                    </button>
                  </li>
                )}
              </ul>
            )}
            {preparing && <p className={`${INTER} m-0 text-[12px] leading-[1.5] text-[#111111]/64`}>Preparing photos…</p>}
            {uploadNote && <p className={`${INTER} m-0 text-[12px] leading-[1.5] text-[#111111]/80`}>{uploadNote}</p>}
            {errors.photos && <FieldError id="request-photos-error">{errors.photos}</FieldError>}

            <div className="flex flex-col gap-2">
              <label htmlFor="request-description" className={LABEL}>
                Short description
              </label>
              <textarea
                id="request-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={delivery ? "Expected date, courier updates, anything useful." : "Tell us what happened in a few words."}
                maxLength={2000}
                className={`${INPUT} min-h-[119px] resize-y p-4`}
              />
            </div>
          </div>

          {/* ---------- Step 4 ---------- */}
          <div className="flex flex-col gap-5">
            <StepHeader step={4} title="WHAT WOULD YOU LIKE?" id="request-outcome-heading" />
            <div
              id="request-outcome"
              role="radiogroup"
              aria-labelledby="request-outcome-heading"
              aria-describedby={errors.outcome ? "request-outcome-error" : undefined}
              className="grid grid-cols-1 gap-2 scroll-mt-24 md:flex md:flex-wrap md:items-start md:gap-3"
            >
              {outcomes.map((label) => {
                const selected = outcome === label;
                return (
                  <label key={label} className={tileClass(selected, false)}>
                    <input
                      type="radio"
                      name="outcome"
                      value={label}
                      checked={selected}
                      onChange={() => {
                        setOutcome(label);
                        clearError("outcome");
                      }}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`size-4 shrink-0 rounded-full ${selected ? "bg-[#E6007E]" : "border-[1.5px] border-[#111111]/32 bg-white"}`}
                    />
                    <span className="min-w-0 flex-1">{label}</span>
                  </label>
                );
              })}
            </div>
            {errors.outcome && <FieldError id="request-outcome-error">{errors.outcome}</FieldError>}
          </div>

          {errors.submit && (
            <div role="alert" className={`${INTER} flex items-start gap-[10px] rounded-[12px] bg-[#E6007E]/8 px-[14px] py-3`}>
              <Icon icon={TriangleAlert} size={16} className="mt-px text-[#E6007E]" />
              <div className="flex flex-col gap-[2px]">
                <p className="m-0 text-[14px] leading-[1.2] font-semibold text-[#E6007E]">Your request wasn&apos;t sent</p>
                <p className="m-0 text-[12px] leading-[1.5] text-[#111111]/64">
                  {errors.submit}{" "}
                  <a
                    href={whatsappWith(`Hi NAZR, I'd like to report a problem with order ${orderId.trim()}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#111111] underline underline-offset-2"
                  >
                    Or message us on WhatsApp.
                  </a>
                </p>
              </div>
            </div>
          )}

          <button type="submit" disabled={sending || preparing} className={`${BUTTON_PRIMARY} h-[54px] w-full text-[18px]`}>
            {sending ? "Sending…" : "Submit Request"}
            {!sending && <Arrow />}
          </button>
        </>
      )}
    </form>
  );
}
