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
import { JsonLd } from "@/components/seo/JsonLd";
import { DEFAULT_OG_IMAGE, ORGANIZATION_ID, SITE_URL, breadcrumbList } from "@/lib/seo";

const TITLE = "About NAZR: The Women's Safety Brand and Its Founders";
const DESCRIPTION =
  "NAZR, meaning the gaze, is a women's safety brand from Mumbai, founded by Atul Chopra and Aishani Mukherjee. Read our story, mission and journey so far.";
const OG_TITLE = "Safety should never be an afterthought: about NAZR";
const PAGE_URL = `${SITE_URL}/about`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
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

// AboutPage + Organization (same @id as Home, so Google merges them) + breadcrumbs.
// Spec placeholders left out until confirmed: Organization description, founders' LinkedIn sameAs.
const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      name: "About NAZR",
      url: PAGE_URL,
      about: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "NAZR",
      url: `${SITE_URL}/`,
      foundingLocation: { "@type": "Place", name: "Mumbai, India" },
      parentOrganization: { "@type": "Organization", name: "Lumina Hospitality Private Limited" },
      founder: [
        { "@type": "Person", name: "Atul Chopra", jobTitle: "Co-Founder and CEO" },
        { "@type": "Person", name: "Aishani Mukherjee", jobTitle: "Co-Founder and COO" },
      ],
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ]),
  ],
};

export default function AboutPage() {
  return (
    <>
    <JsonLd data={SCHEMA} />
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
    </>
  );
}
