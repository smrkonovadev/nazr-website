import Image from "@/components/ui/ZoomImage";
import { NazrLabel } from "@/components/home/shared";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, relatedPosts, type Block, type Post } from "../posts";
import { ORGANIZATION_ID } from "@/lib/seo";
import { CoverShareButton, ShareRail } from "./ShareRail";
import {
  ANTON,
  ARROW_ON,
  Arrow,
  BUTTON_OUTLINE,
  BUTTON_PRIMARY,
  EYEBROW,
  INTER,
  PILL,
  SECTION_TITLE,
  TAG_PILL,
  TEXT_LINK,
  TOPIC_PILL,
} from "./articleUi";

// Figma WebReDesign "BlogPage - Desktop" (1022:49229, the md: classes) and "BlogPage - Mobile"
// (1022:49466, the base classes), between the site header and footer: 01 header and cover,
// 02 body with the share rail, 03 key takeaways, 04 related articles, 05 Explore NAZR and
// 06 the final call to action.

/** Text with links written as [label](href): site paths use Link, other addresses a plain link. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)\s]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
        if (!m) return part;
        const [, label, href] = m;
        const cls = "font-medium text-[#E6007E] underline underline-offset-2 hover:text-[#C4006B]";
        return href.startsWith("/") ? (
          <Link key={i} href={href} className={cls}>
            {label}
          </Link>
        ) : (
          <a key={i} href={href} className={cls}>
            {label}
          </a>
        );
      })}
    </>
  );
}

const BODY = `${INTER} m-0 text-[16px] leading-[22px] text-[#111111e0] md:text-[#252525]`;
/** Secondary text: #111 at 64% on mobile. */
const MUTED = "text-[#111111a3] md:text-[#5C5C5C]";

/* ---------- 01 Blog Header (494:6840 / mobile 494:6995) ---------- */

function ArticleHeader({ post, basePath = "/blog" }: { post: Post; basePath?: string }) {
  return (
    <header className="flex w-full flex-col gap-6 bg-white px-4 pt-6 pb-8 md:gap-10 md:px-[120px] md:pt-12 md:pb-16">
      <div className="flex flex-col gap-4 md:w-[1040px] md:gap-6">
        <Link
          href="/resources"
          className={`${INTER} self-start text-[14px] leading-[1.4] font-medium whitespace-pre text-[#E6007E] hover:underline hover:underline-offset-2`}
        >
          <span aria-hidden="true">{"‹  "}</span>
          Back to Resources
        </Link>
        <div className="flex items-center justify-center gap-3 md:justify-start">
          <span className={TOPIC_PILL}>{post.topic}</span>
          <span className={`${INTER} text-[14px] leading-[1.4] font-medium text-[#111111]`}>{post.readTime}</span>
        </div>
        {post.kicker && <p className={`${EYEBROW} -mb-1 text-center text-[#E6007E] md:mb-[-8px] md:text-left`}>{post.kicker}</p>}
        <h1 className={`${ANTON} m-0 text-center text-[48px] leading-none uppercase text-[#111111] md:text-left md:text-[80px] md:leading-[1.16]`}>{post.title}</h1>
        <p className={`${INTER} m-0 text-center text-[14px] leading-[1.6] ${MUTED} md:leading-[22px] md:text-left md:text-[18px]`}>{post.excerpt}</p>
        <div className={`${INTER} flex flex-wrap items-center justify-center gap-2 text-[12px] ${MUTED} md:justify-start md:gap-3 md:text-[14px]`}>
          <Image src="/images/blog/nazr-avatar.webp" alt="" width={40} height={40} className="size-8 shrink-0 rounded-full md:size-10" />
          <span className="leading-[1.4] font-medium text-[#111111]">By {post.author ?? "NAZR"}</span>
          {post.date && (
            <>
              <span aria-hidden="true" className="leading-[1.55]">
                ·
              </span>
              <span className="leading-[1.55]">{post.date}</span>
            </>
          )}
          <span aria-hidden="true" className="leading-[1.55]">
            ·
          </span>
          <span className="leading-[1.55]">{post.readTime}</span>
        </div>
      </div>
      {/* 1200 x 540 on desktop, 361 x 240 with a share button on mobile. */}
      <div className="group relative h-[240px] w-full overflow-hidden rounded-[12px] bg-[#F5F5F5] md:h-[540px] md:rounded-[24px]">
        <Image
          src={post.cover ?? post.image}
          alt={post.coverAlt ?? post.imageAlt}
          fill
          priority
          sizes="(min-width: 768px) 1200px, 100vw"
          className={`object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05] ${post.coverPosition ?? ""}`}
        />
        <CoverShareButton url={`${SITE_URL}${basePath}/${post.slug}`} title={post.title} />
      </div>
    </header>
  );
}

/* ---------- 02 Article Content (494:6860 / mobile 494:7009) ---------- */

function ArticleBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "lead":
      return <p className={`${INTER} m-0 text-[16px] leading-[1.3] font-semibold text-[#111111] md:text-[22px] md:font-bold`}><RichText text={block.text} /></p>;
    case "p":
      return (
        <p className={BODY}>
          <RichText text={block.text} />
        </p>
      );
    case "h2":
      return <h2 className={`${ANTON} m-0 text-[24px] leading-none uppercase text-[#111111] md:text-[64px] md:leading-[0.95]`}>{block.text}</h2>;
    case "h3":
      return <h3 className={`${ANTON} m-0 text-[22px] leading-[1.05] uppercase text-[#111111] md:text-[36px] md:leading-none`}>{block.text}</h3>;
    case "tip":
      return (
        <aside className="flex flex-col gap-2 rounded-[14px] border-l-4 border-[#E6007E] bg-[#F5F5F5] p-5 md:rounded-[12px] md:px-7 md:py-6">
          <p className={`${EYEBROW} text-[#E6007E]`}>{block.label}</p>
          <p className={`${INTER} m-0 text-[14px] leading-[1.4] md:leading-[22px] font-semibold text-[#111111] md:text-[18px]`}>
            <RichText text={block.text} />
          </p>
        </aside>
      );
    case "list":
      return (
        <ul className="m-0 flex list-none flex-col gap-3 p-0 md:gap-[14px]">
          {block.items.map((item) => (
            <li key={item} className="flex gap-[14px]">
              <span aria-hidden="true" className="mt-[7px] size-2 shrink-0 rounded-full bg-[#E6007E] md:mt-[9px]" />
              <span className={`${BODY} min-w-0 flex-1`}>
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "figure":
      return (
        <figure className="m-0 flex flex-col gap-3">
          <div className="group relative h-[240px] w-full overflow-hidden rounded-[12px] bg-[#F5F5F5] md:h-[440px] md:rounded-[16px]">
            <Image src={block.src} alt={block.alt} fill sizes="(min-width: 768px) 720px, 100vw" className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]" />
          </div>
          {block.caption && <figcaption className={`${INTER} text-[12px] leading-[1.5] text-[#1111117a] md:text-[#8A8A8A]`}>{block.caption}</figcaption>}
        </figure>
      );
    case "quote":
      return (
        <blockquote className="m-0 border-l-4 border-[#E6007E] py-1 pl-4 md:py-2 md:pl-7">
          <p className={`${ANTON} m-0 text-[32px] leading-[1.05] uppercase text-[#111111] md:text-[64px]`}>&quot;{block.text}&quot;</p>
        </blockquote>
      );
  }
}

function ArticleBody({ post, basePath = "/blog" }: { post: Post; basePath?: string }) {
  return (
    <div className="w-full bg-white px-4 pb-12 md:px-[120px] md:pt-6 md:pb-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-center md:gap-20">
        <ShareRail url={`${SITE_URL}${basePath}/${post.slug}`} title={post.title} />
        <div className="flex min-w-0 flex-col gap-5 md:w-[720px] md:shrink-0 md:gap-7">
          {post.body.map((block, i) => (
            <ArticleBlock key={i} block={block} />
          ))}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className={`${INTER} text-[14px] leading-[1.4] font-medium text-[#1111117a] md:text-[#8A8A8A]`}>Tags:</span>
              {/* contents so the tags wrap under the label, as one row */}
              <ul className="m-0 contents list-none p-0">
                {post.tags.map((tag) => (
                  <li key={tag} className={TAG_PILL}>
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        {/* Balances the share rail so the article column sits in the middle. */}
        <div aria-hidden="true" className="hidden md:block md:w-[160px] md:shrink-0" />
      </div>
    </div>
  );
}

/* ---------- 03 Key Takeaways (494:6922 / mobile 494:7065) ---------- */

function KeyTakeaways({ items }: { items: string[] }) {
  return (
    <section aria-labelledby="takeaways-heading" className="w-full bg-white px-4 pb-12 md:flex md:justify-center md:px-[120px] md:pb-24">
      <div className="flex flex-col gap-4 rounded-[16px] bg-[#111111] px-5 py-8 md:w-[960px] md:gap-7 md:rounded-[24px] md:px-14 md:py-12">
        <div className="flex flex-col gap-4 md:gap-7">
          <p className={`translate-y-[0px] md:translate-y-[12px] ${EYEBROW} text-[#E6007E]`}>Key takeaways</p>
          <h2 id="takeaways-heading" className={`${SECTION_TITLE} text-white`}>
            The short version
          </h2>
        </div>
        <ol className="m-0 flex list-none flex-col p-0 md:gap-7">
          {items.map((item, i) => (
            <li
              key={item}
              className="flex items-start gap-4 border-t border-[#ffffff1f] pt-[14px] pb-4 last:pb-0 md:items-center md:gap-[18px] md:border-[#252525] md:pt-4 md:pb-0"
            >
              {/* Fixed width on desktop so the four lines start together. */}
              <span className={`${ANTON} shrink-0 text-[24px] leading-none text-[#E6007E] md:w-[32px] md:text-[32px]`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={`${INTER} min-w-0 flex-1 text-[14px] leading-[1.6] text-white md:leading-[22px] md:text-[18px]`}>{item}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- FAQ: each question opens on its own; the FAQPage data is in ArticleSchema ---------- */

function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section aria-labelledby="faq-heading" className="w-full bg-white px-4 pb-12 md:flex md:justify-center md:px-[120px] md:pb-24">
      <div className="flex flex-col gap-4 md:w-[960px] md:gap-8">
        <div className="flex flex-col gap-3 md:gap-4">
          <p className={`${EYEBROW} text-[#E6007E]`}>FAQ</p>
          <h2 id="faq-heading" className={`${SECTION_TITLE} text-[#111111]`}>
            Frequently asked questions
          </h2>
        </div>
        <ul className="m-0 flex list-none flex-col p-0">
          {items.map(({ q, a }) => (
            <li key={q} className="border-t border-[#E2E2E2] last:border-b">
              <details className="group/faq">
                <summary className={`${INTER} flex cursor-pointer list-none items-start justify-between gap-4 py-4 text-[16px] leading-[1.35] font-semibold text-[#111111] md:py-6 md:text-[20px] [&::-webkit-details-marker]:hidden`}>
                  <h3 className="m-0 text-inherit [font:inherit]">{q}</h3>
                  <span
                    aria-hidden="true"
                    className="mt-[2px] flex size-6 shrink-0 items-center justify-center rounded-full bg-[#F5F5F5] text-[18px] leading-none text-[#E6007E] transition-transform group-open/faq:rotate-45 md:size-8 md:text-[22px]"
                  >
                    +
                  </span>
                </summary>
                <p className={`${BODY} pb-5 md:max-w-[820px] md:pb-7`}>{a}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 04 Related Articles (494:6938 / mobile 494:7082) ---------- */

function RelatedCard({ post, basePath = "/blog" }: { post: Post; basePath?: string }) {
  return (
    <Link href={`${basePath}/${post.slug}`} className="group flex flex-col gap-3 md:h-full md:gap-4">
      <div className="relative h-[200px] shrink-0 w-full overflow-hidden rounded-[12px] bg-[#E2E2E2] md:h-[260px] md:rounded-[16px]">
        <Image
          src={post.thumb ?? post.image}
          alt=""
          fill
          sizes="(min-width: 768px) 380px, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex items-center gap-3">
        <span className={TOPIC_PILL}>{post.topic}</span>
        <span className={`${INTER} text-[14px] leading-[1.4] font-medium text-[#111111]`}>{post.readTime}</span>
      </div>
      <h3 className={`${ANTON} m-0 text-[24px] leading-[1.07] uppercase text-[#111111] md:text-[32px] md:leading-none`}>{post.shortTitle}</h3>
      <p className={`${INTER} m-0 text-[16px] leading-[22px] ${MUTED} md:text-[16px]`}>{post.summary}</p>
      {/* md:mt-auto: the links share one line across the row, however long each title and summary is. */}
      <span className={`${TEXT_LINK} max-md:!gap-1 md:mt-auto`}>
        Read More
        <Arrow className={ARROW_ON} />
      </span>
    </Link>
  );
}

function RelatedArticles({ posts, basePath = "/blog" }: { posts: Post[]; basePath?: string }) {
  return (
    <section aria-labelledby="related-heading" className="flex w-full flex-col gap-6 bg-white px-4 py-12 md:gap-12 md:bg-[#F5F5F5] md:px-[120px] md:py-24">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3">
          <p className={`translate-y-[-4px] md:translate-y-[-4px] ${EYEBROW} text-[#E6007E]`}>Related articles</p>
          <h2 id="related-heading" className={`${SECTION_TITLE} text-[#111111]`}>
            Keep reading
          </h2>
        </div>
        <Link href="/resources" className={`${TEXT_LINK} group self-start max-md:!gap-1 md:self-auto`}>
          View all articles
          <Arrow className={ARROW_ON} />
        </Link>
      </div>
      <ul className="m-0 flex list-none flex-col gap-[14px] p-0 md:flex-row md:items-stretch md:gap-8">
        {posts.map((p) => (
          <li key={p.slug} className="min-w-0 border-b border-[#E2E2E2] pb-5 last:border-0 last:pb-0 md:flex-1 md:border-0 md:pb-0">
            <RelatedCard post={p} basePath={basePath} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- 05 Explore NAZR (494:6972 / mobile 494:7115) ---------- */

// Product shots are cut out with stickers around them; on desktop Figma's drop shadow follows their outline.
// Mobile shows both in a 120 x 140 frame. Figma stretches Sip Check to show all its stickers; here the
// shot keeps its proportions and is placed over the same span instead (frame, contained).
const PRODUCTS = [
  {
    name: "On Me",
    text: "A safety spray that clips onto your bag as a charm, always within reach.",
    image: "/images/blog/on-me-stickers.webp",
    alt: "On Me safety spray bag charm with stickers",
    box: "h-[140px] w-[120px] md:h-[220px] md:w-[240px]",
    frame: "inset-0",
    fit: "object-cover object-center",
  },
  {
    name: "Sip Check",
    text: "An anti-spiking sticker that seals over your glass. Peel, seal, sip, discard.",
    image: "/images/blog/sip-check-stickers.webp",
    alt: "Sip Check anti-spiking sticker with stickers",
    box: "h-[140px] w-[120px] md:h-[232px] md:w-[222px]",
    frame: "inset-y-0 left-[-4.36%] w-[118.17%] md:left-0 md:w-full",
    fit: "object-contain md:object-cover md:object-[24%_50%]",
  },
];

function ExploreNazr() {
  return (
    <section aria-labelledby="explore-heading" className="flex w-full flex-col gap-6 bg-[#F5F5F5] px-4 py-12 md:gap-12 md:bg-white md:px-[120px] md:py-24">
      <div className="flex flex-col gap-3 text-center md:text-left">
        <p className={`translate-y-[-4px] md:translate-y-[-4px] ${EYEBROW} text-[#E6007E]`}>Explore NAZR</p>
        <h2 id="explore-heading" className={`${SECTION_TITLE} text-[#111111]`}>
          Prepared never looked so good
        </h2>
      </div>
      <ul className="m-0 flex list-none flex-col gap-3 p-0 md:flex-row md:gap-6">
        {PRODUCTS.map((product) => (
          <li
            key={product.name}
            className="group flex items-center gap-4 rounded-[16px] bg-white p-4 md:h-[280px] md:min-w-0 md:flex-1 md:gap-7 md:rounded-[20px] md:bg-[#F5F5F5] md:py-6 md:pl-6 md:pr-8"
          >
            <div
              className={`relative shrink-0 overflow-hidden rounded-[12px] md:rounded-[16px] md:[filter:drop-shadow(0_4px_4px_rgba(0,0,0,0.25))] ${product.box}`}
            >
              <div className={`absolute ${product.frame}`}>
                <Image src={product.image} alt={product.alt} fill sizes="(min-width: 768px) 262px, 150px" className={`${product.fit} transition-transform duration-500 ease-out group-hover:scale-[1.06]`} />
              </div>
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-[6px] md:gap-[10px]">
              <h3 className={`${ANTON} m-0 text-[24px] leading-none uppercase text-[#111111] md:text-[32px]`}>{product.name}</h3>
              <p className={`${INTER} m-0 text-[16px] leading-[22px] ${MUTED} md:text-[16px]`}>{product.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-3 md:flex-row md:gap-4">
        <Link href="/shop" className={`${BUTTON_PRIMARY} ${PILL} group max-md:!gap-[5px]`}>
          Explore Products
          <Arrow className={ARROW_ON} />
        </Link>
        <Link href="/nazrapp" className={`${BUTTON_OUTLINE} ${PILL} group max-md:!gap-[5px]`}>
          <NazrLabel text="Discover the NAZR App" />
        </Link>
      </div>
    </section>
  );
}

/* ---------- 06 Final CTA (494:6990 / mobile 494:7135) ---------- */

function FinalCta() {
  return (
    <section aria-labelledby="final-cta-heading" className="flex w-full flex-col items-center gap-4 bg-[#111111] px-4 py-14 text-center md:gap-6 md:p-[120px]">
      <h2 id="final-cta-heading" className={`${ANTON} m-0 text-[40px] leading-none uppercase text-white md:text-[80px] md:leading-[0.92]`}>
        Stay informed. <span className="text-[#E6007E]">Stay prepared.</span>
      </h2>
      <p className={`${INTER} m-0 text-[16px] leading-[22px] text-[#ffffffb8] md:text-[#BDBDBD]`}>
        Explore more guides, research and everyday safety insights from NAZR.
      </p>
      {/* mt-6: the mobile design's 8px spacer element, plus the extra 16px gap it brings */}
      <Link href="/resources" className={`${BUTTON_PRIMARY} ${PILL} group mt-6 max-md:!gap-[5px] md:mt-0`}>
        Explore More Resources
        <Arrow className={ARROW_ON} />
      </Link>
    </section>
  );
}

/** Strips [label](href) link markup, for structured data that must match the visible text. */
const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1");

/* ---------- Structured data: BlogPosting, plus FAQPage when the article has questions ---------- */

function ArticleSchema({ post }: { post: Post }) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "BlogPosting",
      headline: post.title,
      description: post.seo?.metaDescription ?? post.excerpt,
      image: `${SITE_URL}${post.seo?.ogImage ?? post.cover ?? post.image}`,
      // A named writer once the post has one; until then the article is credited to NAZR itself.
      author: post.author ? { "@type": "Person", name: post.author } : { "@id": ORGANIZATION_ID },
      publisher: { "@id": ORGANIZATION_ID },
      ...(post.datePublished ? { datePublished: post.datePublished } : {}),
      mainEntityOfPage: url,
    },
  ];
  if (post.faq && post.faq.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: post.faq.map(({ q, a }) => ({
        "@type": "Question",
        name: plain(q),
        acceptedAnswer: { "@type": "Answer", text: plain(a) },
      })),
    });
  }
  return <JsonLd data={{ "@context": "https://schema.org", "@graph": graph }} />;
}

export function BlogArticle({ post, basePath = "/blog" }: { post: Post; basePath?: string }) {
  return (
    <div className="flex w-full flex-col">
      <ArticleSchema post={post} />
      <article className="flex w-full flex-col">
        <ArticleHeader post={post} basePath={basePath} />
        <ArticleBody post={post} basePath={basePath} />
        {post.takeaways && post.takeaways.length > 0 && <KeyTakeaways items={post.takeaways} />}
        {post.faq && post.faq.length > 0 && <Faq items={post.faq} />}
      </article>
      <RelatedArticles posts={relatedPosts(post)} basePath={basePath} />
      <ExploreNazr />
      <FinalCta />
    </div>
  );
}
