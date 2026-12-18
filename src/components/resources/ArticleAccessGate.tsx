"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";

export function ArticleAccessGate({ slug, children }: { slug: string; children: ReactNode }) {
  const [unlocked, setUnlocked] = useState(false);
  useEffect(() => setUnlocked(sessionStorage.getItem(`nazr-resource-access:${slug}`) === "unlocked"), [slug]);
  if (unlocked) return <>{children}</>;
  return <main className="flex min-h-[70vh] flex-col items-center justify-center gap-5 bg-[#F5F5F5] px-5 text-center">
    <p className="m-0 text-sm uppercase tracking-[0.14em] text-[#E6007E]">Resource access</p>
    <h1 className="m-0 text-3xl font-semibold">Request access to continue reading</h1>
    <Link className="rounded bg-[#E6007E] px-6 py-4 font-semibold text-white" href="/resources">Back to Resources</Link>
  </main>;
}
