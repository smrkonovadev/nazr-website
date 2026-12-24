import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/ui/Header";
import { DesktopScaler } from "@/components/ui/DesktopScaler";
import { BlogArticle } from "@/components/blog/article/BlogArticle";
import { POSTS, SITE_URL, getPost, type Post } from "@/components/blog/posts";
import { JsonLd } from "@/components/seo/JsonLd";
import { ORGANIZATION_ID, breadcrumbList } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const title = post.seo?.title ?? `${post.title} | NAZR Blog`;
  const description = post.seo?.description ?? post.excerpt;
  const ogTitle = post.seo?.ogTitle ?? title;
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    robots: { index: true, follow: true },
    openGraph: {
      title: ogTitle,
      description,
      url,
      siteName: "NAZR",
      locale: "en_IN",
      type: "article",
      images: [{ url: `${SITE_URL}${post.image}`, alt: post.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
    },
  };
}

// BlogPosting and breadcrumb for one article. The author is NAZR unless the post names one, as in the
// byline. datePublished is added only when the post has a real date. FAQPage waits until an article
// shows its FAQ on the page, since the schema must match the visible text word for word.
function articleSchema(post: Post) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const published = post.date ? new Date(`${post.date} UTC`) : null;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.seo?.description ?? post.excerpt,
        image: `${SITE_URL}${post.cover ?? post.image}`,
        author: post.author
          ? { "@type": "Person", name: post.author }
          : { "@type": "Organization", name: "NAZR", url: `${SITE_URL}/` },
        publisher: { "@type": "Organization", "@id": ORGANIZATION_ID, name: "NAZR", url: `${SITE_URL}/` },
        ...(published && !Number.isNaN(published.getTime())
          ? { datePublished: published.toISOString().slice(0, 10) }
          : {}),
        articleSection: post.topic,
        ...(post.tags?.length ? { keywords: post.tags.join(", ") } : {}),
        inLanguage: "en-IN",
        mainEntityOfPage: url,
        url,
      },
      breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: post.shortTitle, path: `/blog/${post.slug}` },
      ]),
    ],
  };
}

// Figma WebReDesign "BlogPage - Desktop" (node 494:6836). The footer comes from the root layout.
export default async function BlogArticlePage({ params }: Params) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <main className="flex flex-col min-h-screen w-full bg-[#111111]">
      <JsonLd data={articleSchema(post)} />
      <DesktopScaler bgColor="#111111">
        <Header />
        <BlogArticle post={post} />
      </DesktopScaler>
    </main>
  );
}
