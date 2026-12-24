import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/ui/Header";
import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { articleMetadata } from "@/components/blog/articleMetadata";
import { BlogArticle } from "@/components/blog/article/BlogArticle";
import { POSTS, getPost } from "@/components/blog/posts";
import { ArticleAccessGate } from "@/components/resources/ArticleAccessGate";
import { isGated } from "@/components/resources/resourcesData";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post ? articleMetadata(post, "resources") : {};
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
