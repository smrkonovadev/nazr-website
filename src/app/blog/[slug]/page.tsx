import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/ui/Header";
import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { articleMetadata } from "@/components/blog/articleMetadata";
import { BlogArticle } from "@/components/blog/article/BlogArticle";
import { POSTS, getPost } from "@/components/blog/posts";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post ? articleMetadata(post, "blog") : {};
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
