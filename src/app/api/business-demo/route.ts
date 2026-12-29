import { NextResponse, after } from "next/server";
import { countSubmission, guardForm } from "@/lib/formGuard";
import { sendConfirmation } from "@/lib/leadEmails";
import { flagAlertFailed, readSource, readSubmissionId, saveLead, type Consent } from "@/lib/leadSheet";
import { normaliseEmail, normalisePhone } from "@/lib/validateContact";
import { escapeHtml, partnersReceiver, sendZeptoMail, SUPPORT_SENDER } from "@/lib/zeptomail";
import { INTEREST_OPTIONS, MAX_FIELD, MAX_NOTES, validateBookDemo } from "@/components/Business/bookDemoData";

interface BusinessDemoPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  whatsappOptIn?: unknown;
  orgName?: unknown;
  orgType?: unknown;
  city?: unknown;
  peopleCount?: unknown;
  timeframe?: unknown;
  interests?: unknown;
  message?: unknown;
  submissionId?: unknown;
  source?: unknown;
}

const FORM = "business-demo";
const MAX_PER_WINDOW = 5;
export const maxDuration = 45;

function asTrimmedString(value: unknown, maxLen = MAX_FIELD) {
  return typeof value === "string" ? value.trim().slice(0, maxLen) : "";
}

const PARTNERS_EMAIL = "partners@nazrco.in";

/** Requests that want to start soon should be answered first. */
function priorityFor(timeframe: string) {
  if (timeframe === "Immediately" || timeframe === "Within 1 month") return "High";
  return timeframe === "Within 3 months" ? "Medium" : "Normal";
}

function row(label: string, value: string) {
  return `<tr><td style="padding:6px 14px 6px 0;color:#666;vertical-align:top;white-space:nowrap"><strong>${label}</strong></td><td style="padding:6px 0;color:#111">${escapeHtml(value)}</td></tr>`;
}

export async function POST(req: Request) {
  const refused = guardForm(req, FORM, MAX_PER_WINDOW);
  if (refused) return refused;

  try {
    const body = (await req.json()) as BusinessDemoPayload;

    const name = asTrimmedString(body.name);
    const email = normaliseEmail(asTrimmedString(body.email));
    const phone = asTrimmedString(body.phone);
    const whatsappOptIn = body.whatsappOptIn === true;
    const orgName = asTrimmedString(body.orgName);
    const orgType = asTrimmedString(body.orgType);
    const city = asTrimmedString(body.city);
    const peopleCount = asTrimmedString(body.peopleCount);
    const timeframe = asTrimmedString(body.timeframe);
    const chosen: unknown[] = Array.isArray(body.interests) ? body.interests : [];
    const interests = INTEREST_OPTIONS.map((option) => option.label).filter((label) => chosen.includes(label));
    const message = asTrimmedString(body.message, MAX_NOTES);

    const problem = validateBookDemo({ name, email, phone, orgName, orgType, city, peopleCount, timeframe });
    if (problem) {
      return NextResponse.json({ error: problem.message }, { status: 400 });
    }

    countSubmission(req, FORM);

    // Saved first: the visitor is only told it worked once the lead is in the Sheet.
    const submissionId = readSubmissionId(body.submissionId);
    const phoneNumber = normalisePhone(phone);
    const priority = priorityFor(timeframe);
    const consents: Consent[] = [
      { channel: "email", address: email, purpose: "enquiry", notice: "enquiryContact" },
      { channel: "phone", address: phoneNumber, purpose: "enquiry", notice: "enquiryContact" },
    ];
    if (whatsappOptIn) {
      consents.push({ channel: "whatsapp", address: phoneNumber, purpose: "enquiry", notice: "enquiryWhatsapp" });
    }
    const saved = await saveLead({
      kind: "b2b",
      submissionId,
      formId: FORM,
      source: readSource(body.source),
      contact: { name, email, phone: phoneNumber },
      consents,
      lead: {
        priority,
        name,
        organisation: orgName,
        category: orgType,
        email,
        phone: phoneNumber,
        whatsapp_ok: whatsappOptIn ? "yes" : "no",
        city,
        headcount: peopleCount,
        timeframe,
        interests: interests.join(", "),
        enquiry: message,
      },
    });
    if (!saved) {
      return NextResponse.json(
        { error: `We couldn't save your request. Please try again, or email ${PARTNERS_EMAIL}.` },
        { status: 503 }
      );
    }
    // A retry of a request that is already saved: the team has been told about it.
    if (saved.duplicate) return NextResponse.json({ success: true });

    const receiverEmail = partnersReceiver();

    const rows = [
      row("Priority", priority),
      row("Full Name", name),
      row("Work Email", email),
      row("Phone", `${phone} (WhatsApp: ${whatsappOptIn ? "Yes" : "No"})`),
      row("Organisation", orgName),
      row("Organisation Type", orgType),
      row("City", city),
      row("Headcount / People", peopleCount || "Not specified"),
      row("Target Timeframe", timeframe || "Not specified"),
      row("Interests", interests.length > 0 ? interests.join(", ") : "Not specified"),
      row("Lead ID (B2B Leads tab)", submissionId),
    ].join("");

    const notesHtml = escapeHtml(message || "No additional notes").replace(/\n/g, "<br />");

    const payload = {
      from: {
        address: SUPPORT_SENDER,
        name: "NAZR Website Partnerships",
      },
      to: [
        {
          email_address: {
            address: receiverEmail,
            name: "NAZR Partnerships",
          },
        },
      ],
      reply_to: [
        {
          address: email,
          name,
        },
      ],
      subject: `Business Demo Request: ${orgName} (${name})`.replace(/[\u0000-\u001F\u007F]/g, " "),
      htmlbody: `
        <div style="font-family: Arial, sans-serif; max-width: 640px; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
          <h2 style="color: #EC008C; border-bottom: 2px solid #EC008C; padding-bottom: 8px;">New Book a Demo Request</h2>
          <table style="border-collapse: collapse; font-size: 14px; margin-bottom: 16px;">${rows}</table>
          <p style="margin: 0 0 6px;"><strong>Notes:</strong></p>
          <div style="background-color: #f9f9f9; padding: 12px; border-left: 4px solid #EC008C; font-size: 14px; color: #111;">${notesHtml}</div>
          <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;" />
          <p style="font-size: 12px; color: #888;">Sent from NAZR For Businesses (/business #book-demo)</p>
        </div>
      `,
    };

    // Emails go out after the visitor has their answer. The lead is already safe if they fail.
    after(async () => {
      const [alert] = await Promise.all([sendZeptoMail(payload), sendConfirmation(email, "business")]);
      if (!alert.ok) await flagAlertFailed(submissionId);
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error saving business demo request:", error instanceof Error ? error.name : "unknown");
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
