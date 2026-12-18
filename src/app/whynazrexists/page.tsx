import type { Metadata } from "next";
import { Header } from "@/components/ui/Header";

import { WhyNazrExistsIntro } from "@/components/ui/WhyNazrExistsIntro";
import { WhyNazrStatement } from "@/components/ui/WhyNazrStatement";
import { HorizontalScrollStory } from "@/components/ui/HorizontalScrollStory";
import { OurValuesSection } from "@/components/ui/OurValuesSection";
import { ContactUsSection } from "@/components/ui/ContactUsSection";
import { AutoMovingCarousel } from "@/components/ui/AutoMovingCarousel";

import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Why NAZR Exists – The Case for Everyday Readiness",
  description: "Indian women have always built their own safety systems through instinct and routine. NAZR exists to give those habits an ecosystem, not an afterthought.",
  keywords: [
    "why NAZR exists",
    "NAZR brand values",
    "women's safety philosophy India",
    "anticipatory design",
    "NAZR owl symbolism",
    "Nazar evil eye autonomy",
  ],
  alternates: {
    canonical: "/whynazrexists",
  },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "Why NAZR Exists – The Case for Everyday Readiness",
    description: "Indian women have always built their own safety systems through instinct and routine. NAZR exists to give those habits an ecosystem, not an afterthought.",
    url: "https://www.nazrco.in/whynazrexists",
    siteName: "NAZR",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Why NAZR Exists – The Case for Everyday Readiness",
    description: "Indian women have always built their own safety systems through instinct and routine. NAZR exists to give those habits an ecosystem, not an afterthought.",
  },
};

export default function WhyNazrExistsPage() {
  return (
    <>
      <main className="flex flex-col min-h-screen bg-[#161616] w-full overflow-clip">
        <DesktopScaler>
          <Header />

          {/* The Beige Canvas Section */}
          <section className="w-full flex-1 flex justify-center bg-[#161616] relative z-[70]">
            <div
              className="w-full bg-[#f4f4f4] relative max-md:rounded-t-[9.71px] md:rounded-t-[26px] min-h-[450px] md:min-h-[800px] overflow-hidden"
            >
              <WhyNazrExistsIntro />
            </div>
          </section>

          {/* Typography Statement Section */}
          <WhyNazrStatement />
        </DesktopScaler>

        {/* Horizontal Scroll Story Section (Outside scaling container for viewport logic) */}
        <HorizontalScrollStory />

        <DesktopScaler bgColor="#f4f4f4" className="md:rounded-b-[26px] max-md:rounded-b-[9.71px] overflow-hidden">
          {/* Our Values Section */}
          <OurValuesSection />

          {/* Contact Us Section & Carousel */}
          <div className="w-full bg-[#f4f4f4] max-md:rounded-b-[9.71px] md:rounded-b-[26px] overflow-hidden relative z-20">
            <ContactUsSection />
            <AutoMovingCarousel className="bg-[#f4f4f4] -mt-[1px]" />
          </div>
        </DesktopScaler>
      </main>
    </>
  );
}
