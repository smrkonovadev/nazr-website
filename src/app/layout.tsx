import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { NavigationProvider } from "@/context/NavigationContext";
import { NavigationMenu } from "@/components/ui/NavigationMenu";
import { ScaleWrapper } from "@/components/ui/ScaleWrapper";
import { GlobalZoom } from "@/components/ui/GlobalZoom";
import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { Footer } from "@/components/ui/Footer";
import { ButtonArrows } from "@/components/ui/ButtonArrows";
import { SectionReveal } from "@/components/home/SectionReveal";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import MetaPixel from "@/components/MetaPixel";
import { CampaignMemory } from "@/components/CampaignMemory";
import { CookieBanner } from "@/components/CookieBanner";
import { PostHogProvider } from "@/components/PostHogProvider";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { MobileImageZoomProvider } from "@/components/ui/MobileImageZoom";

// Fonts are self-hosted (latin woff2 from Google Fonts in ./fonts) so the build never has to
// download them: a failed fetch from fonts.gstatic.com used to fail the Vercel build with
// "Module not found" in [next]/internal/font/google/*.module.css.
const geistSans = localFont({
  src: "./fonts/geist.woff2",
  weight: "100 900",
  variable: "--font-geist-sans",
});

const geistMono = localFont({
  src: "./fonts/geist-mono.woff2",
  weight: "100 900",
  variable: "--font-geist-mono",
});

const inter = localFont({
  src: "./fonts/inter.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const anton = localFont({
  src: "./fonts/anton.woff2",
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const roboto = localFont({
  src: "./fonts/roboto.woff2",
  weight: "100 900",
  variable: "--font-roboto",
  display: "swap",
});

const signPainter = localFont({
  src: "../../public/fonts/signpainter.ttf",
  variable: "--font-signpainter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nazrco.in"),
  title: "NAZR – India's First Women's Safety Ecosystem | SOS App, Smart Safety & Personal Protection",
  description: "NAZR is India's first connected women's safety ecosystem combining smart SOS technology, trusted guardians, live location sharing, personal safety products, and emergency support to help women stay safe every day.",
  // Fallback share card for pages that don't set their own Open Graph block.
  openGraph: {
    siteName: "NAZR",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: "NAZR women's safety products" }],
  },
  // Icons come from the file conventions in this folder: favicon.ico (16/32/48), icon.png (512) and
  // apple-icon.png (180). The old 2380px /images/Favicon-round.webp cost 160 KB on every page.
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Window width for DesktopScaler's CSS zoom, set before the first paint so pages don't jump. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement;function s(){d.style.setProperty('--ds-w',String(window.innerWidth))}s();addEventListener('resize',s)})()",
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${anton.variable} ${inter.variable} ${roboto.variable} ${signPainter.variable} antialiased bg-white`}
        suppressHydrationWarning
      >
        <PostHogProvider>
          <MetaPixel />
          <CampaignMemory />
          <GlobalZoom />
          <ButtonArrows />
          <SectionReveal />
          <LoadingScreen autoHide={true} />
          <MobileImageZoomProvider>
            <SmoothScroll>
              <NavigationProvider>
                <NavigationMenu />
                <CookieBanner />
                <ScaleWrapper>
                  {children}
                  <DesktopScaler bgColor="#0B0B0B">
                    <Footer />
                  </DesktopScaler>
                </ScaleWrapper>
              </NavigationProvider>
            </SmoothScroll>
          </MobileImageZoomProvider>
          <Analytics />
          <SpeedInsights />
        </PostHogProvider>
      </body>
    </html>
  );
}