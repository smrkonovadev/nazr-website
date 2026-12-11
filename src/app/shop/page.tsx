import type { Metadata } from "next";
import { Header } from "@/components/ui/Header";
import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { ShopHeroBanner } from "@/components/shop/redesign/ShopHeroBanner";
import { ShopToolCards } from "@/components/shop/redesign/ShopToolCards";
import { ShopNazr360Detail, ShopOnMeDetail, ShopSipCheckDetail } from "@/components/shop/redesign/ShopProductDetail";
import { ShopCompare } from "@/components/shop/redesign/ShopCompare";
import { ShopReviews } from "@/components/shop/redesign/ShopReviews";
import { ShopWhyNazr } from "@/components/shop/redesign/ShopWhyNazr";
import { ShopFinalCta } from "@/components/shop/redesign/ShopFinalCta";
import { ShopGoodToKnow } from "@/components/shop/redesign/ShopGoodToKnow";

const DESCRIPTION =
  "Shop NAZR's safety essentials: the On Me safety spray (₹777), Sip Check drink covers (₹444) and the NAZR 360° bundle (₹999), designed for your everyday.";

export const metadata: Metadata = {
  title: "Shop NAZR – Pepper Spray, Sip Check & Safety Kits",
  description: DESCRIPTION,
  keywords: [
    "buy pepper spray India",
    "On Me pepper spray price",
    "Sip Check drink cover",
    "NAZR 360 bundle",
    "women's safety products online India",
  ],
  alternates: {
    canonical: "/shop",
  },
  openGraph: {
    title: "Shop NAZR – Pepper Spray, Sip Check & Safety Kits",
    description: DESCRIPTION,
    url: "https://www.nazrco.in/shop",
    siteName: "NAZR",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shop NAZR – Pepper Spray, Sip Check & Safety Kits",
    description: DESCRIPTION,
  },
};

// Figma WebReDesign "Desktop - 6" (node 260:783) and "ShopPage - mobile" (423:10752). The footer comes
// from the root layout.
export default function ShopPage() {
  return (
    <main className="flex flex-col min-h-screen w-full bg-[#F5F5F5]">
      <DesktopScaler bgColor="#111111">
        <Header />
      </DesktopScaler>
      <DesktopScaler bgColor="#F4E8EB">
        <ShopHeroBanner />
      </DesktopScaler>
      <DesktopScaler bgColor="#FFFFFF">
        <ShopToolCards />
      </DesktopScaler>
      <DesktopScaler bgColor="#F5F5F5">
        <ShopOnMeDetail />
      </DesktopScaler>
      <DesktopScaler bgColor="#F5F5F5">
        <ShopSipCheckDetail />
      </DesktopScaler>
      <DesktopScaler bgColor="#F5F5F5">
        <ShopNazr360Detail />
      </DesktopScaler>
      <DesktopScaler bgColor="#F5F5F5">
        <ShopCompare />
      </DesktopScaler>
      <DesktopScaler bgColor="#E6007E">
        <ShopReviews />
      </DesktopScaler>
      <DesktopScaler bgColor="#111111">
        <ShopWhyNazr />
      </DesktopScaler>
      {/* "Good to know" is only in the mobile design. */}
      <div className="md:hidden">
        <DesktopScaler bgColor="#FFFFFF">
          <ShopGoodToKnow />
        </DesktopScaler>
      </div>
      <DesktopScaler bgColor="#E6007E">
        <ShopFinalCta />
      </DesktopScaler>
    </main>
  );
}
