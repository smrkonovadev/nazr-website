import type { Metadata } from "next";
import { Header } from "@/components/ui/Header";
import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { BusinessHero } from "@/components/Business/BusinessHero";
import { BusinessTrustStrip } from "@/components/Business/BusinessTrustStrip";
import { BusinessOffersSection } from "@/components/Business/BusinessOffersSection";
import { BusinessSafetyPlanSection } from "@/components/Business/BusinessSafetyPlanSection";
import { BusinessDashboardSection } from "@/components/Business/BusinessDashboardSection";
import { BusinessSafetyPartnerSection } from "@/components/Business/BusinessSafetyPartnerSection";
import { BusinessHowItWorksSection } from "@/components/Business/BusinessHowItWorksSection";
import { BusinessWhyDifferentSection } from "@/components/Business/BusinessWhyDifferentSection";
import { BusinessOnTheGroundSection } from "@/components/Business/BusinessOnTheGroundSection";
import { BusinessFaqSection } from "@/components/Business/BusinessFaqSection";
import { BusinessBookDemoSection } from "@/components/Business/BusinessBookDemoSection";

export const metadata: Metadata = {
  title: "NAZR for Businesses & Organisations | Campus, Workplace & Venue Safety",
  description:
    "Partner with NAZR for institutional safety: everyday safety tools, Sip Check drink covers, custom safety app or API, live partner dashboard, and on-ground workshops.",
  keywords: [
    "NAZR for business",
    "campus safety India",
    "corporate women safety programme",
    "venue drink safety Sip Check",
    "women safety workshops India",
  ],
  alternates: {
    canonical: "/business",
  },
  openGraph: {
    title: "NAZR for Businesses & Organisations",
    description:
      "One safety partner for everyone you look after — everyday safety tools, drink seals, safety app, partner dashboard, and on-ground workshops.",
    url: "https://www.nazrco.in/business",
    siteName: "NAZR",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NAZR for Businesses & Organisations",
    description:
      "One safety partner for everyone you look after — everyday safety tools, drink seals, safety app, partner dashboard, and on-ground workshops.",
  },
};

export default function BusinessPage() {
  return (
    <main className="flex flex-col min-h-screen w-full bg-[#111111]">
      <DesktopScaler bgColor="#111111">
        <Header />
        <BusinessHero />
      </DesktopScaler>
      <DesktopScaler bgColor="#252525">
        <BusinessTrustStrip />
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
