import type { Metadata } from "next";
import { Header } from "@/components/ui/Header";
import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { BusinessHero } from "@/components/Business/BusinessHero";
import { BusinessOffersSection } from "@/components/Business/BusinessOffersSection";
import { BusinessSafetyPlanSection } from "@/components/Business/BusinessSafetyPlanSection";
import { BusinessDashboardSection } from "@/components/Business/BusinessDashboardSection";
import { BusinessSafetyPartnerSection } from "@/components/Business/BusinessSafetyPartnerSection";
import { BusinessHowItWorksSection } from "@/components/Business/BusinessHowItWorksSection";
import { BusinessWhyDifferentSection } from "@/components/Business/BusinessWhyDifferentSection";
import { BusinessOnTheGroundSection } from "@/components/Business/BusinessOnTheGroundSection";
import { BusinessFaqSection } from "@/components/Business/BusinessFaqSection";
import { BusinessBookDemoSection } from "@/components/Business/BusinessBookDemoSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { DEFAULT_OG_IMAGE, ORGANIZATION_ID, SITE_URL, breadcrumbList } from "@/lib/seo";

// Search settings from the SEO dev spec (7. For Businesses). No visible copy changes here.
const TITLE = "Campus, Workplace and Venue Safety Programmes | NAZR";
const DESCRIPTION =
  "NAZR is a safety partner for colleges, workplaces, hotels, bars and events: safety products, a branded app, a partner dashboard and workshops. Book a demo.";
const OG_TITLE = "NAZR for organisations: one safety partner for everyone you look after";
const PAGE_URL = `${SITE_URL}/business`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/business",
  },
  robots: { index: true, follow: true },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: OG_TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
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

// Service + breadcrumb, as in the spec. No prices (the page shows none); FAQPage waits for approved answers.
const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "NAZR safety programmes for organisations",
      description:
        "Safety partner for colleges, workplaces, hotels, bars, events and gyms in India: safety products, a branded safety app, a partner dashboard, safety programmes and workshops.",
      url: PAGE_URL,
      provider: { "@type": "Organization", "@id": ORGANIZATION_ID, name: "NAZR", url: `${SITE_URL}/` },
      areaServed: { "@type": "Country", name: "India" },
      audience: {
        "@type": "Audience",
        audienceType:
          "Colleges and universities, corporates, hotels and hospitality, bars, clubs and venues, events and festivals, gyms and communities",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "What NAZR builds for organisations",
        itemListElement: [
          "Safety products and co-branded kits",
          "The NAZR App",
          "Institution layer and partner dashboard",
          "Safety programmes",
          "Workshops and sessions",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: "For Businesses", path: "/business" },
    ]),
  ],
};

export default function BusinessPage() {
  return (
    <main className="flex flex-col min-h-screen w-full bg-[#111111]">
      <JsonLd data={SCHEMA} />
      <DesktopScaler bgColor="#111111">
        <Header />
        <BusinessHero />
      </DesktopScaler>
      <DesktopScaler bgColor="#F5F5F5">
        <BusinessOffersSection />
      </DesktopScaler>
      <DesktopScaler bgColor="#111111">
        <BusinessSafetyPlanSection />
      </DesktopScaler>
      <DesktopScaler bgColor="#F5F5F5">
        <BusinessDashboardSection />
      </DesktopScaler>
      <DesktopScaler bgColor="#111111">
        <BusinessSafetyPartnerSection />
      </DesktopScaler>
      <DesktopScaler bgColor="#FFFFFF">
        <BusinessHowItWorksSection />
      </DesktopScaler>
      <DesktopScaler bgColor="#F5F5F5">
        <BusinessWhyDifferentSection />
      </DesktopScaler>
      <DesktopScaler bgColor="#111111">
        <BusinessOnTheGroundSection />
      </DesktopScaler>
      <DesktopScaler bgColor="#F5F5F5">
        <BusinessFaqSection />
      </DesktopScaler>
      <DesktopScaler bgColor="#EFEFEF">
        <BusinessBookDemoSection />
      </DesktopScaler>
    </main>
  );
}
