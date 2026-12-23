"use client";

import { useEffect, useState } from "react";
import Image from "@/components/ui/ZoomImage";
import type { InstagramPost } from "@/app/api/instagram/route";
import { H2, INTER, ButtonLink, Eyebrow, PlaceholderGlyph } from "./ui";
import { INSTAGRAM_URL } from "./communityData";

const SLOTS = 6;

// Figma "08 Keep The Conversation Going" mobile (426:15228): a 2 x 3 grid of square tiles.
// Desktop "07 Stay Connected" (426:15551), 1440 x 671: six tiles in a row and a Follow button.
// Tiles show live posts from /api/instagram. Without INSTAGRAM_ACCESS_TOKEN the route answers with
// generic site images (some are unrelated screenshots), so those keep the design's placeholders.
export function CommunityStayConnected() {
  const [posts, setPosts] = useState<InstagramPost[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/instagram")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { posts?: InstagramPost[]; isFallback?: boolean } | null) => {
        if (!cancelled && data && !data.isFallback && data.posts?.length) setPosts(data.posts.slice(0, SLOTS));
      })
      .catch(() => {
        // Keep the placeholders; the Follow button still links to the profile.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      aria-labelledby="community-stay-heading"
      className="flex w-full flex-col items-center gap-4 bg-[#111111] px-4 py-14 text-white md:h-[671px] md:gap-10 md:p-[120px]"
    >
      <div className="flex flex-col items-center gap-[16px]">
        <Eyebrow className="translate-y-[0px] md:translate-y-[0px] ">Stay in the Loop</Eyebrow>
        <h2 id="community-stay-heading" className={`${H2} text-center md:leading-[0.95] md:whitespace-nowrap`}>
          KEEP THE CONVERSATION GOING.
        </h2>
      </div>
      <ul className="m-0 grid w-full list-none grid-cols-2 gap-2 p-0 md:flex md:gap-4">
        {Array.from({ length: SLOTS }, (_, i) => {
          const post = posts?.[i];
          return (
            <li key={post?.id ?? i} className="aspect-square md:aspect-auto md:h-[186px] md:min-w-0 md:flex-1">
              {post ? (
                <a
                  href={post.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block size-full overflow-hidden rounded-[12px] bg-white/8 md:rounded-[16px] md:bg-[#252525]"
                >
                  <Image
                    src={post.media_url}
                    alt={post.caption ? `Instagram post: ${post.caption.slice(0, 100)}` : `NAZR Instagram post ${i + 1}`}
                    fill
                    sizes="(min-width: 768px) 187px, 50vw"
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                </a>
              ) : (
                <div className="flex size-full flex-col items-center justify-center gap-3 rounded-[12px] bg-white/8 md:rounded-[16px] md:bg-[#252525]">
                  <PlaceholderGlyph />
                  <p className={`${INTER} m-0 text-center text-[12px] leading-[normal] text-white/48 md:text-[14px] md:leading-[1.55] md:text-[#8A8A8A]`}>
                    Instagram post {i + 1}
                  </p>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <ButtonLink href={INSTAGRAM_URL} variant="pink" owl>
        Follow NAZR
      </ButtonLink>
    </section>
  );
}
