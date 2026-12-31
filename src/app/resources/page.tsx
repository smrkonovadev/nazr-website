import type { Metadata } from "next";
import { Header } from "@/components/ui/Header";
import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { ResourcesPage } from "@/components/resources/ResourcesPage";
import { POSTS } from "@/components/blog/posts";
import { JsonLd } from "@/components/seo/JsonLd";
import { ORGANIZATION_ID, SITE_URL, breadcrumbList } from "@/lib/seo";

// Search settings from the SEO dev spec (11. Resources). No visible copy changes here. Category filters
// (?category=) don't create new addresses: the canonical is always /resources.
const TITLE = "Women’s Safety Guides, Checklists and Blogs | NAZR";
const DESCRIPTION =
  "Free women’s safety guides, checklists and PDFs, plus NAZR blogs on personal safety, drink safety and everyday awareness. Read, download and stay prepared.";
const OG_TITLE = "Knowledge is power: NAZR safety guides and blogs";

// CollectionPage with the articles listed on the page, + breadcrumb. Article schema stays on each article.
const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "NAZR resources: safety guides, checklists and blogs",
      description:
        "Women's safety guides, checklists and PDFs, plus NAZR blogs on personal safety, drink safety and everyday awareness.",
      url: `${SITE_URL}/resources`,
      inLanguage: "en-IN",
      publisher: { "@type": "Organization", "@id": ORGANIZATION_ID, name: "NAZR", url: `${SITE_URL}/` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: POSTS.map((post, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE_URL}/blog/${post.slug}`,
          name: post.title,
        })),
      },
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: "Resources", path: "/resources" },
    ]),
  ],
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/resources",
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: OG_TITLE,
    description: DESCRIPTION,
    url: "https://www.nazrco.in/resources",
    siteName: "NAZR",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/images/resources/hero-safety-guide.webp" }],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: DESCRIPTION,
  },
};

// Figma WebReDesign "ResourcesPage - Desktop" (node 1022:48027) and "- Mobile" (1022:48315, 393 wide). The footer comes from the root layout.
// ?category=<slug> opens the Latest Blogs grid on that category (the Explore by Category cards).
export default async function Resources({ searchParams }: { searchParams: Promise<{ category?: string | string[] }> }) {
  const { category } = await searchParams;
  return (
    <main className="flex min-h-screen w-full flex-col bg-[#111111]">
      <JsonLd data={SCHEMA} />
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
