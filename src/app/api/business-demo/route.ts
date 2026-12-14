import { NextResponse } from "next/server";
import { escapeHtml, partnersReceiver, sendZeptoMail, SUPPORT_SENDER } from "@/lib/zeptomail";
import { validateContact, validateName } from "@/lib/validateContact";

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
}

const MAX_FIELD = 200;
const MAX_NOTES = 2000;

function asTrimmedString(value: unknown, maxLen = MAX_FIELD) {
  return typeof value === "string" ? value.trim().slice(0, maxLen) : "";
}

function row(label: string, value: string) {
  return `<tr><td style="padding:6px 14px 6px 0;color:#666;vertical-align:top;white-space:nowrap"><strong>${label}</strong></td><td style="padding:6px 0;color:#111">${escapeHtml(value)}</td></tr>`;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as BusinessDemoPayload;

    const name = asTrimmedString(body.name);
    const email = asTrimmedString(body.email);
    const phone = asTrimmedString(body.phone);
    const whatsappOptIn = Boolean(body.whatsappOptIn);
    const orgName = asTrimmedString(body.orgName);
    const orgType = asTrimmedString(body.orgType);
    const city = asTrimmedString(body.city);
    const peopleCount = asTrimmedString(body.peopleCount);
    const timeframe = asTrimmedString(body.timeframe);
    const interests = Array.isArray(body.interests)
      ? body.interests
          .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
          .map((item) => item.trim().slice(0, 80))
      : [];
    const message = asTrimmedString(body.message, MAX_NOTES);

    const nameErr = validateName(name);
    if (nameErr) {
      return NextResponse.json({ error: nameErr }, { status: 400 });
    }

    const emailErr = validateContact(email);
    if (emailErr || !email.includes("@")) {
      return NextResponse.json({ error: "Please enter a valid work email address." }, { status: 400 });
    }

    const phoneErr = validateContact(phone);
    if (phoneErr) {
      return NextResponse.json({ error: phoneErr }, { status: 400 });
    }

    if (!orgName || !orgType) {
      return NextResponse.json(
        { error: "Organisation name and type are required." },
        { status: 400 }
      );
    }

    const receiverEmail = partnersReceiver();

    const rows = [
      row("Full Name", name),
      row("Work Email", email),
      row("Phone", `${phone} (WhatsApp: ${whatsappOptIn ? "Yes" : "No"})`),
      row("Organisation", orgName),
      row("Organisation Type", orgType),
      row("City", city || "Not specified"),
      row("Headcount / People", peopleCount || "Not specified"),
      row("Target Timeframe", timeframe || "Not specified"),
      row("Interests", interests.length > 0 ? interests.join(", ") : "Not specified"),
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
      subject: `Business Demo Request: ${orgName} (${name})`,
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

    const result = await sendZeptoMail(payload);
    if (result.ok) {
      return NextResponse.json({ success: true, message: "Demo request sent successfully!" });
    }

    return NextResponse.json(
      { error: "Failed to send email via ZeptoMail.", details: result.details },
      { status: result.status }
    );
  } catch (error) {
    console.error("Error sending business demo email:", error);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
