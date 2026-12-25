// Shared values for page metadata and JSON-LD (NAZR SEO/AEO/GEO spec, Dec 2026).

export const SITE_URL = "https://www.nazrco.in";

export const STORE_LINKS = {
  appStore: "https://apps.apple.com/in/app/nazr-women-safety-app/id6787188929",
  googlePlay: "https://play.google.com/store/apps/details?id=com.nazr.app",
};

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/nazr_360/",
  linkedin: "https://www.linkedin.com/company/nazrco/",
  youtube: "https://www.youtube.com/@NAZR.360",
};

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

type Crumb = { name: string; path: string };

export function breadcrumbList(crumbs: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path}`,
    })),
  };
}

// Share image for pages without their own. A page that sets openGraph replaces the layout's block,
// so each such page lists this image itself.
export const DEFAULT_OG_IMAGE = { url: "/og/home.jpg", width: 1200, height: 630, alt: "NAZR women's safety products" };
