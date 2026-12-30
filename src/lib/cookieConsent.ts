import { useSyncExternalStore } from "react";
import { clearTrackingData, stopTracking } from "@/lib/tracking";

// The visitor's answer to the cookie banner. PostHog and the Meta Pixel stay off until it is "accepted".

export type CookieChoice = "accepted" | "rejected";

const KEY = "nazr-cookie-choice";
const listeners = new Set<() => void>();
// Private mode can block storage. The answer then lasts until the page is reloaded.
let unsaved: CookieChoice | null = null;
let settingsOpen = false;

function readChoice(): CookieChoice | null {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "accepted" || saved === "rejected") return saved;
  } catch {
    // See `unsaved`.
  }
  return unsaved;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Another tab changed the answer.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

const notify = () => listeners.forEach((listener) => listener());

/** null until they answer, and while the page is being rendered on the server. */
export function useCookieChoice() {
  return useSyncExternalStore(subscribe, readChoice, () => null);
}

/** "ask" before they have answered, "settings" when they reopened the banner to change their answer. */
export function useCookieBanner(): "ask" | "settings" | null {
  return useSyncExternalStore(
    subscribe,
    () => (settingsOpen ? "settings" : readChoice() ? null : "ask"),
    () => null,
  );
}

export function openCookieSettings() {
  settingsOpen = true;
  notify();
}

export function saveCookieChoice(choice: CookieChoice) {
  const withdrawn = readChoice() === "accepted" && choice === "rejected";
  unsaved = choice;
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    // See `unsaved`.
  }
  settingsOpen = false;
  notify();
  if (!withdrawn) return;
  stopTracking();
  clearTrackingData();
  // Starts the page again without the scripts that were running.
  window.location.reload();
}
