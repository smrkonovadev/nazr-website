/*
 * Store links for the link-in-bio app tile, exactly as supplied for this page.
 *
 * Note the App Store slug: this is "nazr-womens-safety-app", while the shared
 * src/components/app/redesign/links.ts uses "nazr-women-safety-app". Both reach the same listing
 * because Apple routes on the id (6787188929) and treats the slug as cosmetic, so this is not a
 * broken link either way -- but the two spellings should probably be unified one day. They are
 * kept local here rather than imported so that changing this page cannot move the links on the
 * fifteen other places in the site that use the shared constants.
 */
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.nazr.app";
export const APP_STORE_URL = "https://apps.apple.com/in/app/nazr-womens-safety-app/id6787188929";

/** Where the app tile points when we cannot tell the platform: desktop, crawlers and no-JS. */
export const WEB_FALLBACK = "https://www.nazrco.in/nazrapp";

/**
 * The store the NAZR APP tile should open for a given browser.
 *
 * Kept pure (no `navigator` lookups of its own) so it can be exercised with real user-agent
 * strings; AppStoreLink passes the live values in.
 */
export function appStoreUrlFor(userAgent: string, maxTouchPoints: number): string {
  // Android first: Android's UA also contains "Linux", so order matters.
  if (/android/i.test(userAgent)) return PLAY_STORE_URL;

  // iPadOS 13+ reports a desktop Safari UA, so touch points are what tell an iPad from a Mac.
  const isIOS =
    /iPad|iPhone|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1);
  if (isIOS) return APP_STORE_URL;

  return WEB_FALLBACK;
}
