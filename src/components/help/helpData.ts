// Copy and links for the Help page (Figma WebReDesign "HelpPage - Desktop", node 426:17669).
// [Bracketed] text is draft copy from Figma, waiting for the founders to approve each policy.

import { APP_STORE_URL, PLAY_STORE_URL, WHATSAPP_URL } from "@/components/app/redesign/links";

export { WHATSAPP_URL };

export const SUPPORT_EMAIL = "support@nazrco.in";
export const WHATSAPP_DISPLAY = "+91 72089 40212";
export const RESPONSE_TIME = "We reply within [24 hours], Mon to Sat, 10 am to 7:30 pm";

export const SHIPPING_POLICY_HREF = "/shipping";
export const RETURNS_POLICY_HREF = "/shipping#returns-policy";

// Section anchors, used by the quick actions, the category tiles and the footer. Names follow the SEO
// spec: the product pages link to /help#shipping.
export const SECTION = {
  track: "track-order",
  request: "raise-request",
  info: "shipping",
  faqs: "faq",
  contact: "contact",
} as const;

export function whatsappWith(text: string) {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
}

// The Raise a Request page (/help/request); "Check Request Status" opens its status card.
export const RAISE_REQUEST_HREF = "/help/request";
export const CHECK_REQUEST_HREF = "/help/request#check-status";

export type FaqLink = { label: string; href: string; external?: boolean };
export type FaqItem = { q: string; a: string; links?: FaqLink[] };
export type FaqTab = { label: string; items: FaqItem[] };

// Figma only writes the first answer. The others come from the live FAQ, app page and shipping
// policy copy; answers with nothing approved to draw on keep the Figma placeholder.
const PENDING = "[Final approved answer needed]";

export const FAQ_TABS: FaqTab[] = [
  {
    label: "Products",
    items: [
      {
        q: "What is On Me?",
        a: "On Me is a NAZR safety spray that clips onto your bag, so it stays within reach. [Final approved answer needed]",
      },
      { q: "How do I use On Me?", a: PENDING },
      {
        q: "What is Sip Check?",
        a: "Sip Check is a cover for your drink. It's a physical barrier, so nothing can be added to your drink while it's on.",
      },
      {
        q: "How does Sip Check work?",
        a: "It covers your drink so nothing can be added to it. Sip Check does not test for or detect substances, and it does not change colour.",
      },
      {
        q: "What is included in the NAZR 360° Bundle?",
        a: "The NAZR 360° Bundle brings two everyday essentials together: On Me and Sip Check.",
      },
      {
        q: "Can I carry On Me on a flight?",
        a: "Pepper sprays are not permitted in cabin baggage on Indian flights. Rules for checked-in luggage depend on the airport and airline security policies.",
      },
      {
        q: "Is it legal to carry On Me?",
        a: "Yes, On Me is legal to carry in India. It cannot be carried on flights.",
      },
      { q: "How long does On Me last, and does it expire?", a: PENDING },
    ],
  },
  {
    label: "The App",
    items: [
      {
        q: "Where can I download the NAZR app?",
        a: "The NAZR app is free on the App Store for iPhone and on Google Play for Android.",
        links: [
          { label: "App Store", href: APP_STORE_URL, external: true },
          { label: "Google Play", href: PLAY_STORE_URL, external: true },
        ],
      },
      {
        q: "How does the SOS feature work?",
        a: "Tap SOS or press volume 3 times. You get 5 seconds to cancel. Then your Trusted Circle gets an alert with your live location, your location keeps updating and audio records in the background.",
      },
      { q: "The app's SOS isn't working. What do I check?", a: PENDING },
    ],
  },
  {
    label: "Orders",
    items: [
      {
        q: "How can I track my order?",
        a: "Enter your order ID and the phone or email you used in \"Where's your NAZR order?\" above. You also get a tracking link once your order ships.",
      },
      {
        q: "How long does delivery take?",
        a: "Metro cities take 3 to 5 business days and other areas 5 to 10 business days. These are estimates and can vary with location and courier.",
      },
      {
        q: "Can I cancel my order? Until when?",
        a: `Orders can be cancelled only before dispatch. Email ${SUPPORT_EMAIL} within 24 hours of placing the order. A 10% deduction may apply to cover transaction and processing fees.`,
      },
      {
        q: "I bought on Amazon or Blinkit. How do I return it?",
        a: "Please raise returns on Amazon or Blinkit. Returns on this website only cover orders placed on the NAZR website.",
      },
    ],
  },
  {
    label: "Returns & Legal",
    items: [
      {
        q: "What is NAZR's return policy?",
        a: "Because these are personal safety products, we only accept returns for manufacturing defects, damage in transit, or wrong or missing items. Tell us within 48 hours of delivery, with photos or video.",
        links: [{ label: "Returns policy", href: RETURNS_POLICY_HREF }],
      },
      {
        q: "How can I request a refund?",
        a: "Raise a request above with your order ID and photos or video. Approved refunds go back to your original payment method.",
      },
      {
        q: "Where can I read the privacy policy?",
        a: "Our privacy policy explains what we collect and how we use it.",
        links: [{ label: "Privacy Policy", href: "/privacy-policy" }],
      },
    ],
  },
];
