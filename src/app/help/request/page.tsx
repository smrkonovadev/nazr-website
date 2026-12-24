import type { Metadata } from "next";
import { Header } from "@/components/ui/Header";
import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { HelpSafetyStrip } from "@/components/help/HelpPolicies";
import { RaiseRequest } from "@/components/help/request/RaiseRequest";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

const TITLE = "Raise a Request | NAZR Help Centre";
const DESCRIPTION =
  "Damaged, wrong, missing or delayed NAZR order? Raise a request with your order ID and photos, get a ticket ID and hear back from our support team within 24 hours.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/help/request",
  },
  // A form, not a search landing page: kept out of Google (and the sitemap), links still followed.
  robots: { index: false, follow: true },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.nazrco.in/help/request",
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

// Figma WebReDesign "Request - 01 Default" (node 494:7406) and its states. The footer comes from the root layout.
export default function RaiseRequestPage() {
  return (
    <main className="flex flex-col min-h-screen w-full bg-[#111111]">
      <DesktopScaler bgColor="#111111">
        <HelpSafetyStrip />
        <Header />
        <RaiseRequest />
      </DesktopScaler>
    </main>
  );
}
