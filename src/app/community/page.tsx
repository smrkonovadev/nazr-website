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
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

const TITLE = "The NAZR Community | Safety Awareness, Workshops & Events";
const DESCRIPTION =
  "Join the NAZR community: women's safety awareness, personal safety education, campaigns, workshops and events where safety conversations matter.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["NAZR community", "women safety awareness", "safety workshops India", "NAZR events", "personal safety education"],
  alternates: {
    canonical: "/community",
  },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.nazrco.in/community",
    siteName: "NAZR",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

// Figma WebReDesign "CommunityPage - Desktop" (node 986:44509) and "Community Page - Mobile"
// (node 986:44125, 393 wide). The footer comes from the root layout.
export default function CommunityPage() {
  return (
    <main className="arrows-always flex flex-col min-h-screen w-full bg-[#111111]">
      <DesktopScaler mobileWidth={393} bgColor="#111111">
        {/* Figma's desktop menu band is 80px tall here, 20px less than the shared header: tuck the top away. */}
        <div className="relative z-[60] md:-mt-[19px] md:-mb-px">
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
