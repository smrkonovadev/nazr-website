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
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, breadcrumbList } from "@/lib/seo";

const TITLE = "Shop Personal Safety Products for Women | NAZR";
const DESCRIPTION =
  "Shop the On Me safety spray, Sip Check anti-spiking drink sticker and the NAZR 360° bundle. Everyday personal safety essentials, made in India.";
const OG_TITLE = "Shop NAZR: Your safety. Your way.";
const OG_IMAGE = { url: "/og/shop.jpg", width: 1200, height: 630, alt: "NAZR On Me safety sprays and Sip Check drink stickers" };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "buy safety products online",
    "personal safety products India",
    "personal safety kit for women",
    "women safety gadgets",
    "pepper spray for women",
    "anti spiking drink sticker",
    "safety gift for women",
  ],
  // Picking a colour or pack size never changes the URL, so /shop stays the one canonical.
  alternates: {
    canonical: "/shop",
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: OG_TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/shop`,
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

// Breadcrumb + an item list of the three products. The products don't have their own www pages yet, so
// the list points at their sections on this page. Full Product schema (price, stock, reviews) is meant
// for standalone product pages and needs Shopify data, so it isn't added here.
const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: "Shop", path: "/shop" },
    ]),
    {
      "@type": "ItemList",
      name: "NAZR personal safety products",
      itemListElement: [
        { name: "On Me Safety Spray", anchor: "on-me" },
        { name: "Sip Check Anti-Spiking Drink Sticker", anchor: "sip-check" },
        { name: "NAZR 360° Bundle", anchor: "nazr-360" },
      ].map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: `${SITE_URL}/shop#${item.anchor}`,
      })),
    },
  ],
};

// Figma WebReDesign "Desktop - 6" (node 260:783) and "ShopPage - mobile" (423:10752). The footer comes
// from the root layout.
export default function ShopPage() {
  return (
    <main className="btn-type flex flex-col min-h-screen w-full bg-[#F5F5F5]">
      <JsonLd data={SCHEMA} />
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
