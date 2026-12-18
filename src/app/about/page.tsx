import type { Metadata } from "next";
import { Header } from "@/components/ui/Header";
import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { AboutHeroSection } from "@/components/about/AboutHeroSection";
import { AboutHowItStartedSection } from "@/components/about/AboutHowItStartedSection";
import { AboutOurPurposeSection } from "@/components/about/AboutOurPurposeSection";
import { AboutMissionVisionSection } from "@/components/about/AboutMissionVisionSection";
import { AboutApproachSection } from "@/components/about/AboutApproachSection";
import { AboutValuesSection } from "@/components/about/AboutValuesSection";
import { AboutFoundersSection } from "@/components/about/AboutFoundersSection";
import { AboutJourneySection } from "@/components/about/AboutJourneySection";
import { AboutCtaSection } from "@/components/about/AboutCtaSection";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About NAZR - Our Story, Mission & Founding Team in India",
  description:
    "Meet the team building NAZR, India's women's safety ecosystem, and our mission to shift the narrative from fear-reaction to everyday readiness.",
  keywords: [
    "NAZR founders",
    "women's safety brand India",
    "NAZR mission",
    "Aishani Mukherjee",
    "Atul Chopra NAZR",
    "about NAZR",
    "safety ecosystem India",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "About NAZR - Our Story, Mission & Founding Team in India",
    description:
      "Meet the team building NAZR, India's women's safety ecosystem, and our mission to shift the narrative from fear-reaction to everyday readiness.",
    url: "https://www.nazrco.in/about",
    siteName: "NAZR",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About NAZR - Our Story, Mission & Founding Team in India",
    description:
      "Meet the team building NAZR, India's women's safety ecosystem, and our mission to shift the narrative from fear-reaction to everyday readiness.",
  },
};

export default function AboutPage() {
  return (
    <main className="flex flex-col min-h-screen w-full bg-[#111111]">
      <DesktopScaler bgColor="#111111">
        <Header />
        <AboutHeroSection />
      </DesktopScaler>
      <DesktopScaler bgColor="#F5F5F5">
        <AboutHowItStartedSection />
      </DesktopScaler>
      <DesktopScaler bgColor="#E6007E">
        <AboutOurPurposeSection />
      </DesktopScaler>
      <DesktopScaler bgColor="#111111">
        <AboutMissionVisionSection />
      </DesktopScaler>
      <DesktopScaler bgColor="#F5F5F5">
        <AboutApproachSection />
      </DesktopScaler>
      <DesktopScaler bgColor="#111111">
        <AboutValuesSection />
      </DesktopScaler>
      <DesktopScaler bgColor="#F5F5F5">
        <AboutFoundersSection />
      </DesktopScaler>
      <DesktopScaler bgColor="#111111">
        <AboutJourneySection />
      </DesktopScaler>
      <DesktopScaler bgColor="#252525">
        <AboutCtaSection />
      </DesktopScaler>
    </main>
  );
}
