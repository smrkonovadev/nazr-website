import { NextResponse } from "next/server";
import { escapeHtml, originReceiver, sendZeptoMail, SUPPORT_SENDER } from "@/lib/zeptomail";
import { validateContact, validateName } from "@/lib/validateContact";

interface ResourcesRequestPayload {
  name?: unknown;
  email?: unknown;
  org?: unknown;
  orgType?: unknown;
  resource?: unknown;
}

const MAX_FIELD = 200;

function asTrimmedString(value: unknown, maxLen = MAX_FIELD) {
  return typeof value === "string" ? value.trim().slice(0, maxLen) : "";
}

function row(label: string, value: string) {
  return `<tr><td style="padding:6px 14px 6px 0;color:#666;vertical-align:top;white-space:nowrap"><strong>${label}</strong></td><td style="padding:6px 0;color:#111">${escapeHtml(value)}</td></tr>`;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ResourcesRequestPayload;

    const name = asTrimmedString(body.name);
    const email = asTrimmedString(body.email);
    const org = asTrimmedString(body.org);
    const orgType = asTrimmedString(body.orgType);
    const resource = asTrimmedString(body.resource);

    const nameErr = validateName(name);
    if (nameErr) {
      return NextResponse.json({ error: nameErr }, { status: 400 });
    }

    const emailErr = validateContact(email);
    if (emailErr || !email.includes("@")) {
      return NextResponse.json({ error: "Please enter a valid work email address." }, { status: 400 });
    }

    if (!org || !orgType) {
      return NextResponse.json(
        { error: "Organisation name and type are required." },
        { status: 400 }
      );
    }

    const receiverEmail = originReceiver();

    const rows = [
      row("Full Name", name),
      row("Work Email", email),
      row("Organisation", org),
      row("Organisation Type", orgType),
      row("Resource of Interest", resource || "Not specified"),
    ].join("");

    const payload = {
      from: {
        address: SUPPORT_SENDER,
        name: "NAZR Website Resources",
      },
      to: [
        {
          email_address: {
            address: receiverEmail,
            name: "NAZR Origin Team",
          },
        },
      ],
      reply_to: [
        {
          address: email,
          name,
        },
      ],
      subject: `Resources Request: ${org} (${name})`,
      htmlbody: `
        <div style="font-family: Arial, sans-serif; max-width: 640px; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
          <h2 style="color: #E6007E; border-bottom: 2px solid #E6007E; padding-bottom: 8px;">New Organisation Resources Request</h2>
          <table style="border-collapse: collapse; font-size: 14px;">${rows}</table>
          <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;" />
          <p style="font-size: 12px; color: #888;">Sent from NAZR Resources (/resources #org-resources-form)</p>
        </div>
      `,
    };

    const result = await sendZeptoMail(payload);
    if (result.ok) {
      return NextResponse.json({ success: true, message: "Resources request sent successfully!" });
    }

    return NextResponse.json(
      { error: "Failed to send email via ZeptoMail.", details: result.details },
      { status: result.status }
    );
  } catch (error) {
    console.error("Error sending resources request email:", error);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
