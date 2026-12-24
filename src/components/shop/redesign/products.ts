// Product data for the redesigned shop page (Figma WebReDesign "Desktop - 6", node 260:783).
// Prices and variant ids are the live ones on shop.nazrco.in (products/<handle>.js); ratings and review
// counts are the ones the site already shows (the Figma uses "4.X (XX reviews)" placeholders).

export const STORE_URL = "https://shop.nazrco.in";
export const STORE_ALL_PRODUCTS = `${STORE_URL}/collections/all`;

export type ProductId = "on-me" | "sip-check" | "nazr-360";

export interface ShopProduct {
  /** Also the id of the product's section on /shop, so "#on-me" scrolls to it. */
  id: ProductId;
  name: string;
  /** Name sent to the Meta pixel. */
  pixelName: string;
  price: number;
  originalPrice: number;
  rating: string;
  reviewCount: number;
  url: string;
  /** Cut-out of the product on its pedestal (from the Figma file). */
  image: string;
  imageAlt: string;
  /**
   * Heading for the phone's full-screen image zoom, two lines split at the newline. Set on the
   * product's images with data-zoom-title; "{colour}" is filled in from the colour on screen.
   */
  zoomTitle: string;
}

export const ON_ME: ShopProduct = {
  id: "on-me",
  name: "ON ME",
  pixelName: "On Me Safety Spray",
  price: 777,
  originalPrice: 999,
  rating: "4.9",
  reviewCount: 47,
  url: `${STORE_URL}/products/on-me-spray`,
  image: "/images/shop-new/on-me-v3.webp",
  imageAlt: "Pink On Me safety spray with its owl clip on a white pedestal",
  zoomTitle: "NAZR ON ME\n{colour} SAFETY SPRAY",
};

export const SIP_CHECK: ShopProduct = {
  id: "sip-check",
  name: "SIP CHECK",
  pixelName: "Sip Check Anti Drink Spike Stickers",
  price: 444,
  originalPrice: 555,
  rating: "4.5",
  reviewCount: 32,
  url: `${STORE_URL}/products/sip-check`,
  image: "/images/shop-new/sip-check-pedestal.webp",
  imageAlt: "Purple Sip Check drink cover on a white pedestal",
  zoomTitle: "NAZR SIP CHECK\nDRINK COVER",
};

export const NAZR_360: ShopProduct = {
  id: "nazr-360",
  name: "NAZR 360°",
  pixelName: "NAZR 360° Bundle Pack",
  price: 999,
  originalPrice: 1111,
  rating: "5.0",
  reviewCount: 18,
  url: `${STORE_URL}/products/bundle`,
  image: "/images/shop-new/nazr-360.jpg",
  imageAlt: "NAZR 360° bundle: On Me spray, its box and Sip Check covers on a pedestal",
  zoomTitle: "NAZR 360\u00b0\nBUNDLE",
};

export const SHOP_PRODUCTS = [ON_ME, SIP_CHECK, NAZR_360];

/** Review count and average rating across the three products, for the reviews headline. */
export const REVIEW_SUMMARY = (() => {
  const total = SHOP_PRODUCTS.reduce((sum, p) => sum + p.reviewCount, 0);
  const weighted = SHOP_PRODUCTS.reduce((sum, p) => sum + Number(p.rating) * p.reviewCount, 0);
  return { total, average: (weighted / total).toFixed(1) };
})();

/** Shopify: adds one of the variant to the cart, then shows the cart. */
export const addToCartUrl = (variantId: number) => `${STORE_URL}/cart/add?id=${variantId}&quantity=1`;
/** Shopify cart permalink: goes straight to checkout with one of the variant. */
export const buyNowUrl = (variantId: number) => `${STORE_URL}/cart/${variantId}:1`;

export const formatPrice = (value: number) => `₹${value}`;
