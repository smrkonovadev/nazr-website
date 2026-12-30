import { NextResponse } from "next/server";

// Spam protection shared by the form routes: only this website's own pages may post (plus the shop, for the
// sign-up form), and each visitor gets a limited number of submissions per window.
// The counts live in memory, so each Vercel instance keeps its own: this slows abuse down, it is not a
// hard global limit.

const WINDOW_MS = 10 * 60 * 1000;
const MAX_TRACKED = 5000;

const hits = new Map<string, { count: number; until: number }>();

function hitKey(req: Request, form: string) {
  // Vercel sets x-forwarded-for itself, so visitors can't fake it there.
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  return `${form}:${ip}`;
}

function isOwnSite(req: Request) {
  if (req.headers.get("sec-fetch-site") === "same-origin") return true;
  // Older browsers don't send Sec-Fetch-Site, but every browser sends Origin on a POST.
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/**
 * Call first in a form route. Returns the response to send back if the request must be refused.
 * `alsoFrom` is one other site, such as "https://shop.nazrco.in", whose pages may use this form too.
 */
export function guardForm(req: Request, form: string, maxPerWindow: number, alsoFrom?: string): NextResponse | null {
  const allowed = isOwnSite(req) || (!!alsoFrom && req.headers.get("origin") === alsoFrom);
  if (!allowed) {
    return NextResponse.json({ error: "Please submit this form from the NAZR website." }, { status: 403 });
  }
  const current = hits.get(hitKey(req, form));
  const now = Date.now();
  if (current && current.until > now && current.count >= maxPerWindow) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(Math.ceil((current.until - now) / 1000)) } },
    );
  }
  return null;
}

/** Call once the input is valid, so a typo doesn't use up a visitor's attempts. */
export function countSubmission(req: Request, form: string) {
  const now = Date.now();
  if (hits.size >= MAX_TRACKED) {
    for (const [key, hit] of hits) if (hit.until <= now) hits.delete(key);
  }
  const key = hitKey(req, form);
  const current = hits.get(key);
  if (current && current.until > now) current.count += 1;
  else hits.set(key, { count: 1, until: now + WINDOW_MS });
}
