"use client";

import { useEffect, useState, type ReactNode } from "react";
import { unlockKey } from "./ResourceAccessForm";
import { ResourceAccessPanel } from "./ResourceAccessPanel";

// A resource article opens once access is requested (in this session). Until then the page shows the
// same "Get your safety resources" pop-up that "Read more" opens on /resources.
export function ArticleAccessGate({
  slug,
  topic,
  title,
  children,
}: {
  slug: string;
  topic: string;
  title: string;
  children: ReactNode;
}) {
  const [state, setState] = useState<"checking" | "locked" | "unlocked">("checking");

  useEffect(() => {
    let unlocked = false;
    try {
      unlocked = sessionStorage.getItem(unlockKey(slug)) === "unlocked";
    } catch {
      // Storage blocked: ask for access.
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage only exists in the browser
    setState(unlocked ? "unlocked" : "locked");
  }, [slug]);

  if (state === "unlocked") return <>{children}</>;

  return (
    <main className="flex min-h-[70vh] w-full items-center justify-center bg-black/60 md:px-8 md:py-10">
      {state === "locked" && (
        <ResourceAccessPanel
          slug={slug}
          topic={topic}
          title={title}
          closeHref="/resources"
          onSuccess={() => setState("unlocked")}
        />
      )}
    </main>
  );
}
