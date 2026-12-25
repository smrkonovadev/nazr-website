// Copy and links for the Help page (Figma WebReDesign "HelpPage - Desktop", node 426:17669).
// Policy copy (shipping, returns, refunds) is the client's approved text; keep the FAQs below in line with HelpOrderInfo.tsx.

import { APP_STORE_URL, PLAY_STORE_URL, WHATSAPP_URL } from "@/components/app/redesign/links";

export { WHATSAPP_URL };

export const SUPPORT_EMAIL = "support@nazrco.in";
export const WHATSAPP_DISPLAY = "+91 72089 40212";
export const RESPONSE_TIME = "We reply within 24 hours, Mon to Sat, 10 am to 7:30 pm";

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

// Answers come from the live FAQ, app page, policy copy and, for On Me, its product page on shop.nazrco.in.

export const FAQ_TABS: FaqTab[] = [
  {
    label: "Products",
    items: [
      {
        q: "What is On Me?",
        a: "On Me is a personal safety spray that clips onto your bag or keys like a charm, so it stays within reach. It is compact, holds 45 ml and sprays up to 11 ft.",
      },
      {
        q: "How do I use On Me?",
        a: "Clip On Me to your bag or keys so it's always within reach. To use it, flip the cap, aim away from your face and press firmly. Each burst reaches up to 11 ft. Once you're safe, trigger SOS in the NAZR app so your Trusted Circle gets your live location.",
      },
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
      {
        q: "How long does On Me last, and does it expire?",
        a: "Yes, it expires. On Me lasts 12 months from the date of manufacture and gives 35 to 40 bursts. Store it in a cool, dry place, away from heat and direct sunlight, and keep it out of reach of children.",
      },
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
      {
        q: "The app's SOS isn't working. What do I check?",
        a: "Check that location and notification permissions are turned on for the NAZR app in your phone settings, and that you have added people to your Trusted Circle. If it still isn't working, message us on WhatsApp. If you are in danger, call 112.",
        links: [{ label: "WhatsApp us", href: WHATSAPP_URL, external: true }],
      },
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
        a: "Orders are dispatched within 1 to 2 working days. After dispatch, metro cities take 3 to 5 working days and other areas 5 to 8 working days. These are estimates and can vary with location and courier.",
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
        a: "Unopened products bought on the NAZR website can be returned if you raise a request within 7 days of delivery. Used or opened items can't be returned unless they're damaged, defective or wrong. Report damage within 48 hours of delivery, with photos or your unboxing video.",
        links: [{ label: "Returns policy", href: RETURNS_POLICY_HREF }],
      },
      {
        q: "How can I request a refund?",
        a: "Raise a request above with your order ID and photos or video. Approved refunds go back to your original payment method within 5 to 7 working days. COD orders are refunded by UPI or bank transfer.",
      },
      {
        q: "Where can I read the privacy policy?",
        a: "Our privacy policy explains what we collect and how we use it.",
        links: [{ label: "Privacy Policy", href: "/privacy-policy" }],
      },
    ],
  },
];
