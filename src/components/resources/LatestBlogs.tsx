"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ANTON, Arrow, INTER, TEXT_LINK, TOPIC_TAG } from "./ui";

// "03 Latest Blogs" (Figma 426:18764, mobile 426:19765): category filters and a three-column card grid
// (one column of white cards on mobile).
// Each card opens the article's own page; full articles never sit on this page.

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

function BlogCard({ post }: { post: CardPost }) {
  return (
    <Link
      href={`/resources/${post.slug}`}
      className="group flex flex-col gap-3 rounded-[14px] bg-white px-3 pt-3 pb-5 md:gap-4 md:rounded-none md:bg-transparent md:p-0"
    >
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
          className={`${INTER} text-[12px] leading-normal text-[#111111]/[0.48] md:text-[14px] md:leading-[1.4] md:font-medium md:text-[#5C5C5C]`}
        >
          {post.readTime}
        </span>
      </div>
      <h3 className={`${ANTON} m-0 text-[24px] leading-none uppercase text-[#111111] md:text-[28px] md:leading-[1.1] md:text-[#333333]`}>
        {post.title}
      </h3>
      <p className={`${INTER} m-0 text-[14px] leading-[1.5] text-[#111111]/[0.64] md:text-[16px] md:leading-[1.6] md:text-[#5C5C5C]`}>
        {post.excerpt}
      </p>
      <span className={TEXT_LINK}>
        Read More
        <Arrow className="transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

export function LatestBlogs({ posts, filters, initial }: { posts: CardPost[]; filters: Filter[]; initial: string }) {
  const [active, setActive] = useState(initial);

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
        <div role="group" aria-label="Filter articles by category" className="flex flex-wrap gap-2">
          {[{ slug: "all", label: "All" }, ...filters].map((f) => {
            const on = f.slug === active;
            return (
              <button
                key={f.slug}
                type="button"
                aria-pressed={on}
                onClick={() => choose(f.slug)}
                className={`${INTER} rounded-full px-[14px] py-[10px] text-[12px] leading-normal font-medium whitespace-nowrap transition-colors md:px-[18px] md:text-[14px] md:leading-[1.4] ${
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
            <BlogCard post={post} />
          </li>
        ))}
      </ul>
    </>
  );
}
