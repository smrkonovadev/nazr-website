import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeThreeTools } from "@/components/home/HomeThreeTools";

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

export const metadata: Metadata = {
  title: "NAZR -  Women's Safety Ecosystem ",
  description: "NAZR is India's first women's safety ecosystem: On Me pepper spray, Sip Check drink covers, and an app with one-tap SOS, Shield Mode, and Trusted Circle alerts.",
  keywords: [
    "women's safety app India",
    "pepper spray India",
    "SOS app for women",
    "Sip Check drink safety",
    "Shield Mode app",
    "Trusted Circle alerts",
    "personal safety products India",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "NAZR -  Women's Safety Ecosystem ",
    description: "NAZR is India's first women's safety ecosystem: On Me pepper spray, Sip Check drink covers, and an app with one-tap SOS, Shield Mode, and Trusted Circle alerts.",
    url: "https://www.nazrco.in/",
    siteName: "NAZR",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NAZR -  Women's Safety Ecosystem ",
    description: "NAZR is India's first women's safety ecosystem: On Me pepper spray, Sip Check drink covers, and an app with one-tap SOS, Shield Mode, and Trusted Circle alerts.",
  },
};


export default function Home() {
  return (
    <>
      <main className="flex flex-col min-h-screen bg-[#111111] w-full">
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
    </>
  );
}
