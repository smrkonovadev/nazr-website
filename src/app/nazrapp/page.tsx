import type { Metadata } from "next";
import { Header } from "@/components/ui/Header";

import { AppHero } from "@/components/app/redesign/AppHero";
import { AppHowSos } from "@/components/app/redesign/AppHowSos";
import { AppCtaBand, AppShieldMode } from "@/components/app/redesign/AppShieldMode";
import { AppFollowHerDay } from "@/components/app/redesign/AppFollowHerDay";
import { AppFaq } from "@/components/app/redesign/AppFaq";
import { AppPlanTonight } from "@/components/app/redesign/AppPlanTonight";
import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { JsonLd } from "@/components/seo/JsonLd";
import { ORGANIZATION_ID, SITE_URL, STORE_LINKS, breadcrumbList } from "@/lib/seo";

const TITLE = "NAZR App: Women's Safety SOS App with Live Location";
const DESCRIPTION =
  "Send an SOS with your live location to your Trusted Circle on WhatsApp in one tap. Shield Mode checks in on every trip. On iOS and Android.";
const OG_TITLE = "Safety, just a tap away: the NAZR app";
const OG_IMAGE = { url: "/og/app.jpg", width: 1200, height: 630, alt: "The NAZR women's safety app on a phone" };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "women safety app",
    "SOS app India",
    "live location sharing app",
    "emergency alert app",
    "safety app for night travel",
    "NAZR app",
  ],
  alternates: {
    canonical: "/nazrapp",
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: OG_TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/nazrapp`,
    siteName: "NAZR",
    locale: "en_IN",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

// The price stays "0" only while the app is free. FAQPage schema waits for the approved FAQ answers.
const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MobileApplication",
      name: "NAZR",
      alternateName: "NAZR App",
      description:
        "A women's safety app from NAZR. One tap sends an SOS with your live location to your Trusted Circle on WhatsApp, with SMS as backup. Shield Mode checks in on every trip, and verified helplines are built in.",
      url: `${SITE_URL}/nazrapp`,
      operatingSystem: "Android, iOS",
      applicationCategory: "LifestyleApplication",
      featureList: [
        "SOS with live location",
        "Trusted Circle alerts on WhatsApp and SMS",
        "Shield Mode trip check-ins",
        "Audio recording during SOS",
        "Verified helpline directory",
      ],
      publisher: { "@type": "Organization", "@id": ORGANIZATION_ID, name: "NAZR", url: `${SITE_URL}/` },
      sameAs: [STORE_LINKS.appStore, STORE_LINKS.googlePlay],
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: "The App", path: "/nazrapp" },
    ]),
  ],
};

// Figma WebReDesign "Desktop - 3" (node 32:121). The footer comes from the root layout.
export default function NazrAppPage() {
  return (
    <main className="btn-type flex flex-col min-h-screen w-full bg-[#111111]">
      <JsonLd data={SCHEMA} />
      <DesktopScaler bgColor="#111111">
        <Header />
        <AppHero />
        <AppHowSos />
        <AppCtaBand />
        <AppShieldMode />
        <AppFollowHerDay />
        <AppFaq />
        <AppPlanTonight />
      </DesktopScaler>
    </main>
  );
}
