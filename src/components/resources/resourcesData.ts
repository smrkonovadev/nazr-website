// Data for the Resources page (Figma WebReDesign "ResourcesPage - Desktop", node 426:18743).
// Articles come from the blog posts; categories are matched on each post's topic.

import { POSTS, type Post } from "@/components/blog/posts";

export type Category = {
  slug: string;
  label: string;
  /** Picture for the "Explore by Category" card; categories without one only appear as filters. */
  image?: string;
  imageAlt?: string;
};

export const CATEGORIES: Category[] = [
  {
    slug: "personal-safety",
    label: "Personal Safety",
    image: "/images/resources/category-personal-safety.png",
    imageAlt: "Hands holding a phone open on the NAZR app",
  },
  {
    slug: "drink-safety",
    label: "Drink Safety",
    image: "/images/resources/category-drink-safety.png",
    imageAlt: "Drinks sealed with Sip Check anti-spiking stickers",
  },
  {
    slug: "womens-safety",
    label: "Women's Safety",
    image: "/images/resources/featured-cover.png",
    imageAlt: "A woman on a phone call walking down a street at dusk",
  },
  {
    slug: "everyday-awareness",
    label: "Everyday Awareness",
    image: "/images/resources/card-preparedness.png",
    imageAlt: "Packing a tote bag with everyday essentials",
  },
  // Articles still use the topic "Business": the slug, not this label, puts them here and behind the form.
  { slug: "business", label: "For Businesses" },
];

/** "Women's safety" -> "womens-safety". */
export const categorySlug = (topic: string) =>
  topic
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Only Business articles sit behind the "Get your safety resources" form; every other category opens directly. */
export const GATED_CATEGORY = "business";
export const isGated = (topic: string) => categorySlug(topic) === GATED_CATEGORY;

export const postsIn =(slug: string, posts: Post[] = POSTS) => posts.filter((p) => categorySlug(p.topic) === slug);

export const articleCount = (n: number) => `${n} ${n === 1 ? "article" : "articles"}`;

export type Guide = {
  title: string;
  /** Short word on the black document cover, e.g. "Guide" or "Checklist". */
  kind: string;
  description: string;
  /** The file under /public, e.g. "/resources/everyday-safety-guide.pdf". */
  href?: string;
  format: string;
  /** Optional badge before the format: "Free", or another access label. */
  access?: string;
};

// Matches Figma "05 Safety Guides & Downloads" (node 17:502). Replace placeholder descriptions and add
// `href` paths once the approved PDF files are placed in /public/resources/.
export const GUIDES: Guide[] = [
  {
    title: "Everyday personal safety guide",
    kind: "[GUIDE]",
    description: "[Short description of what is inside.]",
    format: "Downloadable PDF",
  },
  {
    title: "Personal safety checklist",
    kind: "[CHECKLIST]",
    description: "[Short description of what is inside.]",
    format: "Downloadable PDF",
  },
  {
    title: "Drink safety awareness guide",
    kind: "[GUIDE]",
    description: "[Short description of what is inside.]",
    format: "Downloadable PDF",
  },
  {
    title: "Travel safety checklist",
    kind: "[CHECKLIST]",
    description: "[Short description of what is inside.]",
    format: "Downloadable PDF",
  },
];

// "Resource of interest" options in the "Get your safety resources" pop-up (ResourceAccessForm), which opens from
// an article's "Read more". These are the Figma placeholders without their brackets: swap in the real material
// names once they are approved. Requests go to origin@nazrco.in through /api/resources-request (QA-09).
export const ORG_RESOURCES: string[] = ["Campus safety material", "Workplace awareness material", "Institution guide"];

export const ORG_TYPES = ["College", "Company", "Institution"];
