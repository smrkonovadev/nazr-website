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
    image: "/images/resources/category-personal-safety.webp",
    imageAlt: "Hands holding a phone open on the NAZR app",
  },
  {
    slug: "drink-safety",
    label: "Drink Safety",
    image: "/images/resources/category-drink-safety.webp",
    imageAlt: "Drinks sealed with Sip Check anti-spiking stickers",
  },
  {
    slug: "womens-safety",
    label: "Women's Safety",
    image: "/images/blog/related-phone-walk.webp",
    imageAlt: "A woman on a phone call walking down a street at dusk",
  },
  {
    slug: "everyday-awareness",
    label: "Everyday Awareness",
    image: "/images/blog/related-packing-bag.webp",
    imageAlt: "Packing a tote bag with everyday essentials",
  },
  { slug: "business", label: "Business" },
];

/** "Women's safety" -> "womens-safety". */
export const categorySlug = (topic: string) =>
  topic
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const postsIn = (slug: string, posts: Post[] = POSTS) => posts.filter((p) => categorySlug(p.topic) === slug);

export const articleCount = (n: number) => `${n} ${n === 1 ? "article" : "articles"}`;

export type Guide = {
  title: string;
  /** Short word on the black document cover, e.g. "Guide" or "Checklist". */
  kind: string;
  description: string;
  /** The file under /public, e.g. "/resources/everyday-safety-guide.pdf". */
  href: string;
  format: string;
  /** Badge before the format: "Free", or another access label. */
  access: string;
};

// The design: "Show only guides that are available and approved." Add each approved file here;
// the Safety Guides & Downloads section stays hidden while this list is empty.
export const GUIDES: Guide[] = [];

// "06 Resources for Organisations" (desktop 426:18939, mobile 426:19996). In Figma it sits beside the page frames,
// its list items are placeholders ("[Approved campus safety material]") and its form layer reads "show if access
// process is confirmed". Add each approved material's name here: the section stays hidden while the list is empty.
// These are the Figma placeholders without their brackets: swap in the real material names once they are approved.
export const ORG_RESOURCES: string[] = ["Campus safety material", "Workplace awareness material", "Institution guide"];

// Shows the "Get Business Resources" form; requests go to origin@nazrco.in through /api/resources-request
// (QA-09). While it is off, "Request Access" goes to the Business page's demo form instead.
export const ORG_ACCESS_CONFIRMED: boolean = true;

export const ORG_TYPES = ["College", "Company", "Institution"];
