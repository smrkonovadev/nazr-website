import type { Metadata } from "next";
import { Header } from "@/components/ui/Header";
import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { ResourcesPage } from "@/components/resources/ResourcesPage";

const TITLE = "Resources & Insights | NAZR Blog, Safety Guides & Downloads";
const DESCRIPTION =
  "Blogs, safety guides and downloadable resources from NAZR on personal safety, drink safety and everyday awareness, all in one place.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["NAZR resources", "women's safety blog India", "drink safety guide", "personal safety tips India", "NAZR blog"],
  alternates: {
    canonical: "/resources",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.nazrco.in/resources",
    siteName: "NAZR",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/images/resources/hero-editorial.webp" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

// Figma WebReDesign "ResourcesPage - Desktop" (node 1022:48027) and "- Mobile" (1022:48315, 393 wide). The footer comes from the root layout.
// ?category=<slug> opens the Latest Blogs grid on that category (the Explore by Category cards).
export default async function Resources({ searchParams }: { searchParams: Promise<{ category?: string | string[] }> }) {
  const { category } = await searchParams;
  return (
    <main className="flex min-h-screen w-full flex-col bg-[#111111]">
      <DesktopScaler bgColor="#111111" mobileWidth={393}>
        {/* Figma sets this page's desktop menu 32px higher than the shared header does. */}
        <div className="relative z-[60] md:absolute md:inset-x-0 md:-top-8">
          <Header overlay />
        </div>
        <ResourcesPage category={typeof category === "string" ? category : "all"} />
      </DesktopScaler>
    </main>
  );
}
