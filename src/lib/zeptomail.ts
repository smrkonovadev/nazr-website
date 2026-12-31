// Shared ZeptoMail sender for the form routes (support, request, business-demo and resources-request).
// The key comes only from ZEPTOMAIL_TOKEN (Vercel, or .env.local). Never put it in the code.
//
// Real inboxes only get email from the live site. On localhost and Vercel Preview, everything goes to
// EMAIL_TEST_RECIPIENT, and nothing is sent if that is empty.

// India endpoint first, then the global one.
const ENDPOINTS = ["https://api.zeptomail.in/v1.1/email", "https://api.zeptomail.com/v1.1/email"];

export const SUPPORT_SENDER = "support@nazrco.in";

// For emails to customers. support@ is an alias on a team member's Google account, so Gmail shows that person's
// address on it. Never add noreply@ as an alias on anyone's account.
export const NOREPLY_SENDER = "noreply@nazrco.in";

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
  const raw = (process.env.ZEPTOMAIL_TOKEN || "").trim();
  if (!raw) return null;
  return raw.startsWith("Zoho-enczapikey") ? raw : `Zoho-enczapikey ${raw}`;
}

/** Points an email at the test inbox outside production. Null means it must not be sent. */
function routeForEnvironment(payload: Record<string, unknown>): Record<string, unknown> | null {
  const vercelEnv = process.env.VERCEL_ENV;
  if (vercelEnv === "production") return payload;

  const testRecipient = (process.env.EMAIL_TEST_RECIPIENT || "").trim();
  if (testRecipient) {
    const routed: Record<string, unknown> = {
      ...payload,
      to: [{ email_address: { address: testRecipient, name: "NAZR test inbox" } }],
    };
    // A template's subject is set in Zoho, so only our own emails can be marked.
    if (!payload.template_key) routed.subject = `[TEST] ${String(payload.subject ?? "")}`;
    delete routed.cc;
    delete routed.bcc;
    return routed;
  }

  const isTestEnvironment = process.env.NODE_ENV !== "production" || Boolean(vercelEnv);
  return isTestEnvironment ? null : payload;
}

export type ZeptoResult = { ok: true } | { ok: false; status: number };

/** Sends an email. With a template_key, the subject and body come from that Zoho template. */
export async function sendZeptoMail(payload: Record<string, unknown>): Promise<ZeptoResult> {
  const token = authToken();
  if (!token) {
    console.error("ZeptoMail: ZEPTOMAIL_TOKEN is not set, so the email was not sent.");
    return { ok: false, status: 503 };
  }

  const routed = routeForEnvironment(payload);
  if (!routed) {
    console.warn("ZeptoMail: test environment without EMAIL_TEST_RECIPIENT, so the email was not sent.");
    return { ok: false, status: 503 };
  }

  let status = 502;
  for (const endpoint of ENDPOINTS) {
    const url = routed.template_key ? `${endpoint}/template` : endpoint;
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { Authorization: token, "Content-Type": "application/json" },
        body: JSON.stringify(routed),
      });
      if (res.ok) return { ok: true };
      status = res.status;
      // Only the error code is logged: the full reply can repeat the customer's details.
      const reply = await res.json().catch(() => null);
      console.error(`ZeptoMail error from ${url}: ${res.status} ${reply?.error?.code ?? ""}`.trim());
    } catch (err) {
      console.error(`ZeptoMail could not reach ${url}: ${err instanceof Error ? err.name : "unknown error"}`);
    }
  }

  return { ok: false, status };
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
