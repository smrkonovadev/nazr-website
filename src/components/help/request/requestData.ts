// Copy and options for the Raise a Request page (Figma WebReDesign "Request - 01 Default" 494:7406,
// "02 Marketplace" 494:7636, "03 Delivery" 494:7835 and "04 Tracking" 494:8057).

import type { LucideIcon } from "lucide-react";
import { Box, Clock, FileText, RefreshCw, RotateCcw, Search, TriangleAlert, Truck, Undo2 } from "lucide-react";

export const REQUEST_PATH = "/help/request";
export const STATUS_CARD_ID = "check-status";

export type IssueId =
  | "damaged"
  | "defective"
  | "wrong"
  | "missing"
  | "not-delivered"
  | "delayed"
  | "return"
  | "replacement"
  | "other";

export const ISSUES: { id: IssueId; label: string; icon: LucideIcon }[] = [
  { id: "damaged", label: "Damaged product", icon: Box },
  { id: "defective", label: "Defective / not working", icon: TriangleAlert },
  { id: "wrong", label: "Wrong item received", icon: Undo2 },
  { id: "missing", label: "Missing item", icon: Search },
  { id: "not-delivered", label: "Order not delivered", icon: Truck },
  { id: "delayed", label: "Delivery delayed", icon: Clock },
  { id: "return", label: "Return request", icon: RotateCcw },
  { id: "replacement", label: "Replacement request", icon: RefreshCw },
  { id: "other", label: "Something else", icon: FileText },
];

/** Delivery problems get the "03 Delivery" proof step and outcomes. */
export const DELIVERY_ISSUES: IssueId[] = ["not-delivered", "delayed"];
/** "Only for damaged, defective, wrong or missing items": photos are required for these. */
export const PHOTO_ISSUES: IssueId[] = ["damaged", "defective", "wrong", "missing"];

export const OUTCOMES = {
  product: ["Replacement", "Refund", "Just reporting"],
  delivery: ["Delivery investigation", "Cancel & refund", "Support team assistance"],
} as const;

export type Platform = "website" | "amazon" | "blinkit";

export const PLATFORMS: { id: Platform; label: string }[] = [
  { id: "website", label: "NAZR website" },
  { id: "amazon", label: "Amazon" },
  { id: "blinkit", label: "Blinkit" },
];

export const MARKETPLACES: Record<Exclude<Platform, "website">, { name: string; href: string }> = {
  amazon: { name: "Amazon", href: "https://www.amazon.in/gp/css/order-history" },
  blinkit: { name: "Blinkit", href: "https://blinkit.com/" },
};

export const STEPS = ["What happened", "Order details", "Proof", "What you would like"];

/** Stages of a request, as in the Figma status timeline. */
export const STAGES = ["Received", "Under review", "Approved", "Replacement shipped or Refund processed", "Closed"];

export const PROMISES = [
  { title: "Damaged or wrong item", text: "Reply in 24 hours, replacement in 3–5 days" },
  { title: "Delivery delayed", text: "Reply in 24 hours" },
  { title: "Refund", text: "Processed in 5–7 working days" },
];

/** Ticket IDs look like NZR-10248. */
export const TICKET_RE = /^NZR-\d{5}$/;

export function normaliseTicket(raw: string) {
  const value = raw.trim().toUpperCase().replace(/\s+/g, "");
  if (/^\d{5}$/.test(value)) return `NZR-${value}`;
  if (/^NZR\d{5}$/.test(value)) return `NZR-${value.slice(3)}`;
  return value;
}

// Uploads go to the support inbox as email attachments, and a request has to stay under the
// hosting body limit (4.5 MB), so photos are shrunk in the browser and the total is capped.
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
export const MAX_PHOTOS = 4;

/** A request this browser has sent, kept so its ticket can be opened again from "Check my request status". */
export type SavedRequest = {
  ticket: string;
  issue: IssueId;
  platform: Platform;
  outcome: string;
  contact: string;
  raisedAt: string;
  withPhotos: boolean;
};

const STORAGE_KEY = "nazr-requests";

export function loadRequests(): SavedRequest[] {
  try {
    const list = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function saveRequest(request: SavedRequest) {
  try {
    const list = loadRequests().filter((r) => r.ticket !== request.ticket);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([request, ...list].slice(0, 20)));
  } catch {
    // Private mode or storage full: the ticket still shows on screen.
  }
}

export function issueLabel(id: IssueId) {
  return ISSUES.find((i) => i.id === id)?.label ?? "Order issue";
}

export function platformLabel(id: Platform) {
  return PLATFORMS.find((p) => p.id === id)?.label ?? id;
}
