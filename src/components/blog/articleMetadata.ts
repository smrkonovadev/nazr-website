import type { Metadata } from "next";
import { SITE_URL, type Post } from "./posts";

/**
 * Page metadata for an article. /blog/<slug> is the canonical copy; /resources/<slug> shows the same
 * article and points search engines back to it. The post's seo settings win over its title and excerpt.
 */
export function articleMetadata(post: Post, section: "blog" | "resources"): Metadata {
  const fallbackTitle = `${post.title} | NAZR ${section === "blog" ? "Blog" : "Resources"}`;
  const title = post.seo?.metaTitle ?? fallbackTitle;
  const description = post.seo?.metaDescription ?? post.excerpt;
  const shareTitle = post.seo?.ogTitle ?? title;
  const image = post.seo?.ogImage
    ? { url: `${SITE_URL}${post.seo.ogImage}`, width: 1200, height: 630, alt: post.coverAlt ?? post.imageAlt }
    : { url: `${SITE_URL}${post.image}`, alt: post.imageAlt };
  return {
    // absolute: used exactly as written
    title: { absolute: title },
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    robots: { index: true, follow: true },
    openGraph: {
      title: shareTitle,
      description,
      url: `${SITE_URL}/${section}/${post.slug}`,
      siteName: "NAZR",
      locale: "en_IN",
      type: "article",
      ...(post.datePublished ? { publishedTime: post.datePublished } : {}),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [image.url],
    },
  };
}
