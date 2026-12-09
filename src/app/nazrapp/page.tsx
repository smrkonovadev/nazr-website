import type { Metadata } from "next";
import { Header } from "@/components/ui/Header";

import { AppHero } from "@/components/app/redesign/AppHero";
import { AppHowSos } from "@/components/app/redesign/AppHowSos";
import { AppCtaBand, AppShieldMode } from "@/components/app/redesign/AppShieldMode";
import { AppFollowHerDay } from "@/components/app/redesign/AppFollowHerDay";
import { AppFaq } from "@/components/app/redesign/AppFaq";
import { AppPlanTonight } from "@/components/app/redesign/AppPlanTonight";
import { DesktopScaler } from "@/components/ui/DesktopScaler";

export const metadata: Metadata = {
  title: "NAZR App | One-Tap SOS, Shield Mode & Trusted Circle",
  description: "The NAZR app moves with you: one-tap SOS with live location sharing, Shield Mode check-ins for solo journeys, and a Trusted Circle alerted the moment it matters.",
  keywords: [
    "NAZR app",
    "SOS app for women India",
    "Shield Mode safety app",
    "Trusted Circle emergency contacts",
    "women's safety app download",
  ],
  alternates: {
    canonical: "/nazrapp",
  },
  openGraph: {
    title: "NAZR App | One-Tap SOS, Shield Mode & Trusted Circle",
    description: "The NAZR app moves with you: one-tap SOS with live location sharing, Shield Mode check-ins for solo journeys, and a Trusted Circle alerted the moment it matters.",
    url: "https://www.nazrco.in/nazrapp",
    siteName: "NAZR",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NAZR App | One-Tap SOS, Shield Mode & Trusted Circle",
    description: "The NAZR app moves with you: one-tap SOS with live location sharing, Shield Mode check-ins for solo journeys, and a Trusted Circle alerted the moment it matters.",
  },
};

// Figma WebReDesign "Desktop - 3" (node 32:121). The footer comes from the root layout.
export default function NazrAppPage() {
  return (
    <main className="flex flex-col min-h-screen w-full bg-[#111111]">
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
