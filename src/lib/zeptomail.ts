// Shared ZeptoMail sender for the support routes (/api/support and /api/request).
// The token comes from ZEPTOMAIL_TOKEN, with the key the support form has always used as a fallback.

const FALLBACK_TOKEN =
  "Zoho-enczapikey PHtE6r0FQb/tj2V78BBVs/LrH8X2N4x49O0xLARH5oYQCvcAGU1T+YwqkmWxrR0uUPgUFPfIzIpr47zOt+mHJjvuZG4ZVWqyqK3sx/VYSPOZsbq6x00aslkadkLdV4DscNJr0SPes97TNA==";

// India endpoint first, then the global one.
const ENDPOINTS = ["https://api.zeptomail.in/v1.1/email", "https://api.zeptomail.com/v1.1/email"];

export const SUPPORT_SENDER = "support@nazrco.in";

export function supportReceiver() {
  return process.env.SUPPORT_RECEIVER_EMAIL || "support@nazrco.in";
}

export function partnersReceiver() {
  return process.env.PARTNERS_RECEIVER_EMAIL || "partners@nazrco.in";
}

export function originReceiver() {
  return process.env.ORIGIN_RECEIVER_EMAIL || "origin@nazrco.in";
}

function authToken() {
  const raw = (process.env.ZEPTOMAIL_TOKEN || "").trim() || FALLBACK_TOKEN;
  return raw.startsWith("Zoho-enczapikey") ? raw : `Zoho-enczapikey ${raw}`;
}

export type ZeptoResult = { ok: true } | { ok: false; status: number; details: unknown };

export async function sendZeptoMail(payload: Record<string, unknown>): Promise<ZeptoResult> {
  let status = 401;
  let details: unknown = null;

  for (const url of ENDPOINTS) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { Authorization: authToken(), "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) return { ok: true };
      details = await res.json().catch(() => ({}));
      status = res.status;
      console.error(`ZeptoMail error from ${url}:`, details);
    } catch (err) {
      console.error(`Fetch error for ${url}:`, err);
    }
  }

  return { ok: false, status, details };
}

/** Escapes user text for the HTML body of an email. */
export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
