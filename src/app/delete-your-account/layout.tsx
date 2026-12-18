import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

// The page itself is a client component, so its metadata lives here.
const TITLE = "Delete Your NAZR Account | NAZR";
const DESCRIPTION =
  "How to delete your NAZR app account and the personal data linked to it, and who to contact if you need help.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/delete-your-account",
  },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.nazrco.in/delete-your-account",
    siteName: "NAZR",
    locale: "en_IN",
    type: "website",
  },
};

export default function DeleteAccountLayout({ children }: { children: React.ReactNode }) {
  return children;
}
