import type { Metadata } from "next";
import { GiveawayEnded } from "@/components/ui/GiveawayEnded";
import { GiveawayPage } from "@/components/ui/GiveawayPage";
import { giveawayEnded } from "@/lib/giveaway";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

const RUNNING: Metadata = {
  title: "THE NAZR MYSTERY BOX GIVEAWAY • MMASFH | Only 3 Exist",
  description:
    "Curious what's inside? Three quick steps on Instagram, LinkedIn, and the NAZR app and you're in the draw for an exclusive NAZR Mystery Box worth ₹2,000. Only 3 exist. One could be yours.",
  keywords: [
    "NAZR giveaway",
    "NAZR mystery box",
    "MMASFH giveaway",
    "women safety app India",
    "safety kit giveaway",
    "NAZR app",
  ],
  alternates: {
    canonical: "/giveaway",
  },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "THE NAZR MYSTERY BOX GIVEAWAY • MMASFH",
    description:
      "Only 3 exist. One could be yours. Follow, download, and enter for a mystery box worth ₹2,000.",
    url: "https://www.nazrco.in/giveaway",
    siteName: "NAZR",
    locale: "en_IN",
    type: "website",
  },
};

const ENDED_TITLE = "NAZR Mystery Box Giveaway (ended)";
const ENDED_DESCRIPTION = "Entries for the NAZR Mystery Box giveaway at MMASFH closed on 31 October 2026.";

export const metadata: Metadata = giveawayEnded()
  ? {
      title: ENDED_TITLE,
      description: ENDED_DESCRIPTION,
      alternates: RUNNING.alternates,
      openGraph: { ...RUNNING.openGraph, title: ENDED_TITLE, description: ENDED_DESCRIPTION },
    }
  : RUNNING;

export default function StudentGiveawayRoute() {
  return (
    <main className="flex flex-col min-h-screen bg-[#0C0B0E] w-full items-center justify-start overflow-x-hidden">
      {giveawayEnded() ? <GiveawayEnded /> : <GiveawayPage />}
    </main>
  );
}
