import { NextResponse } from "next/server";
import { countSubmission, guardForm } from "@/lib/formGuard";
import { validateContact } from "@/lib/validateContact";
import { escapeHtml, sendZeptoMail, supportReceiver, SUPPORT_SENDER } from "@/lib/zeptomail";

const FORM = "support";
const MAX_PER_WINDOW = 10;
const MAX_NAME = 100;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 5000;

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function bad(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(req: Request) {
  const refused = guardForm(req, FORM, MAX_PER_WINDOW);
  if (refused) return refused;

  let body: { name?: unknown; email?: unknown; message?: unknown } | null;
  try {
    body = await req.json();
  } catch {
    return bad("Please check your message and try again.");
  }

  // The name goes into the subject line, so control characters (such as line breaks) are removed.
  const name = text(body?.name).replace(/[\u0000-\u001F\u007F]/g, " ");
  const email = text(body?.email);
  const message = text(body?.message);

  if (!name || !email || !message) return bad("Name, email, and message are required.");
  if (name.length > MAX_NAME) return bad("Please use a shorter name.");
  if (email.length > MAX_EMAIL || !email.includes("@") || validateContact(email)) {
    return bad("Please enter a valid email, like name@gmail.com.");
  }
  if (message.length > MAX_MESSAGE) return bad(`Please keep your message under ${MAX_MESSAGE} characters.`);

  countSubmission(req, FORM);

  const result = await sendZeptoMail({
    from: { address: SUPPORT_SENDER, name: "NAZR Website Support" },
    to: [{ email_address: { address: supportReceiver(), name: "NAZR Support Team" } }],
    reply_to: [{ address: email, name }],
    subject: `New Support Request from ${name}`,
    htmlbody: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
        <h2 style="color: #F80090; border-bottom: 2px solid #F80090; padding-bottom: 8px;">New Support Form Submission</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
        <p><strong>Message:</strong></p>
        <div style="background-color: #f9f9f9; padding: 12px; border-left: 4px solid #F80090; white-space: pre-wrap;">${escapeHtml(message)}</div>
        <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;" />
        <p style="font-size: 12px; color: #888;">Sent from NAZR Website Support Page</p>
      </div>
    `,
  });

  if (!result.ok) return bad("We couldn't send your message. Please try again.", 502);
  return NextResponse.json({ success: true, message: "Email sent successfully!" });
}
