import { partnersReceiver, sendZeptoMail, supportReceiver, SUPPORT_SENDER } from "@/lib/zeptomail";

// Confirmations to the person who filled in a form. They never repeat what was typed in: anyone can enter
// someone else's address, and must not be able to send them a message through us.

const CONFIRMATIONS = {
  join: {
    subject: "You're on the NAZR list",
    title: "You're in.",
    lines: [
      "Thanks for joining NAZR. We'll email you about drops, events and offers.",
      "Didn't sign up, or want to stop? Just reply to this email and we'll take you off the list.",
    ],
  },
  business: {
    subject: "We've got your NAZR demo request",
    title: "Thank you for your request.",
    lines: [
      "Our partnerships team will review your details and get back to you within 2 to 5 working days.",
      "Want to add something? Just reply to this email.",
    ],
  },
  resources: {
    subject: "We've got your NAZR resources request",
    title: "Thank you for your request.",
    lines: [
      "Our team has your request for NAZR safety resources and will reply to this address.",
      "Want to add something? Just reply to this email.",
    ],
  },
} as const;

export async function sendConfirmation(email: string, kind: keyof typeof CONFIRMATIONS) {
  const { subject, title, lines } = CONFIRMATIONS[kind];
  const result = await sendZeptoMail({
    from: { address: SUPPORT_SENDER, name: "NAZR" },
    to: [{ email_address: { address: email } }],
    reply_to: [{ address: kind === "business" ? partnersReceiver() : supportReceiver(), name: "NAZR" }],
    subject,
    htmlbody: `
      <div style="font-family: Arial, sans-serif; max-width: 560px; padding: 24px; color: #111;">
        <h2 style="color: #EC008C; margin: 0 0 12px;">${title}</h2>
        ${lines.map((line) => `<p style="font-size: 15px; line-height: 1.6; margin: 0 0 12px;">${line}</p>`).join("")}
        <p style="font-size: 12px; color: #888; margin: 24px 0 0;">NAZR, by Lumina Hospitality Private Limited, Powai, Mumbai</p>
      </div>
    `,
  });
  if (!result.ok) console.error(`Confirmation email (${kind}) was not sent.`);
}
