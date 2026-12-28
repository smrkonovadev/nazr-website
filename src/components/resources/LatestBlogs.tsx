"use client";

import Image from "@/components/ui/ZoomImage";
import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { unlockKey } from "./ResourceAccessForm";
import { ResourceAccessPanel } from "./ResourceAccessPanel";
import { ANTON, INTER, PageArrow, TEXT_LINK, TOPIC_TAG } from "./ui";

// "03 Latest Blogs" (Figma 426:18764, mobile 1022:48371): category filters and a three-column card grid
// (one column of white cards on mobile).
// Article access requests open in a dialog so the listing and selected filter stay in place.

export type CardPost = {
  slug: string;
  title: string;
  excerpt: string;
  topic: string;
  category: string;
  readTime: string;
  image: string;
  imagePosition?: string;
  featured: boolean;
};

export type Filter = { slug: string; label: string };

// max-md:-mr-0.5 (here and on the filters): browsers set Inter a hair wider than Figma, so without 2px of slack
// lines that just fit in the design would wrap.
function BlogCard({ post, onReadMore }: { post: CardPost; onReadMore: (post: CardPost) => void }) {
  return (
    <article className="group flex h-full min-w-0 flex-col gap-3 overflow-hidden rounded-[14px] bg-white px-3 pt-3 pb-5 md:gap-4 md:rounded-none md:bg-transparent md:p-0">
      <div className="relative h-[200px] w-full overflow-hidden rounded-[12px] bg-[#E2E2E2] md:h-[260px] md:rounded-[16px]">
        <Image
          src={post.image}
          alt=""
          fill
          sizes="(min-width: 768px) 380px, 100vw"
          className={`object-cover transition-transform duration-500 group-hover:scale-[1.03] ${post.imagePosition ?? ""}`}
        />
      </div>
      <div className="flex flex-wrap items-center gap-[10px] md:gap-3">
        <span className={TOPIC_TAG}>{post.topic}</span>
        <span
          className={`${INTER} text-[12px] leading-[15px] text-[#111111]/[0.48] md:text-[14px] md:leading-[1.4] md:font-medium md:text-[#5C5C5C]`}
        >
          {post.readTime}
        </span>
      </div>
      <h3 className={`${ANTON} m-0 text-[24px] md:min-h-[2.2em] leading-none uppercase text-[#111111] md:text-[28px] md:leading-[1.1] md:text-[#333333]`}>
        {post.title}
      </h3>
      <p className={`${INTER} m-0 flex-1 text-[16px] max-md:-mr-0.5 md:flex-none leading-[22px] text-[#111111]/[0.64] md:leading-[22px] md:text-[#5C5C5C]`}>
        {post.excerpt}
      </p>
      <button type="button" onClick={() => onReadMore(post)} className={`${TEXT_LINK} self-start`}>
        Read More
        <PageArrow mobile="12" />
      </button>
    </article>
  );
}

export function LatestBlogs({ posts, filters, initial }: { posts: CardPost[]; filters: Filter[]; initial: string }) {
  const [active, setActive] = useState(initial);
  const [selectedPost, setSelectedPost] = useState<CardPost | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (!selectedPost) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedPost(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedPost]);

  // Only Business articles need the access form (resourcesData GATED_CATEGORY); the rest open directly.
  // A Business article already unlocked this session also opens straight away.
  const openPost = (post: CardPost) => {
    let unlocked = post.category !== "business";
    try {
      unlocked ||= sessionStorage.getItem(unlockKey(post.slug)) === "unlocked";
    } catch {
      // Storage blocked: ask for access as usual.
    }
    if (unlocked) router.push(`/resources/${encodeURIComponent(post.slug)}`);
    else setSelectedPost(post);
  };

  // "All" leaves out the featured article shown above; a category shows every article in it.
  const shown = active === "all" ? posts.filter((p) => !p.featured) : posts.filter((p) => p.category === active);

  const choose = (slug: string) => {
    setActive(slug);
    const url = slug === "all" ? window.location.pathname : `${window.location.pathname}?category=${slug}`;
    window.history.replaceState(null, "", url);
  };

  return (
    <>
      {filters.length > 1 && (
        <div role="group" aria-label="Filter articles by category" className="flex flex-wrap items-start gap-2 max-md:-mr-0.5">
          {[{ slug: "all", label: "All" }, ...filters].map((f) => {
            const on = f.slug === active;
            return (
              <button
                key={f.slug}
                type="button"
                aria-pressed={on}
                onClick={() => choose(f.slug)}
                className={`${INTER} rounded-[4px] py-[10px] ${f.slug === "business" ? "px-[9px]" : "px-[14px]"} text-[12px] leading-[15px] font-medium whitespace-nowrap transition-colors md:px-[18px] md:text-[14px] md:leading-[1.4] ${
                  on
                    ? "bg-[#111111] text-white"
                    : "border border-[#111111]/[0.12] bg-white text-[#111111] hover:text-[#111111] md:border-0 md:text-[#5C5C5C]"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      )}
      <ul className="m-0 grid list-none grid-cols-1 gap-x-8 gap-y-[14px] p-0 md:grid-cols-3 md:gap-y-12">
        {shown.map((post) => (
          <li key={post.slug} className="min-w-0">
          <BlogCard post={post} onReadMore={openPost} />
          </li>
        ))}
      </ul>
      {shown.length === 0 && (
        <p className={`${INTER} m-0 text-[14px] leading-[1.5] text-[#5C5C5C] md:leading-[22px] md:text-[16px]`}>
          New articles in this category are on their way. Check back soon.
        </p>
      )}
      {selectedPost && typeof document !== "undefined" && createPortal(
        <div
          className="fixed inset-0 z-[1000] overflow-y-auto overscroll-contain bg-black/60"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedPost(null);
          }}
        >
          <div
            className="flex min-h-full items-center justify-center md:p-8"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelectedPost(null);
            }}
          >
            <ResourceAccessPanel
              key={selectedPost.slug}
              slug={selectedPost.slug}
              topic={selectedPost.topic}
              title={selectedPost.title}
              onClose={() => setSelectedPost(null)}
              onSuccess={() => router.push(`/resources/${encodeURIComponent(selectedPost.slug)}`)}
            />
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
