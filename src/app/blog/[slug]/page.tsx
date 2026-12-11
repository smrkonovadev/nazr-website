import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/ui/Header";
import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { BlogArticle } from "@/components/blog/article/BlogArticle";
import { POSTS, SITE_URL, getPost } from "@/components/blog/posts";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const title = `${post.title} | NAZR Blog`;
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title,
      description: post.excerpt,
      url,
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

// Figma WebReDesign "BlogPage - Desktop" (node 494:6836). The footer comes from the root layout.
export default async function BlogArticlePage({ params }: Params) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <main className="flex flex-col min-h-screen w-full bg-[#111111]">
      <DesktopScaler bgColor="#111111">
        <Header />
        <BlogArticle post={post} />
      </DesktopScaler>
    </main>
  );
}
