import type { Metadata } from "next";
import { Header } from "@/components/ui/Header";
import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { HelpSafetyStrip } from "@/components/help/HelpPolicies";
import { HelpCentre } from "@/components/help/HelpCentre";
import { SUPPORT_EMAIL, WHATSAPP_DISPLAY } from "@/components/help/helpData";
import { JsonLd } from "@/components/seo/JsonLd";
import { DEFAULT_OG_IMAGE, ORGANIZATION_ID, SITE_URL, breadcrumbList } from "@/lib/seo";

// Search settings from the SEO dev spec (10. Help). No visible copy changes here. The spec's description
// ends "Support Mon to Sat, 10 am to 7:30 pm."; that sentence is left out until the support hours are
// confirmed (the product pages say 24/7), and so is hoursAvailable in the schema.
const TITLE = "NAZR Help Centre: Order Tracking, Returns and FAQs";
const DESCRIPTION =
  "Track your NAZR order, raise a return or replacement, and get answers about On Me, Sip Check and the NAZR app.";
const OG_TITLE = "How can we help you? NAZR Help Centre";

// WebPage + support contact + breadcrumb. The phone and email are the ones shown on the page.
// FAQPage waits until the FAQ answers are approved.
const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: "NAZR Help Centre",
      url: `${SITE_URL}/help`,
      inLanguage: "en-IN",
      about: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "NAZR",
      url: `${SITE_URL}/`,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: WHATSAPP_DISPLAY.replace(/\s+/g, " "),
        email: SUPPORT_EMAIL,
        areaServed: "IN",
        availableLanguage: ["English"],
      },
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: "Help", path: "/help" },
    ]),
  ],
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/help",
  },
  robots: { index: true, follow: true },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: OG_TITLE,
    description: DESCRIPTION,
    url: "https://www.nazrco.in/help",
    siteName: "NAZR",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: DESCRIPTION,
  },
};

// Figma WebReDesign "HelpPage - Desktop" (node 426:17669). The footer comes from the root layout.
export default function HelpPage() {
  return (
    <main className="flex flex-col min-h-screen w-full bg-[#111111]">
      <JsonLd data={SCHEMA} />
      <DesktopScaler bgColor="#111111">
        <HelpSafetyStrip />
        <Header />
        <HelpCentre />
      </DesktopScaler>
    </main>
  );
}
