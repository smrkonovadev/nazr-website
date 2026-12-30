// The MMASFH mystery box giveaway. After this time the page says it has ended and the server refuses entries.
// For another giveaway, change the date here and the wording in GiveawayPage and /giveaway/terms.
export const GIVEAWAY_ENDS_AT = Date.parse("2026-10-31T18:00:00+05:30");

export const giveawayEnded = () => Date.now() >= GIVEAWAY_ENDS_AT;
