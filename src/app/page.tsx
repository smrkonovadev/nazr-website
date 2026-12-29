import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeThreeTools } from "@/components/home/HomeThreeTools";
import { JoinPopup } from "@/components/home/JoinPopup";
import { JsonLd } from "@/components/seo/JsonLd";
import { ORGANIZATION_ID, SITE_URL, SOCIAL_LINKS, STORE_LINKS } from "@/lib/seo";

// Below-the-fold sections dynamically loaded to keep initial bundle ultra-lean
const HomeDayTimeline = dynamic(
  () => import("@/components/home/HomeDayTimeline").then((mod) => mod.HomeDayTimeline),
  { ssr: true }
);
const HomeSosThreeWays = dynamic(
  () => import("@/components/home/HomeSosThreeWays").then((mod) => mod.HomeSosThreeWays),
  { ssr: true }
);
const SafetyHabits = dynamic(
  () => import("@/components/ui/SafetyHabits").then((mod) => mod.SafetyHabits),
  { ssr: true }
);
const HomeReviews = dynamic(
  () => import("@/components/home/HomeReviews").then((mod) => mod.HomeReviews),
  { ssr: true }
);
const HomeTwoPaths = dynamic(
  () => import("@/components/home/HomeTwoPaths").then((mod) => mod.HomeTwoPaths),
  { ssr: true }
);
const HomeCommunity = dynamic(
  () => import("@/components/home/HomeCommunity").then((mod) => mod.HomeCommunity),
  { ssr: true }
);
const HomeFeaturedReads = dynamic(
  () => import("@/components/home/HomeFeaturedReads").then((mod) => mod.HomeFeaturedReads),
  { ssr: true }
);
const HomeFinalCta = dynamic(
  () => import("@/components/home/HomeFinalCta").then((mod) => mod.HomeFinalCta),
  { ssr: true }
);

const TITLE = "NAZR | Women's Safety Products & SOS App in India";
const DESCRIPTION =
  "Meet NAZR, India's first women's safety ecosystem. Shop the On Me safety spray and Sip Check anti-spiking drink sticker, and get the NAZR SOS app.";
const OG_TITLE = "NAZR: The world stares. Stare back.";
const OG_IMAGE = { url: "/og/home.jpg", width: 1200, height: 630, alt: "NAZR Sip Check drink sticker and On Me safety spray" };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "NAZR",
    "NAZR safety",
    "nazrco",
    "women safety products",
    "safety products for women",
    "self defence products for women",
    "women's safety app India",
    "SOS app for women",
  ],
  alternates: {
    canonical: "/",
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: OG_TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/`,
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

// Organization + WebSite only. Product and review schema belong on product pages, not the homepage.
const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "NAZR",
      legalName: "Lumina Hospitality Private Limited",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/nazr-logo.png`,
      description:
        "NAZR is India's first women's safety ecosystem: the On Me safety spray, the Sip Check anti-spiking drink sticker and the NAZR SOS app.",
      founder: [
        { "@type": "Person", name: "Atul Chopra", jobTitle: "Co-Founder & CEO" },
        { "@type": "Person", name: "Aishani Mukherjee", jobTitle: "Co-Founder & COO" },
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "support@nazrco.in",
        availableLanguage: ["English", "Hindi"],
      },
      sameAs: [
        SOCIAL_LINKS.instagram,
        SOCIAL_LINKS.linkedin,
        SOCIAL_LINKS.youtube,
        STORE_LINKS.appStore,
        STORE_LINKS.googlePlay,
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "NAZR",
      url: `${SITE_URL}/`,
      publisher: { "@id": ORGANIZATION_ID },
    },
  ],
};


export default function Home() {
  return (
    <>
      <JsonLd data={SCHEMA} />
      <main className="home-grow flex flex-col min-h-screen bg-[#111111] w-full">
        {/* Section order follows the Figma WebReDesign home frame */}
        <DesktopScaler bgColor="#111111">
          <HomeHero />
          <HomeThreeTools />
          <HomeDayTimeline />
          <HomeSosThreeWays />
          <SafetyHabits />
          <HomeReviews />
          <HomeTwoPaths />
          <HomeCommunity />
          <HomeFeaturedReads />
          <HomeFinalCta />
        </DesktopScaler>
      </main>
      <JoinPopup />
    </>
  );
}
