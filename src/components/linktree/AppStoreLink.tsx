"use client";

import { useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { appStoreUrlFor, WEB_FALLBACK } from "./appStoreUrl";

// The platform never changes after load, so there is nothing to subscribe to.
const subscribe = () => () => {};

const getSnapshot = () =>
  typeof navigator === "undefined"
    ? WEB_FALLBACK
    : appStoreUrlFor(navigator.userAgent, navigator.maxTouchPoints);

/**
 * The NAZR APP tile on the link-in-bio page: App Store on iOS, Play Store on Android, and the
 * app's own page everywhere else.
 *
 * The href is swapped rather than the click intercepted, so "open in new tab", long-press and
 * copy-link all give the same destination as a plain tap, and the tile still works without JS.
 *
 * useSyncExternalStore (not useState + useEffect) because the server cannot know the platform:
 * it renders WEB_FALLBACK and the client swaps in the store link on hydration. That also keeps
 * the repo's react-hooks/set-state-in-effect rule satisfied.
 */
export function AppStoreLink({
  className,
  style,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const href = useSyncExternalStore(subscribe, getSnapshot, () => WEB_FALLBACK);

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} style={style}>
      {children}
    </a>
  );
}
