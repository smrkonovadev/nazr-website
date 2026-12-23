"use client";

import { useRef, useState } from "react";
import Image from "@/components/ui/ZoomImage";
import { H2, INTER, Eyebrow } from "./ui";
import { CAMPAIGNS, type Campaign } from "./communityData";

// Figma "03 Campaigns (video-first)" (Nazr 2:4731), 1440 x 809: two equal video tiles, 24px apart.
// Each tile is a 330px #2E2E2E media box (20px corners, 24px padding) with a 72px pink play button
// bottom-left, then a meta row: an outlined pink tag and the campaign name in Anton 32, 14px apart.
// The design's "Campaign video or reel" placeholder holds the campaign's own vertical reel, shown whole (contain).
// Mobile "04 Our Campaigns" (Nazr 2:4358): #111 + 6% white, centred header, 203px wells 14px apart, a 52px play
// button 16px in, and a centred meta row (Inter Medium 12 tag, Inter Semi Bold 14 caps name).
export function CommunityCampaigns() {
  return (
    <section
      aria-labelledby="community-campaigns-heading"
      className="flex w-full flex-col gap-4 bg-[#1F1F1F] px-4 py-14 text-white md:bg-[#252525] md:min-h-[809px] md:gap-12 md:p-[120px]"
    >
      <div className="flex flex-col gap-[16px] max-md:items-center md:gap-5">
        <Eyebrow className="translate-y-[0px] md:translate-y-[4px] ">Our Campaigns</Eyebrow>
        <h2 id="community-campaigns-heading" className={`${H2} max-md:text-center md:w-[1000px] md:leading-[61px]`}>
          TURNING CONVERSATIONS INTO ACTION.
        </h2>
      </div>

      <ul className="m-0 grid list-none grid-cols-1 gap-[14px] p-0 md:grid-cols-2 md:gap-6">
        {CAMPAIGNS.map((campaign) => (
          <li key={campaign.name} className="min-w-0">
            <CampaignTile campaign={campaign} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function CampaignTile({ campaign }: { campaign: Campaign }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function play() {
    setStarted(true);
    void videoRef.current?.play();
  }

  return (
    <article className="flex flex-col gap-3 md:gap-4">
      <div className="relative h-[203px] w-full overflow-hidden rounded-[12px] bg-white/8 md:h-[330px] md:bg-[#2E2E2E] md:rounded-[20px]">
        {/* The reels are 9:16, so the wide tile shows each whole, over a blurred, dimmed copy of its poster. */}
        <Image
          src={campaign.poster}
          alt=""
          fill
          sizes="(min-width: 768px) 588px, 100vw"
          className="scale-110 object-cover opacity-50 blur-2xl"
        />
        <video
          ref={videoRef}
          className="absolute inset-0 block size-full object-contain"
          controls={started}
          playsInline
          preload="none"
          poster={campaign.poster}
          aria-label={`${campaign.name} campaign video`}
          onPlay={() => setStarted(true)}
        >
          <source src={campaign.videoUrl} type="video/mp4" />
          Your browser does not support embedded videos.
        </video>
        {!started && (
          <button
            type="button"
            onClick={play}
            aria-label={`Play ${campaign.name}`}
            className="icon-grad absolute bottom-4 left-4 flex size-[52px] items-center justify-center rounded-full bg-[#E6007E] pl-1 md:pl-0 transition-[background-color,transform] hover:scale-105 hover:bg-[#C4006B] md:bottom-6 md:left-6 md:size-[72px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- Figma mobile "icon-play", 16 x 18, 20px from the left */}
            <img src="/images/community/play-mobile.svg" alt="" width={16} height={18} className="h-[18px] w-4 md:hidden" />
            {/* eslint-disable-next-line @next/next/no-img-element -- Figma "Icon/Play", 26px in the 72px button */}
            <img src="/images/community/play.svg" alt="" width={26} height={26} className="hidden size-[26px] md:block" />
          </button>
        )}
      </div>
      <div className="flex items-center justify-center gap-3 md:justify-start md:gap-[14px]">
        <span
          className={`${INTER} shrink-0 rounded-full border border-[#E6007E] px-3 py-1.5 text-[12px] leading-[15px] font-medium tracking-[0.2em] uppercase text-[#E6007E] md:border-[#EC008C] md:leading-[1.2] md:font-semibold md:tracking-[0.14em] md:text-[#EC008C]`}
        >
          {campaign.tag}
        </span>
        <h3
          className={`${INTER} m-0 min-w-0 text-[14px] leading-[14.5px] font-semibold uppercase text-white md:font-[family-name:var(--font-anton)] md:font-normal md:text-[32px] md:leading-none`}
        >
          {campaign.name}
        </h3>
      </div>
    </article>
  );
}
