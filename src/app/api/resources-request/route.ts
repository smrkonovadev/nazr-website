import { NextResponse } from "next/server";
import { escapeHtml, originReceiver, sendZeptoMail, SUPPORT_SENDER } from "@/lib/zeptomail";

// "Get Business Resources" requests from the Resources pop-up. Sent through ZeptoMail like the other site forms
// (it used Resend before, whose keys were never configured, so every request failed with a 503).
// Goes to RESOURCES_REQUEST_TO if set, otherwise ORIGIN_RECEIVER_EMAIL / origin@nazrco.in.

type Payload = {
  name?: unknown;
  email?: unknown;
  org?: unknown;
  orgType?: unknown;
  resource?: unknown;
  articleSlug?: unknown;
  category?: unknown;
};

const attempts = new Map<string, { count: number; until: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function clean(value: unknown, max = 200) {
  return typeof value === "string" ? value.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, max) : "";
}

function row(label: string, value: string) {
  return `<tr><td style="padding: 6px 12px 6px 0; color: #555;"><strong>${escapeHtml(label)}</strong></td><td style="padding: 6px 0; color: #111;">${escapeHtml(value)}</td></tr>`;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const current = attempts.get(ip);
  if (current && current.until > now && current.count >= MAX_PER_WINDOW) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }

  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Please check your request and try again." }, { status: 400 });
  }

  const name = clean(body.name, 100);
  const email = clean(body.email, 254);
  const org = clean(body.org, 150);
  const orgType = clean(body.orgType, 80);
  const resource = clean(body.resource, 200) || "Not specified";
  const articleSlug = clean(body.articleSlug, 120);
  const category = clean(body.category, 100);

  if (name.length < 2 || !/^[\p{L}][\p{L}\s.'-]*$/u.test(name)) {
    return NextResponse.json({ error: "Please enter a valid full name." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid work email address." }, { status: 400 });
  }
  if (!org || !["College", "Company", "Institution"].includes(orgType)) {
    return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
  }
  if (articleSlug && !/^[a-z0-9-]+$/.test(articleSlug)) {
    return NextResponse.json({ error: "Invalid article selection." }, { status: 400 });
  }

  // Only valid requests count toward the rate limit, so a typo doesn't lock someone out.
  attempts.set(ip, current && current.until > now ? { count: current.count + 1, until: current.until } : { count: 1, until: now + WINDOW_MS });

  const receiver = (process.env.RESOURCES_REQUEST_TO || "").trim() || originReceiver();
  const rows = [
    row("Full name", name),
    row("Work email", email),
    row("Organisation", org),
    row("Organisation type", orgType),
    row("Resource of interest", resource),
    articleSlug ? row("Article", `https://www.nazrco.in/resources/${articleSlug}`) : "",
    category ? row("Category", category) : "",
  ].join("");

  const result = await sendZeptoMail({
    from: { address: SUPPORT_SENDER, name: "NAZR Website Resources" },
    to: [{ email_address: { address: receiver, name: "NAZR Resources" } }],
    reply_to: [{ address: email, name }],
    subject: `Resources request: ${org} (${name})`,
    htmlbody: `
      <div style="font-family: Arial, sans-serif; max-width: 640px; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
        <h2 style="color: #EC008C; border-bottom: 2px solid #EC008C; padding-bottom: 8px;">New Resources Request</h2>
        <table style="border-collapse: collapse; font-size: 14px;">${rows}</table>
        <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;" />
        <p style="font-size: 12px; color: #888;">Sent from NAZR Resources (/resources)</p>
      </div>
    `,
  });

  if (result.ok) return NextResponse.json({ success: true }, { status: 200 });
  console.error("Resources request email failed", result.status, result.details);
  return NextResponse.json({ error: "Unable to send your request right now. Please try again." }, { status: 502 });
}
