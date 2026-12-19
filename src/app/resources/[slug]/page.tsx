import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/ui/Header";
import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { BlogArticle } from "@/components/blog/article/BlogArticle";
import { POSTS, SITE_URL, getPost } from "@/components/blog/posts";
import { ArticleAccessGate } from "@/components/resources/ArticleAccessGate";
import { isGated } from "@/components/resources/resourcesData";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const title = `${post.title} | NAZR Resources`;
  const url = `${SITE_URL}/resources/${post.slug}`;
  return {
    title,
    description: post.excerpt,
    // Same article as /blog/<slug>, but behind the access form here, so the open blog copy is the canonical one.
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

export default async function ResourceArticlePage({ params }: Params) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <main className="flex flex-col min-h-screen w-full bg-[#111111]">
      <DesktopScaler bgColor="#111111">
        <Header />
        {isGated(post.topic) ? (
          <ArticleAccessGate slug={post.slug} topic={post.topic} title={post.title}><BlogArticle post={post} basePath="/resources" /></ArticleAccessGate>
        ) : (
          <BlogArticle post={post} basePath="/resources" />
        )}
      </DesktopScaler>
    </main>
  );
}
