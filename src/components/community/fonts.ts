import localFont from "next/font/local";

// Two single-glyph fonts for "Voices of the Community": the site's font files are trimmed to basic Latin and
// miss Anton's arrow, and the current Inter draws a different quote mark than the Inter 3 one in Figma.

/** Only "“" (U+201C), Inter 3 Semi Bold. */
export const quoteMark = localFont({ src: "../../app/fonts/community-quote.woff", weight: "600", display: "swap", preload: false });

/** Only "→" (U+2192), Anton. */
export const arrowMark = localFont({ src: "../../app/fonts/community-arrow.woff", weight: "400", display: "swap", preload: false });
