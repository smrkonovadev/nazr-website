import type { Metadata } from "next";
import { Header } from "@/components/ui/Header";
import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { HelpSafetyStrip } from "@/components/help/HelpPolicies";
import { HelpCentre } from "@/components/help/HelpCentre";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

const TITLE = "Help Centre | NAZR Support, Orders, Returns & FAQs";
const DESCRIPTION =
  "Get help with NAZR products, the NAZR app and your order: track a delivery, raise a request for a damaged or wrong item, read our FAQs or contact the support team.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["NAZR help centre", "NAZR support", "track NAZR order", "NAZR returns", "NAZR FAQ"],
  alternates: {
    canonical: "/help",
  },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.nazrco.in/help",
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

// Figma WebReDesign "HelpPage - Desktop" (node 426:17669). The footer comes from the root layout.
export default function HelpPage() {
  return (
    <main className="flex flex-col min-h-screen w-full bg-[#111111]">
      <DesktopScaler bgColor="#111111">
        <HelpSafetyStrip />
        <Header />
        <HelpCentre />
      </DesktopScaler>
    </main>
  );
}
