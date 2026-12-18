import { NextResponse } from "next/server";

type Payload = { name?: unknown; email?: unknown; org?: unknown; orgType?: unknown; resource?: unknown; articleSlug?: unknown; category?: unknown };
const attempts = new Map<string, { count: number; until: number }>();
const MAX = 200;
function clean(value: unknown, max = MAX) { return typeof value === "string" ? value.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, max) : ""; }
function escapeHtml(value: string) { return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const current = attempts.get(ip);
  if (current && current.until > now && current.count >= 5) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  attempts.set(ip, current && current.until > now ? { count: current.count + 1, until: current.until } : { count: 1, until: now + 10 * 60 * 1000 });
  try {
    const body = (await req.json()) as Payload;
    const name = clean(body.name, 100); const email = clean(body.email, 254); const org = clean(body.org, 150);
    const orgType = clean(body.orgType, 80); const resource = clean(body.resource, 200);
    const articleSlug = clean(body.articleSlug, 120); const category = clean(body.category, 100);
    if (name.length < 2 || !/^[\p{L}][\p{L}\s.'-]*$/u.test(name)) return NextResponse.json({ error: "Please enter a valid full name." }, { status: 400 });
    if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(email)) return NextResponse.json({ error: "Please enter a valid work email address." }, { status: 400 });
    if (!org || !["College", "Company", "Institution"].includes(orgType) || !resource) return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
    if (articleSlug && !/^[a-z0-9-]+$/.test(articleSlug)) return NextResponse.json({ error: "Invalid article selection." }, { status: 400 });
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL;
    if (!apiKey || !from) return NextResponse.json({ error: "Email delivery is not configured. Please try again later." }, { status: 503 });
    const rows = [["Full name", name], ["Work email", email], ["Organisation", org], ["Organisation type", orgType], ["Resource of interest", resource], ["Article slug", articleSlug], ["Category", category]]
      .filter(([, value]) => value).map(([label, value]) => `<tr><th align="left">${escapeHtml(label)}</th><td>${escapeHtml(value)}</td></tr>`).join("");
    const sent = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" }, body: JSON.stringify({ from, to: [process.env.RESOURCES_REQUEST_TO || "admin@nazrco.in"], reply_to: email, subject: `Resources request: ${org} (${name})`, html: `<h2>New NAZR resources request</h2><table>${rows}</table>` }) });
    if (!sent.ok) { console.error("Resend resources request failed", sent.status); return NextResponse.json({ error: "Unable to send your request right now." }, { status: 502 }); }
    return NextResponse.json({ success: true }, { status: 200 });
  } catch { return NextResponse.json({ error: "Please check your request and try again." }, { status: 400 }); }
}
