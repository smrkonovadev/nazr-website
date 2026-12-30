import { NextResponse } from "next/server";
import { countSubmission, guardForm } from "@/lib/formGuard";
import { giveawayEnded } from "@/lib/giveaway";

// Giveaway entries are saved to a private Google Sheet through an Apps Script web app, whose address
// comes only from GIVEAWAY_SHEET_WEBHOOK_URL. Entries are never written to a file, and no route returns
// them: the team reads them in the Sheet.

const FORM = "giveaway";
// Higher than the other forms: entrants at an event often share one Wi-Fi address.
const MAX_PER_WINDOW = 30;
const SHEET_TIMEOUT_MS = 20_000;

// Identifiers already entered, mapped to their ticket. Each server instance only knows its own.
const entered = new Map<string, string>();

function text(value: unknown, max = 200) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** Stops Sheets from running text that starts like a formula. The leading ' isn't shown in the cell. */
function cell(value: string) {
  return /^[=+\-@]/.test(value) ? `'${value}` : value;
}

async function saveToSheet(webhookUrl: string, entry: Record<string, string>) {
  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(entry),
      redirect: "follow",
      signal: AbortSignal.timeout(SHEET_TIMEOUT_MS),
    });
    if (!res.ok) console.error(`Giveaway: the Sheet replied ${res.status}.`);
    return res.ok;
  } catch (err) {
    console.error(`Giveaway: could not reach the Sheet (${err instanceof Error ? err.name : "unknown error"}).`);
    return false;
  }
}

export async function POST(req: Request) {
  const refused = guardForm(req, FORM, MAX_PER_WINDOW);
  if (refused) return refused;
  if (giveawayEnded()) return NextResponse.json({ error: "This giveaway has ended." }, { status: 410 });

  let body: Record<string, unknown> | null;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Please check your entry and try again." }, { status: 400 });
  }

  const name = text(body?.name, 100);
  const phone = text(body?.phone, 20);
  const instagramUsername = text(body?.instagramUsername, 60).replace(/^@/, "");
  const linkedinUrl = text(body?.linkedinUrl, 300);
  const appAccount = text(body?.appAccount) || phone;
  const completedSteps = Boolean(body?.completedSteps);
  const marketingConsent = body?.marketingConsent === true;

  if (!name || !phone) {
    return NextResponse.json({ error: "Full name and mobile number are required." }, { status: 400 });
  }
  if (!/^\+?[\d\s\-().]+$/.test(phone) || phone.replace(/\D/g, "").length < 10) {
    return NextResponse.json({ error: "Please enter a valid 10-digit Indian mobile number." }, { status: 400 });
  }

  const webhookUrl = (process.env.GIVEAWAY_SHEET_WEBHOOK_URL || "").trim();
  if (!webhookUrl) {
    console.error("Giveaway: GIVEAWAY_SHEET_WEBHOOK_URL is not set, so the entry was not saved.");
    return NextResponse.json({ error: "Entries can't be saved right now. Please try again later." }, { status: 503 });
  }

  const ids = [`phone:${phone.replace(/\D/g, "").slice(-10)}`, `account:${appAccount.toLowerCase()}`];
  const existingTicket = ids.map((id) => entered.get(id)).find(Boolean);
  if (existingTicket) {
    return NextResponse.json(
      { error: "You have already submitted an entry with this phone number or account!", existingTicket },
      { status: 409 },
    );
  }

  countSubmission(req, FORM);

  const ticketId = `NAZR-${Math.floor(1000 + Math.random() * 9000)}`;
  const createdAt = new Date().toISOString();

  // Reserved before saving, so a double tap can't enter twice.
  ids.forEach((id) => entered.set(id, ticketId));

  const saved = await saveToSheet(webhookUrl, {
    ticketId,
    name: cell(name),
    phone: `'${phone}`,
    instagramUsername: instagramUsername ? `@${instagramUsername}` : "",
    linkedinUrl: cell(linkedinUrl),
    appAccount: cell(appAccount),
    completedSteps: completedSteps ? "YES" : "NO",
    marketingConsent: marketingConsent ? "YES" : "NO",
    createdAt,
    verified: completedSteps || instagramUsername ? "VERIFIED" : "PENDING",
  });

  if (!saved) {
    ids.forEach((id) => entered.delete(id));
    return NextResponse.json({ error: "We couldn't save your entry. Please try again." }, { status: 502 });
  }

  return NextResponse.json({
    success: true,
    ticketId,
    message: "Giveaway entry successfully registered!",
    entry: { id: ticketId, name, createdAt },
  });
}
