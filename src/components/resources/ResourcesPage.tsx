import { HeroIntroStart } from "@/components/home/HeroIntroStart";
import Image from "@/components/ui/ZoomImage";
import { NazrLabel } from "@/components/home/shared";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { POSTS, type Post } from "@/components/blog/posts";
import { bebas } from "./fonts";
import { LatestBlogs, type CardPost } from "./LatestBlogs";
import { CATEGORIES, GUIDES, articleCount, categorySlug, postsIn, type Guide } from "./resourcesData";
import {
  ANTON,
  BUTTON_OUTLINE_LIGHT,
  BUTTON_PRIMARY,
  BUTTON_PRIMARY_FIT,
  Eyebrow,
  INTER,
  OUTLINE_TAG,
  PageArrow,
} from "./ui";

// Figma WebReDesign "ResourcesPage - Desktop" (node 1022:48027, the md: classes) and "ResourcesPage - Mobile"
// (1022:48315, the base classes), between the site header and footer: 01 hero, 02 featured blog, 03 latest blogs,
// 04 explore by category, 05 safety guides and downloads, 06 resources for organisations, 07 final call to action.

/** Anton on mobile, Bebas Neue on desktop (the desktop design's category, guide cover and closing headings). */
const DISPLAY = `${ANTON} md:font-[family-name:var(--font-bebas)]`;

/** "View All" (mobile 426:19771): a 44px outline sized to its label; md: is BUTTON_OUTLINE's desktop pill. */
const VIEW_ALL = `${INTER} inline-flex h-[44px] items-center justify-center gap-[10px] rounded-[4px] border-[1.5px] border-[#111111] px-6 text-[15px] leading-none font-semibold whitespace-nowrap text-[#111111] transition-colors hover:bg-[#111111] hover:text-white md:h-auto md:pl-7 md:pr-6 md:py-4 md:leading-[1.2]`;

// 05 Safety Guides & Downloads is hidden for now. Set to true to bring it back (and mention the guides in the hero
// copy and the header's More menu again).
const SHOW_GUIDES: boolean = false;

/* ---------- 01 Hero (426:18744) ---------- */

function Hero() {
  return (
    <section aria-labelledby="resources-heading" className="hero-intro w-full bg-[#111111] px-4 pt-6 pb-12 md:px-[120px] md:py-[100px]">
      <HeroIntroStart />
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-16">
        <div className="flex flex-col items-center gap-4 text-center md:w-[596px] md:shrink-0 md:items-start md:gap-6 md:text-left">
          <div className="flex flex-col items-center gap-4 md:items-start md:gap-6">
            <Eyebrow className="hero-rise [--d:0ms] md:translate-y-[8px]">Resources &amp; Insights</Eyebrow>
            {/* The homepage hero intro (globals.css): "Knowledge is power." rises, then "Stay informed." and
                "Stay prepared." stomp down one after the other. Each word is its own box, because only boxes can
                move and the phrases wrap across lines. The headline jolts as each lands: the h1 for the first, the span inside for the second. */}
            <h1 id="resources-heading" className={`hero-thud [--d:930ms] ${ANTON} m-0 text-[48px] leading-none uppercase text-white md:text-[90px] md:leading-[0.92]`}>
              <span className="hero-thud [--d:1680ms] block">
                <span className="hero-rise [--d:0ms] inline-block">Knowledge</span>{" "}
                <span className="hero-rise [--d:0ms] inline-block">is</span>{" "}
                <span className="hero-rise [--d:0ms] inline-block">power.</span>{" "}
                <span className="hero-stare [--d:600ms] inline-block">Stay</span>{" "}
                <span className="hero-stare [--d:600ms] inline-block">informed.</span>{" "}
                <span className="hero-stare [--d:1350ms] inline-block text-[#E6007E]">Stay</span>{" "}
                <span className="hero-stare [--d:1350ms] inline-block text-[#E6007E]">prepared.</span>
              </span>
            </h1>
          </div>
          <p className={`hero-rise [--d:0ms] ${INTER} m-0 text-[16px] leading-[22px] text-white/[0.72] md:leading-[22px] md:text-[#BDBDBD]`}>
            Blogs and safety tips on personal safety, drink safety and everyday awareness, all in one place.
          </p>
          <Link href="#latest" className={`hero-fade [--d:0ms] ${BUTTON_PRIMARY_FIT} group`}>
            Explore Resources
            <PageArrow />
          </Link>
        </div>
        {/* The photo leads on mobile. */}
        <div className="group relative order-first h-[300px] w-full overflow-hidden rounded-[12px] md:order-none md:h-[560px] md:w-[540px] md:shrink-0 md:rounded-[24px]">
          <Image
            src="/images/resources/hero-safety-guide.webp"
            alt="A woman ticking off a safety guide at a café table, beside the NAZR app on a phone and an ON ME spray"
            fill
            priority
            sizes="(min-width: 768px) 540px, 100vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
        </div>
      </div>
    </section>
  );
}

/* ---------- 02 Featured Blog (426:18752) ---------- */

function FeaturedBlog({ post }: { post: Post }) {
  return (
    <section aria-label="Featured blog" className="flex w-full flex-col items-center gap-5 bg-white px-4 py-12 md:items-start md:gap-5 md:px-[120px] md:pt-[134px] md:pb-[129px]">
      <p className="sec-eyebrow sec-dash-mobile">Featured Blog</p>
      {/* Figma's card is 1220 wide (527 image + 693 copy), 20px past the right margin. */}
      <Link
        href={`/resources/${post.slug}`}
        className="group flex flex-col gap-4 overflow-hidden rounded-[14px] border border-[#111111]/[0.12] bg-[#F5F5F5] px-3 pt-3 pb-4 md:h-[534px] md:w-[1220px] md:max-w-none md:flex-row md:gap-0 md:rounded-[24px] md:border-0 md:p-0"
      >
        <div className="relative h-[240px] w-full shrink-0 overflow-hidden rounded-[12px] md:h-full md:w-[527px] md:rounded-none">
          <Image
            src={post.thumb ?? post.image}
            alt={post.imageAlt}
            fill
            // The 16:9 photo fills a 527 x 534 box, so it is drawn about 950px wide.
            sizes="(min-width: 768px) 950px, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
        <div className="flex min-w-0 flex-col items-start justify-center gap-3 px-1 md:flex-1 md:gap-4 md:px-12">
          <div className="flex flex-col items-start gap-2 md:flex-row md:flex-wrap md:items-center md:gap-[10px]">
            <span className={OUTLINE_TAG}>{post.topic}</span>
            <span className={`${INTER} text-[12px] leading-[15px] text-[#111111]/[0.48] md:leading-[1.5] md:text-[#5C5C5C]`}>
              {post.date ? `${post.date}  ·  ${post.readTime}` : post.readTime}
            </span>
          </div>
          <h2 className={`${ANTON} m-0 text-[28px] leading-none uppercase text-[#111111] md:text-[64px] md:leading-[0.95]`}>{post.title}</h2>
          <p className={`${INTER} m-0 text-[16px] leading-[1.5] text-[#111111]/[0.64] md:leading-[1.6] md:text-[#5C5C5C]`}>
            {post.seo?.description ?? post.excerpt}
          </p>
          <span className={BUTTON_PRIMARY}>
            Read Article
            <PageArrow />
          </span>
        </div>
      </Link>
    </section>
  );
}

/* ---------- 03 Latest Blogs (426:18764) ---------- */

function toCard(post: Post): CardPost {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.seo?.description ?? post.excerpt,
    topic: post.topic,
    category: categorySlug(post.topic),
    readTime: post.readTime,
    image: post.card ?? post.thumb ?? post.image,
    imagePosition: post.card ? post.cardPosition : undefined,
    featured: post.featured,
  };
}

function LatestSection({ category }: { category: string }) {
  // Filters only for categories that have articles ("show if enough articles").
  // Business always shows (after Everyday Awareness), even before its first article is published.
  const filters = CATEGORIES.filter((c) => c.slug === "business" || postsIn(c.slug).length > 0).map(({ slug, label }) => ({ slug, label }));
  const initial = filters.some((f) => f.slug === category) ? category : "all";

  return (
    <section id="latest" aria-labelledby="latest-heading" className="flex w-full scroll-mt-4 flex-col gap-5 bg-[#F5F5F5] px-4 py-14 md:gap-12 md:px-[120px] md:py-[120px]">
      <div className="flex flex-col items-center gap-4 text-center md:flex-row md:items-end md:justify-between md:gap-6 md:text-left">
        <div className="flex flex-col items-center md:items-start">
          <p className="sec-eyebrow sec-dash-mobile">Latest Articles</p>
          <h2 id="latest-heading" className="sec-title text-[#111111]">
            Fresh from the NAZR blog.
          </h2>
        </div>
        <Link href="/blog" className={`${VIEW_ALL} group`}>
          View All
          <PageArrow />
        </Link>
      </div>
      {/* key: a category card link to another category starts the grid on that filter */}
      <LatestBlogs key={initial} posts={POSTS.map(toCard)} filters={filters} initial={initial} />
    </section>
  );
}

/* ---------- 04 Explore by Category (426:18846) ---------- */

function ExploreByCategory() {
  const cards = CATEGORIES.filter((c) => c.image);
  return (
    <section aria-labelledby="category-heading" className={`flex w-full flex-col gap-5 bg-[#111111] px-4 pt-14 md:gap-12 md:px-[120px] md:pt-[120px] ${
        // Without the white guides section, the closing section (also black) follows and brings its own top padding.
        SHOW_GUIDES ? "pb-14 md:pb-[115px]" : ""
      }`}
    >
      <div className="flex flex-col items-center text-center md:items-start md:text-left">
        <p className="sec-eyebrow sec-dash-mobile">Explore by Category</p>
        <h2 id="category-heading" className="sec-title text-white">
          Find what matters to you.
        </h2>
      </div>
      <ul className="m-0 grid list-none grid-cols-2 gap-[10px] p-0 md:grid-cols-4 md:gap-5">
        {cards.map((c) => {
          const count = postsIn(c.slug).length;
          return (
            <li key={c.slug} className="min-w-0">
              <Link
                href={`/resources?category=${c.slug}#latest`}
                className="group relative flex h-full flex-col overflow-hidden rounded-[14px] bg-white/[0.06] md:h-[336px] md:rounded-[20px] md:bg-[#252525]"
              >
                <div className="relative h-[150px] w-full overflow-hidden md:h-[240px]">
                  <Image
                    src={c.image!}
                    alt={c.imageAlt ?? ""}
                    fill
                    sizes="(min-width: 768px) 285px, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex min-h-[84px] flex-1 flex-col justify-between gap-[6px] pt-3 pr-12 pb-[14px] pl-3 md:min-h-0 md:flex-row md:items-center md:justify-between md:gap-0 md:px-[22px] md:pt-5 md:pb-[22px]">
                  <div className="flex min-w-0 flex-col gap-[6px] md:shrink-0 md:gap-1">
                    <h3 className={`${DISPLAY} m-0 text-[18px] leading-none uppercase text-white md:text-[32px] md:whitespace-nowrap`}>
                      {c.label}
                    </h3>
                    <p className={`${INTER} m-0 text-[12px] leading-[15px] text-white/[0.48] md:leading-[1.5] md:text-[#BDBDBD]`}>
                      {articleCount(count)}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="icon-grad absolute right-[10px] bottom-3 flex size-8 shrink-0 items-center justify-center rounded-full bg-[#E6007E] text-white transition-transform group-hover:translate-x-0.5 md:static md:size-10"
                  >
                    <ArrowRight size={18} strokeWidth={2} absoluteStrokeWidth className="hidden md:block" />
                    <span className="block h-[10px] w-3 bg-current [mask-image:url(/images/resources/arrow-12x10.svg)] [mask-repeat:no-repeat] md:hidden" />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ---------- 05 Safety Guides & Downloads (426:18884) ---------- */

// Mobile (426:19908): cover and copy side by side over a full-width Download button. On desktop the wrapper
// is display: contents, so cover, copy and button sit in one row.
const GUIDE_CHIP = `${INTER} inline-flex items-center rounded-full px-[10px] py-[6px] text-[11px] leading-[13px] font-semibold tracking-[1.76px] uppercase whitespace-nowrap md:text-[12px] md:leading-[1.2] md:tracking-[1.68px]`;

function GuideRow({ guide }: { guide: Guide }) {
  const free = guide.access?.toLowerCase() === "free";
  const downloadClass = `${INTER} inline-flex h-[46px] w-full shrink-0 items-center justify-center gap-[10px] rounded-[4px] bg-[#E6007E] px-6 text-[15px] leading-[1.2] font-semibold text-white transition-colors hover:bg-[#C4006B] md:h-auto md:w-auto md:gap-2 md:py-[14px] md:pr-[22px] md:pl-5`;
  return (
    <li className="flex flex-col gap-[14px] rounded-[14px] bg-[#F5F5F5] p-4 md:flex-row md:items-center md:gap-7 md:rounded-[20px] md:py-5 md:pr-7 md:pl-5">
      <div className="flex items-start gap-[14px] md:contents">
        <div
          aria-hidden="true"
          className="flex h-24 w-[72px] shrink-0 flex-col justify-between rounded-[8px] bg-[#111111] px-2 py-[10px] md:h-[128px] md:w-[96px] md:rounded-[12px] md:px-5 md:py-[22px] md:[filter:drop-shadow(0_8px_10px_rgba(0,0,0,0.15))]"
        >
          <div className="contents md:flex md:flex-col md:gap-[10px]">
            <span className="block h-[3px] w-5 bg-[#E6007E] md:h-1 md:w-8" />
            <span className={`${DISPLAY} text-[11px] leading-none text-white uppercase md:break-words md:text-[22px]`}>{guide.kind}</span>
          </div>
          <span className="flex items-baseline gap-[2px] md:justify-between">
            <span className={`${DISPLAY} text-[14px] leading-[21px] text-white md:text-[32px] md:leading-none`}>NAZR</span>
            <span className={`${INTER} text-[7px] leading-[8px] font-semibold tracking-[0.84px] text-[#E6007E] md:hidden`}>PDF</span>
          </span>
        </div>
        <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
          <div className="flex items-center gap-2">
            {guide.access && (
              <span className={`${GUIDE_CHIP} text-white md:py-1 ${free ? "bg-[#E6007E]" : "bg-[#111111]"}`}>{guide.access}</span>
            )}
            <span className={`${GUIDE_CHIP} max-md:h-7 border-[1.5px] border-[#E6007E] text-[#E6007E] md:border md:px-3 md:py-[6px]`}>
              {guide.format}
            </span>
          </div>
          <h3 className={`${ANTON} m-0 text-[24px] leading-none text-[#111111] md:text-[22px] md:leading-[1.3]`}>{guide.title}</h3>
          <p className={`${INTER} m-0 text-[16px] leading-[17px] text-[#111111]/[0.48] md:leading-[22px] md:text-[#5C5C5C]`}>
            {guide.description}
          </p>
        </div>
      </div>
      {guide.href ? (
        <a href={guide.href} download className={downloadClass}>
          <Download aria-hidden="true" size={16} strokeWidth={2} absoluteStrokeWidth />
          Download
          <span className="sr-only">{`${guide.title} (${guide.format})`}</span>
        </a>
      ) : (
        <button type="button" aria-disabled="true" title="PDF coming soon" className={`${downloadClass} cursor-default`}>
          <Download aria-hidden="true" size={16} strokeWidth={2} absoluteStrokeWidth />
          Download
          <span className="sr-only">{`${guide.title} (${guide.format})`}</span>
        </button>
      )}
    </li>
  );
}

function GuidesSection() {
  if (GUIDES.length === 0) return null;
  return (
    <section id="guides" aria-labelledby="guides-heading" className="flex w-full flex-col gap-5 bg-white px-4 py-14 md:gap-10 md:px-[120px] md:py-[120px]">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <p className="sec-eyebrow sec-dash-mobile">Safety Guides &amp; Downloads</p>
          <h2 id="guides-heading" className="sec-title text-[#111111]">
            Guides, checklists and PDFs.
          </h2>
        </div>
        <p className={`${INTER} m-0 hidden w-[260px] text-[16px] leading-[1.5] md:leading-[22px] text-[#E6007E] md:block`}>
          Show only guides that are available and approved.
        </p>
      </div>
      <ul className="m-0 flex list-none flex-col gap-3 p-0 md:gap-4">
        {GUIDES.map((g) => (
          <GuideRow key={g.title} guide={g} />
        ))}
      </ul>
    </section>
  );
}

/* ---------- 07 Final CTA (426:18967) ---------- */

function FinalCta() {
  return (
    <section
      aria-labelledby="resources-cta-heading"
      className="flex w-full flex-col items-center gap-4 bg-[#111111] px-4 py-16 text-center md:gap-7 md:px-[120px] md:py-[120px]"
    >
      <div className="flex flex-col items-center">
        <p className="sec-eyebrow sec-dash">Keep Learning</p>
        <h2
          id="resources-cta-heading"
          className="sec-title text-white md:whitespace-nowrap"
        >
          Stay informed. <span className="text-[#E6007E]">Stay prepared.</span>
        </h2>
      </div>
      <div className="flex w-full flex-col gap-3 pt-2 md:w-auto md:flex-row md:items-start md:gap-4 md:pt-0">
        <Link href="/shop" className={`${BUTTON_PRIMARY} group`}>
          <NazrLabel text="Explore NAZR Products" />
        </Link>
        <Link href="/nazrapp" className={`${BUTTON_OUTLINE_LIGHT} group`}>
          <NazrLabel text="Discover the NAZR App" />
        </Link>
      </div>
    </section>
  );
}

export function ResourcesPage({ category }: { category: string }) {
  const featured = POSTS.find((p) => p.featured);
  return (
    <div className={`${bebas.variable} flex w-full flex-col`}>
      <Hero />
      {featured && <FeaturedBlog post={featured} />}
      <LatestSection category={category} />
      <ExploreByCategory />
      {SHOW_GUIDES && <GuidesSection />}
      <FinalCta />
    </div>
  );
}
