import localFont from "next/font/local";

// The Resources page's desktop Figma (1022:48027) sets its category, guide cover and closing headings in
// Bebas Neue. Every other page uses Anton, so the font is loaded here and not in the root layout.
export const bebas = localFont({
  src: "../../app/fonts/bebas-neue.woff2",
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});
