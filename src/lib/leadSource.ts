// Browser helpers that go with every lead: where it came from, and an ID that makes retries safe.

const CAMPAIGN_KEY = "nazr-campaign";
const UTM = ["utm_source", "utm_medium", "utm_campaign"] as const;

export type LeadSource = { page: string } & Partial<Record<(typeof UTM)[number], string>>;

function campaignFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const found: Partial<Record<(typeof UTM)[number], string>> = {};
  for (const key of UTM) {
    const value = params.get(key)?.trim();
    if (value) found[key] = value.slice(0, 100);
  }
  return Object.keys(found).length ? found : null;
}

/** Keeps the campaign a visitor arrived with until they close the tab, as forms are often on a later page. */
export function rememberCampaign() {
  const campaign = campaignFromUrl();
  if (!campaign) return;
  try {
    sessionStorage.setItem(CAMPAIGN_KEY, JSON.stringify(campaign));
  } catch {
    // Private mode can block storage; the lead is still saved, without its campaign.
  }
}

export function leadSource(): LeadSource {
  let campaign = campaignFromUrl();
  try {
    campaign ??= JSON.parse(sessionStorage.getItem(CAMPAIGN_KEY) ?? "null");
  } catch {
    // As above.
  }
  return { page: window.location.pathname, ...campaign };
}

/** Sent again unchanged when the visitor retries, so the Sheet can't save the same submission twice. */
export function newSubmissionId() {
  // randomUUID only exists on https and localhost.
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const hex = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
  return hex.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, "$1-$2-$3-$4-$5");
}
