// What this browser remembers about the homepage pop-up, so nobody is asked too often.

const SHOWN = "nazr-popup-shown"; // this visit (sessionStorage)
const DISMISSED = "nazr-popup-dismissed"; // when it was last closed (localStorage)
const JOINED = "nazr-joined"; // joined from the footer or the pop-up (localStorage)
const QUIET_MS = 7 * 24 * 60 * 60 * 1000;

// Private mode can block storage. This still limits the pop-up to once until the page is reloaded.
let shownSinceLoad = false;

export function popupAllowed() {
  if (shownSinceLoad) return false;
  try {
    if (sessionStorage.getItem(SHOWN) || localStorage.getItem(JOINED)) return false;
    return Date.now() - Number(localStorage.getItem(DISMISSED) ?? 0) >= QUIET_MS;
  } catch {
    return true;
  }
}

function remember(storage: () => Storage, key: string, value: string) {
  try {
    storage().setItem(key, value);
  } catch {
    // Storage is blocked: see shownSinceLoad.
  }
}

export function rememberShown() {
  shownSinceLoad = true;
  remember(() => sessionStorage, SHOWN, "1");
}

export function rememberDismissed() {
  remember(() => localStorage, DISMISSED, String(Date.now()));
}

export function rememberJoined() {
  remember(() => localStorage, JOINED, "1");
}
