import { NextResponse, after } from "next/server";
import { countSubmission, guardForm } from "@/lib/formGuard";
import { sendConfirmation } from "@/lib/leadEmails";
import { readSource, readSubmissionId, saveLead } from "@/lib/leadSheet";
import { contactKind, normaliseEmail, normalisePhone, validateContact } from "@/lib/validateContact";

// The footer sign-up and the homepage pop-up: one email or WhatsApp number, with permission for that channel.

const FORM = "join";
// Room for several people on one campus or office network.
const MAX_PER_WINDOW = 20;
export const maxDuration = 45;

function bad(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(req: Request) {
  const refused = guardForm(req, FORM, MAX_PER_WINDOW);
  if (refused) return refused;

  let body: Record<string, unknown> | null;
  try {
    body = await req.json();
  } catch {
    return bad("Please check your details and try again.");
  }

  const contact = typeof body?.contact === "string" ? body.contact.trim().slice(0, 254) : "";
  const contactError = validateContact(contact);
  if (contactError) return bad(contactError);
  if (body?.consent !== true) return bad("Please tick the box so we can message you.");

  countSubmission(req, FORM);

  const isEmail = contactKind(contact) === "email";
  const address = isEmail ? normaliseEmail(contact) : normalisePhone(contact);
  const saved = await saveLead({
    kind: "b2c",
    submissionId: readSubmissionId(body?.submissionId),
    formId: body?.form === "homepage-popup" ? "homepage-popup" : "footer",
    source: readSource(body?.source),
    interest: "Drops and events",
    contact: isEmail ? { email: address } : { phone: address },
    consents: [
      {
        channel: isEmail ? "email" : "whatsapp",
        address,
        purpose: "marketing",
        notice: isEmail ? "emailMarketing" : "whatsappMarketing",
      },
    ],
  });
  if (!saved) return bad("We couldn't add you right now. Please try again in a few minutes.", 503);

  // The reply is the same for someone already on the list, so it can't be used to look people up.
  if (isEmail && !saved.duplicate) after(() => sendConfirmation(address, "join"));
  return NextResponse.json({ success: true });
}
