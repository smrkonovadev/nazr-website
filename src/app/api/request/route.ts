import { NextResponse } from "next/server";
import { randomInt } from "node:crypto";
import { countSubmission, guardForm } from "@/lib/formGuard";
import { escapeHtml, sendZeptoMail, supportReceiver, SUPPORT_SENDER } from "@/lib/zeptomail";
import { validateContact } from "@/lib/validateContact";
import {
  DELIVERY_ISSUES,
  ISSUES,
  MAX_PHOTOS,
  MAX_UPLOAD_BYTES,
  OUTCOMES,
  PHOTO_ISSUES,
  TICKET_RE,
  issueLabel,
  type IssueId,
} from "@/components/help/request/requestData";

// Raise a Request (/help/request). There is no ticket database: each request, and each later
// update, is emailed to the support inbox with its ticket ID and attachments, and the team
// replies to the customer from there.

const FORM = "request";
const MAX_PER_WINDOW = 10;
const MAX_TEXT = 2000;
// Multipart overhead on top of the files themselves.
const MAX_BODY_BYTES = MAX_UPLOAD_BYTES + 256 * 1024;

type Attachment = { name: string; mime_type: string; content: string };

function text(fd: FormData, key: string) {
  const value = fd.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function files(fd: FormData, key: string) {
  return fd.getAll(key).filter((v): v is File => typeof v !== "string" && v.size > 0);
}

async function toAttachment(file: File, name: string): Promise<Attachment> {
  return { name, mime_type: file.type || "application/octet-stream", content: Buffer.from(await file.arrayBuffer()).toString("base64") };
}

function extension(file: File) {
  const match = /\.([a-z0-9]{2,5})$/i.exec(file.name);
  return match ? match[1].toLowerCase() : file.type.split("/")[1] || "bin";
}

function row(label: string, value: string) {
  return `<tr><td style="padding:6px 12px 6px 0;color:#666;vertical-align:top;white-space:nowrap">${label}</td><td style="padding:6px 0;color:#111">${value}</td></tr>`;
}

function emailBody(title: string, rows: string, note: string) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 640px; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
      <h2 style="color: #E6007E; border-bottom: 2px solid #E6007E; padding-bottom: 8px;">${title}</h2>
      <table style="border-collapse: collapse; font-size: 14px;">${rows}</table>
      <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;" />
      <p style="font-size: 12px; color: #888;">${note}</p>
    </div>
  `;
}

function replyTo(contact: string, name: string) {
  return contact.includes("@") ? [{ address: contact, name }] : undefined;
}

function bad(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(req: Request) {
  const refused = guardForm(req, FORM, MAX_PER_WINDOW);
  if (refused) return refused;

  const length = Number(req.headers.get("content-length") || 0);
  if (length > MAX_BODY_BYTES) return bad("Files are too large. Please keep uploads under 4 MB in total.", 413);

  let fd: FormData;
  try {
    fd = await req.formData();
  } catch {
    return bad("Could not read the request.");
  }

  const kind = text(fd, "kind");
  return kind === "update" ? handleUpdate(req, fd) : handleNew(req, fd);
}

async function handleNew(req: Request, fd: FormData) {
  const issue = text(fd, "issue") as IssueId;
  const platform = text(fd, "platform");
  const orderId = text(fd, "orderId");
  const contact = text(fd, "contact");
  const outcome = text(fd, "outcome");
  const description = text(fd, "description");

  if (!ISSUES.some((i) => i.id === issue)) return bad("Please pick what happened.");
  if (platform !== "website") return bad("Orders from Amazon or Blinkit are handled on that platform.");
  if (!orderId || orderId.length > 64) return bad("Please enter your order ID.");
  const contactError = validateContact(contact);
  if (contactError) return bad(contactError);

  const delivery = DELIVERY_ISSUES.includes(issue);
  const outcomes: readonly string[] = delivery ? OUTCOMES.delivery : OUTCOMES.product;
  if (!outcomes.includes(outcome)) return bad("Please choose what you would like.");
  if (description.length > MAX_TEXT) return bad("Please keep the description under 2000 characters.");

  const photos = files(fd, "photos");
  const video = files(fd, "video")[0];
  if (photos.length > MAX_PHOTOS) return bad(`Please add up to ${MAX_PHOTOS} photos.`);
  if (photos.some((f) => !f.type.startsWith("image/"))) return bad("Photos must be JPG or PNG images.");
  if (video && !video.type.startsWith("video/")) return bad("The video file isn't a video.");
  if (delivery && video) return bad("Videos aren't needed for delivery issues.");
  if (PHOTO_ISSUES.includes(issue) && photos.length === 0) return bad("Please add at least one photo.");
  const total = photos.reduce((sum, f) => sum + f.size, 0) + (video?.size ?? 0);
  if (total > MAX_UPLOAD_BYTES) return bad("Files are too large. Please keep uploads under 4 MB in total.", 413);

  countSubmission(req, FORM);

  const ticket = `NZR-${randomInt(10000, 100000)}`;
  const raisedAt = new Date();
  const label = issueLabel(issue);

  const attachments = await Promise.all([
    ...photos.map((f, i) => toAttachment(f, `${ticket}-${delivery ? "screenshot" : "photo"}-${i + 1}.${extension(f)}`)),
    ...(video ? [toAttachment(video, `${ticket}-video.${extension(video)}`)] : []),
  ]);

  const rows = [
    row("Ticket", `<strong>${ticket}</strong>`),
    row("What happened", escapeHtml(label)),
    row("Order ID", escapeHtml(orderId)),
    row("Phone or email", escapeHtml(contact)),
    row("Bought on", "NAZR website"),
    row("Would like", escapeHtml(outcome)),
    row("Description", description ? `<span style="white-space:pre-wrap">${escapeHtml(description)}</span>` : "<em>None</em>"),
    row("Attachments", attachments.length ? `${attachments.length} file(s) attached` : "<em>None</em>"),
    row("Raised", raisedAt.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })),
  ].join("");

  const result = await sendZeptoMail({
    from: { address: SUPPORT_SENDER, name: "NAZR Raise a Request" },
    to: [{ email_address: { address: supportReceiver(), name: "NAZR Support Team" } }],
    ...(replyTo(contact, contact) ? { reply_to: replyTo(contact, contact) } : {}),
    subject: `[${ticket}] ${label} · Order ${orderId}`,
    htmlbody: emailBody(
      `New request ${ticket}`,
      rows,
      "Sent from the Raise a Request form on the NAZR website. The customer was told we reply within 24 hours; please reply to them by email or WhatsApp with the ticket ID.",
    ),
    ...(attachments.length ? { attachments } : {}),
  });

  if (!result.ok) return bad("We couldn't send your request. Please try again.", 502);
  return NextResponse.json({ ticket, raisedAt: raisedAt.toISOString() });
}

async function handleUpdate(req: Request, fd: FormData) {
  const ticket = text(fd, "ticket").toUpperCase();
  const contact = text(fd, "contact");
  const message = text(fd, "message");

  if (!TICKET_RE.test(ticket)) return bad("That ticket ID doesn't look right.");
  if (!message && files(fd, "photos").length === 0) return bad("Please write an update or attach a photo.");
  if (message.length > MAX_TEXT) return bad("Please keep the update under 2000 characters.");
  if (contact && validateContact(contact)) return bad("The contact on this ticket doesn't look right.");

  const photos = files(fd, "photos");
  if (photos.length > MAX_PHOTOS) return bad(`Please attach up to ${MAX_PHOTOS} photos.`);
  if (photos.some((f) => !f.type.startsWith("image/"))) return bad("Photos must be JPG or PNG images.");
  if (photos.reduce((sum, f) => sum + f.size, 0) > MAX_UPLOAD_BYTES) return bad("Photos are too large. Please keep them under 4 MB in total.", 413);

  countSubmission(req, FORM);

  const attachments = await Promise.all(photos.map((f, i) => toAttachment(f, `${ticket}-update-${i + 1}.${extension(f)}`)));
  const rows = [
    row("Ticket", `<strong>${ticket}</strong>`),
    ...(contact ? [row("Phone or email", escapeHtml(contact))] : []),
    row("Update", message ? `<span style="white-space:pre-wrap">${escapeHtml(message)}</span>` : "<em>Photo only</em>"),
    row("Attachments", attachments.length ? `${attachments.length} file(s) attached` : "<em>None</em>"),
  ].join("");

  const result = await sendZeptoMail({
    from: { address: SUPPORT_SENDER, name: "NAZR Raise a Request" },
    to: [{ email_address: { address: supportReceiver(), name: "NAZR Support Team" } }],
    ...(contact && replyTo(contact, contact) ? { reply_to: replyTo(contact, contact) } : {}),
    subject: `[${ticket}] Customer update`,
    htmlbody: emailBody(`Update on ${ticket}`, rows, "Sent from the request tracker on the NAZR website."),
    ...(attachments.length ? { attachments } : {}),
  });

  if (!result.ok) return bad("We couldn't send your update. Please try again.", 502);
  return NextResponse.json({ ok: true });
}
