// The exact permission wording visitors agree to. The version and text are saved with every permission in
// the leads Sheet, so change NOTICE_VERSION whenever any text here changes. The shop shows emailMarketing and
// whatsappMarketing as well: keep shopify-theme/nazr-join.liquid, and the copy of it in the Shopify theme, the same.

export const NOTICE_VERSION = "2026-12-30";

export const NOTICES = {
  emailMarketing: "Yes, email me about NAZR drops, events and offers. I can unsubscribe any time.",
  whatsappMarketing: "Yes, message me on WhatsApp about NAZR drops, events and offers. I can opt out any time.",
  // The homepage pop-up. Permission is still saved only for the email or number they typed.
  joinMarketing: "Yes, contact me by email or WhatsApp about NAZR drops, events and offers. I can opt out any time.",
  enquiryContact: "I agree to NAZR contacting me about my enquiry.",
  enquiryWhatsapp: "Contact me on WhatsApp",
} as const;
