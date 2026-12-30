import { randomUUID } from "node:crypto";
import { NOTICE_VERSION, NOTICES } from "@/lib/consentNotices";

// Saves leads to the private Google Sheet, through the Apps Script in google-apps-script/leads.
// A form may only tell the visitor it worked once saveLead returns true.

const ATTEMPTS = 2;
const TIMEOUT_MS = 18_000;

type Contact = { name?: string; email?: string; phone?: string };

export type Consent = {
  channel: "email" | "phone" | "whatsapp";
  /** The email or number the permission is for. */
  address: string;
  purpose: "marketing" | "enquiry";
  notice: keyof typeof NOTICES;
};

type Submission = {
  submissionId: string;
  formId: string;
  source: Record<string, string>;
  contact: Contact;
  consents: Consent[];
} & ({ kind: "b2c"; interest: string } | { kind: "b2b"; lead: Record<string, string> });

type ScriptReply = { ok?: boolean; duplicate?: boolean; error?: string } | null;

async function callScript(body: Record<string, unknown>): Promise<ScriptReply> {
  const url = (process.env.LEADS_SHEET_URL || "").trim();
  const secret = (process.env.LEADS_SHEET_SECRET || "").trim();
  if (!url || !secret) return { ok: false, error: "not_configured" };
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...body, secret }),
      redirect: "follow",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    // Apps Script answers 200 even when it fails, sometimes with an HTML page, so only its JSON counts.
    return (await res.json()) as ScriptReply;
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.name : "unknown" };
  }
}

/** Returns null if the lead could not be saved. `duplicate` means it was already there. */
export async function saveLead(submission: Submission): Promise<{ duplicate: boolean } | null> {
  const { submissionId, formId, consents, ...rest } = submission;
  const body = {
    ...rest,
    submission_id: submissionId,
    form_id: formId,
    consents: consents.map(({ notice, ...consent }) => ({
      ...consent,
      notice_version: NOTICE_VERSION,
      notice_text: NOTICES[notice],
    })),
  };

  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    const reply = await callScript(body);
    if (reply?.ok === true) return { duplicate: reply.duplicate === true };
    const reason = reply?.error ?? "unexpected reply";
    // Never log the lead itself.
    console.error(`Lead sheet (${formId}): not saved, attempt ${attempt} of ${ATTEMPTS}: ${reason}`);
    if (["not_configured", "unauthorised", "bad_request"].includes(reason)) break;
  }
  return null;
}

/** Marks the lead's row so the team sees that nobody was emailed about it. */
export async function flagAlertFailed(submissionId: string) {
  const reply = await callScript({ action: "alert_failed", submission_id: submissionId });
  if (reply?.ok !== true) console.error(`Lead sheet: could not mark a failed team alert: ${reply?.error ?? "unexpected reply"}`);
}

/* ---------- Reading the parts every lead form sends ---------- */

export function readSubmissionId(value: unknown) {
  return typeof value === "string" && /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(value) ? value.toLowerCase() : randomUUID();
}

export function readSource(value: unknown): Record<string, string> {
  const input = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
  const source: Record<string, string> = {};
  for (const key of ["page", "utm_source", "utm_medium", "utm_campaign"]) {
    const text = input[key];
    if (typeof text === "string") source[key] = text.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, 100);
  }
  return source;
}
