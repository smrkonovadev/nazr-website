import { H2, INTER, Eyebrow, PlaceholderGlyph } from "./ui";
import { CAMPAIGNS, type Campaign } from "./communityData";

// Figma "04 Our Campaigns" mobile (426:15058): eyebrow, heading, then stacked 203px video wells.
// Desktop "03 Campaigns (video-first)" (426:15453), 1440 x 1346 on charcoal: the heading sits
// above the eyebrow, and the tiles are 2 x 2.
export function CommunityCampaigns() {
  return (
    <section
      aria-labelledby="community-campaigns-heading"
      className="flex w-full flex-col gap-4 bg-[#1F1F1F] px-4 py-14 text-white md:h-[1346px] md:gap-14 md:bg-[#252525] md:p-[120px]"
    >
      <h2 id="community-campaigns-heading" className={`${H2} order-2 md:order-1 md:w-[1000px] md:leading-[0.95]`}>
        TURNING CONVERSATIONS INTO ACTION.
      </h2>
      <Eyebrow className="order-1 md:order-2">Our Campaigns</Eyebrow>
      <ul className="order-3 m-0 grid list-none grid-cols-1 gap-3.5 p-0 md:grid-cols-2 md:gap-x-6 md:gap-y-14">
        {CAMPAIGNS.map((c) => (
          <li key={c.name}>
            <CampaignTile campaign={c} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function CampaignTile({ campaign }: { campaign: Campaign }) {
  const media = (
    <div className="relative flex h-[203px] w-full flex-col items-center justify-center overflow-hidden rounded-[12px] bg-white/8 md:h-[330px] md:justify-start md:rounded-[20px] md:bg-[#2E2E2E] md:p-6">
      <div className="flex flex-col items-center justify-center gap-3 md:w-full md:flex-1">
        <PlaceholderGlyph />
        <p className={`${INTER} m-0 text-center text-[12px] leading-[normal] text-white/48 md:w-[280px] md:text-[14px] md:leading-[1.55] md:text-[#8A8A8A]`}>
          Campaign video or reel
        </p>
      </div>
      <div className="absolute bottom-4 left-4 md:static md:flex md:w-full">
        <span
          aria-hidden="true"
          className="relative block size-[52px] rounded-full bg-[#E6007E] transition-transform group-hover:scale-105 md:flex md:size-[72px] md:items-center md:justify-center"
        >
          {/* Mobile: a 16 x 18 triangle set 20 / 17 into the 52px button. Desktop: the 26px glyph, centred. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/community/play-mobile.svg" alt="" width={16} height={18} className="absolute top-[17px] left-5 h-[18px] w-4 md:hidden" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/community/play.svg" alt="" width={24} height={24} className="hidden size-[26px] md:block" />
        </span>
      </div>
    </div>
  );

  const meta = (
    <div className="mt-3 flex items-center gap-3 md:mt-4 md:gap-3.5">
      <span
        className={`${INTER} shrink-0 rounded-full border border-[#E6007E] px-3 py-1.5 text-[12px] leading-[normal] font-medium tracking-[2.4px] uppercase text-[#E6007E] md:border-[#EC008C] md:leading-[1.2] md:font-semibold md:tracking-[1.68px] md:text-[#EC008C]`}
      >
        {campaign.year}
      </span>
      <h3
        className={`${INTER} m-0 min-w-0 flex-1 text-[14px] leading-[normal] font-semibold uppercase text-white md:flex-none md:font-[family-name:var(--font-anton)] md:text-[32px] md:leading-none md:font-normal md:whitespace-nowrap`}
      >
        {campaign.name}
      </h3>
    </div>
  );

  // A tile only becomes a link once it has a video to open.
  if (campaign.videoUrl) {
    return (
      <a
        href={campaign.videoUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Watch ${campaign.name}`}
        className="group block"
      >
        {media}
        {meta}
      </a>
    );
  }
  return (
    <div>
      {media}
      {meta}
    </div>
  );
}
