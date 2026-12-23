import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/ui/Header";
import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { ANTON, INTER, ArrowRight } from "@/components/home/shared";

export const metadata: Metadata = {
  title: "Page not found | NAZR",
  robots: { index: false, follow: true },
};

const LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "The App", href: "/nazrapp" },
  { label: "Resources", href: "/resources" },
  { label: "Help Centre", href: "/help" },
];

// Branded 404 for any URL that doesn't match a page.
export default function NotFound() {
  return (
    <main className="flex w-full flex-col bg-[#111111]">
      <DesktopScaler>
        <Header />
      </DesktopScaler>
      <DesktopScaler bgColor="#111111">
        <section className="flex w-full flex-col items-start gap-6 bg-[#111111] px-4 py-16 text-white md:px-[120px] md:py-[120px]">
          <p
            className={`${INTER} m-0 flex items-center gap-[16px] text-[16px] font-bold leading-none tracking-normal uppercase text-[#E6007E]`}
          >
            <span aria-hidden="true" className="block h-[2px] w-7 bg-[#E6007E]" />
            Error 404
          </p>
          <h1 className={`${ANTON} m-0 text-[48px] leading-none uppercase md:text-[90px] md:leading-[94px]`}>
            Page not <span className="text-[#E6007E]">found.</span>
          </h1>
          <p className={`${INTER} m-0 max-w-[600px] text-[16px] leading-[1.5] text-white/72 md:leading-[22px] md:text-[18px]`}>
            The page you&apos;re looking for has moved or doesn&apos;t exist. Try one of these instead.
          </p>
          <div className={`${INTER} flex flex-wrap gap-3`}>
            <Link
              href="/"
              className="inline-flex items-center gap-[10px] rounded-[4px] bg-[#E6007E] px-6 py-4 text-[15px] font-semibold leading-[1.2] text-white transition-colors hover:bg-[#C4006B]"
            >
              Back to home
              <ArrowRight className="btn-arrow h-4 w-4" />
            </Link>
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="inline-flex items-center rounded-[4px] border-[1.5px] border-white px-6 py-4 text-[15px] font-semibold leading-[1.2] text-white transition-colors hover:bg-white hover:text-[#111111]"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </section>
      </DesktopScaler>
    </main>
  );
}
