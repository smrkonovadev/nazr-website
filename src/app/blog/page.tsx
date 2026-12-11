import type { Metadata } from "next";
import { Header } from "@/components/ui/Header";
import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { BlogArticle } from "@/components/blog/article/BlogArticle";
import { SITE_URL, getPost } from "@/components/blog/posts";

// The Blog page: Figma WebReDesign "BlogPage - Desktop" (494:6836) and "BlogPage - Mobile" (494:6994),
// which are drawn with "Soft Girl, Sharp Instincts". Every article also has its own page at
// /blog/[slug]; the Resources page (/resources) is separate and lists them all.
const BLOG_POST = "soft-girl-sharp-instincts";

export function generateMetadata(): Metadata {
  const post = getPost(BLOG_POST);
  if (!post) return {};
  const title = `${post.title} | NAZR Blog`;
  return {
    title,
    description: post.excerpt,
    // Same article as /blog/soft-girl-sharp-instincts, so search engines index that one.
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title,
      description: post.excerpt,
      url: `${SITE_URL}/blog`,
      siteName: "NAZR",
      locale: "en_IN",
      type: "article",
      images: [{ url: `${SITE_URL}${post.image}`, alt: post.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.excerpt,
    },
  };
}

export default function BlogPage() {
  const post = getPost(BLOG_POST);
  if (!post) throw new Error(`Blog post "${BLOG_POST}" is missing from posts.ts`);

  return (
    <main className="flex flex-col min-h-screen w-full bg-[#111111]">
      <DesktopScaler bgColor="#111111">
        <Header />
        <BlogArticle post={post} />
      </DesktopScaler>
    </main>
  );
}
