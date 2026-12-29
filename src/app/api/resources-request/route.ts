import { NextResponse, after } from "next/server";
import { countSubmission, guardForm } from "@/lib/formGuard";
import { sendConfirmation } from "@/lib/leadEmails";
import { flagAlertFailed, readSource, readSubmissionId, saveLead } from "@/lib/leadSheet";
import { normaliseEmail } from "@/lib/validateContact";
import { escapeHtml, sendZeptoMail, SUPPORT_SENDER } from "@/lib/zeptomail";

// "Get Business Resources" requests from the Resources pop-up. Sent through ZeptoMail like the other site forms
// (it used Resend before, whose keys were never configured, so every request failed with a 503).
// Goes to RESOURCES_REQUEST_TO if set, otherwise admin@nazrco.in.

type Payload = {
  name?: unknown;
  email?: unknown;
  org?: unknown;
  orgType?: unknown;
  resource?: unknown;
  articleSlug?: unknown;
  category?: unknown;
  submissionId?: unknown;
  source?: unknown;
};

const FORM = "resources-request";
const MAX_PER_WINDOW = 5;
export const maxDuration = 45;

function clean(value: unknown, max = 200) {
  return typeof value === "string" ? value.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, max) : "";
}

function row(label: string, value: string) {
  return `<tr><td style="padding: 6px 12px 6px 0; color: #555;"><strong>${escapeHtml(label)}</strong></td><td style="padding: 6px 0; color: #111;">${escapeHtml(value)}</td></tr>`;
}

export async function POST(req: Request) {
  const refused = guardForm(req, FORM, MAX_PER_WINDOW);
  if (refused) return refused;

  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Please check your request and try again." }, { status: 400 });
  }

  const name = clean(body.name, 100);
  const email = normaliseEmail(clean(body.email, 254));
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

  countSubmission(req, FORM);

  // Saved first: the article only opens once the lead is in the Sheet.
  const submissionId = readSubmissionId(body.submissionId);
  const saved = await saveLead({
    kind: "b2b",
    submissionId,
    formId: FORM,
    source: readSource(body.source),
    contact: { name, email },
    // Asking for a resource isn't permission for marketing, so none is recorded.
    consents: [],
    lead: { priority: "Normal", name, organisation: org, category: orgType, email, interests: resource, case_study_id: articleSlug },
  });
  if (!saved) return NextResponse.json({ error: "We couldn't save your request. Please try again in a few minutes." }, { status: 503 });
  if (saved.duplicate) return NextResponse.json({ success: true });

  const receiver = (process.env.RESOURCES_REQUEST_TO || "").trim() || "admin@nazrco.in";
  const rows = [
    row("Full name", name),
    row("Work email", email),
    row("Organisation", org),
    row("Organisation type", orgType),
    row("Resource of interest", resource),
    articleSlug ? row("Article", `https://www.nazrco.in/resources/${articleSlug}`) : "",
    category ? row("Category", category) : "",
    row("Lead ID (B2B Leads tab)", submissionId),
  ].join("");

  const payload = {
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
  };

  // Emails go out after the visitor has their answer. The lead is already safe if they fail.
  after(async () => {
    const [alert] = await Promise.all([sendZeptoMail(payload), sendConfirmation(email, "resources")]);
    if (!alert.ok) await flagAlertFailed(submissionId);
  });
  return NextResponse.json({ success: true });
}
