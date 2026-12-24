import type { Metadata } from "next";
import { Header } from "@/components/ui/Header";
import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { CommunityHero, CommunityMarquee } from "@/components/community/CommunityHero";
import { CommunityInitiatives } from "@/components/community/CommunityInitiatives";
import { CommunityCampaigns } from "@/components/community/CommunityCampaigns";
import { CommunityEvents } from "@/components/community/CommunityEvents";
import { CommunityStories } from "@/components/community/CommunityStories";
import { CommunityJoin } from "@/components/community/CommunityJoin";
import { CommunityStayConnected } from "@/components/community/CommunityStayConnected";
import { JsonLd } from "@/components/seo/JsonLd";
import { DEFAULT_OG_IMAGE, ORGANIZATION_ID, SITE_URL, breadcrumbList } from "@/lib/seo";

// Search settings from the SEO dev spec (8. Community). No visible copy changes here.
const TITLE = "Women’s Safety Workshops and Community Events | NAZR";
const DESCRIPTION =
  "Join the NAZR community: women’s safety awareness campaigns, self-defence workshops and safety sessions in Mumbai, Delhi and on campuses across India.";
const OG_TITLE = "Together, we make safety louder: the NAZR community";

// WebPage + breadcrumb. VideoObject is added once the two campaign videos are on the page;
// the events shown are past, so no Event schema.
const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: "The NAZR community",
      description:
        "NAZR's women's safety awareness campaigns, self-defence workshops and community safety events in India.",
      url: `${SITE_URL}/community`,
      inLanguage: "en-IN",
      publisher: { "@type": "Organization", "@id": ORGANIZATION_ID, name: "NAZR", url: `${SITE_URL}/` },
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: "Community", path: "/community" },
    ]),
  ],
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/community",
  },
  robots: { index: true, follow: true },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: OG_TITLE,
    description: DESCRIPTION,
    url: "https://www.nazrco.in/community",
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

// Figma WebReDesign "CommunityPage - Desktop" (node 986:44509) and "Community Page - Mobile"
// (node 986:44125, 393 wide). The footer comes from the root layout.
export default function CommunityPage() {
  return (
    <main className="arrows-always flex flex-col min-h-screen w-full bg-[#111111]">
      <JsonLd data={SCHEMA} />
      <DesktopScaler mobileWidth={393} bgColor="#111111">
        {/* Same header position as every other page, so the menu doesn't jump when you switch pages. */}
        <div className="relative z-[60]">
          <Header />
        </div>
        <CommunityHero />
        <CommunityMarquee />
      </DesktopScaler>
      <DesktopScaler mobileWidth={393} bgColor="#111111">
        <CommunityInitiatives />
      </DesktopScaler>
      <DesktopScaler mobileWidth={393} bgColor="#252525">
        <CommunityCampaigns />
      </DesktopScaler>
      <DesktopScaler mobileWidth={393} bgColor="#F5F5F5">
        <CommunityEvents />
      </DesktopScaler>
      <DesktopScaler mobileWidth={393} bgColor="#111111">
        <CommunityStories />
      </DesktopScaler>
      <DesktopScaler mobileWidth={393} bgColor="#E6007E">
        <CommunityJoin />
      </DesktopScaler>
      {/* "08 Keep The Conversation Going" is in the mobile design (Nazr 2:4505) only; desktop leaves it out. */}
      <div className="md:hidden">
        <DesktopScaler mobileWidth={393} bgColor="#111111">
          <CommunityStayConnected />
        </DesktopScaler>
      </div>
    </main>
  );
}
