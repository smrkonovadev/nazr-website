import { H2, INTER, Eyebrow } from "./ui";
import { CAMPAIGNS, type Campaign } from "./communityData";

export function CommunityCampaigns() {
  return (
    <section
      aria-labelledby="community-campaigns-heading"
      className="w-full bg-[#252525] px-4 py-10 text-white sm:px-8 md:py-14 lg:px-[120px]"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-8 flex flex-col gap-[16px] md:mb-8">
          <Eyebrow>Our Campaigns</Eyebrow>
          <h2
            id="community-campaigns-heading"
            className={`${H2} max-w-[1100px] leading-[0.95]`}
          >
            TURNING CONVERSATIONS INTO ACTION.
          </h2>
          <p className={`${INTER} m-0 max-w-[560px] text-sm leading-relaxed text-white/65 md:max-w-none md:whitespace-nowrap md:text-base`}>
            Real moments from the people learning, practising and building safer communities with NAZR.
          </p>
        </div>

        <ul className="mx-auto m-0 grid w-full max-w-[960px] list-none grid-cols-1 justify-items-center gap-8 p-0 md:grid-cols-2 md:items-start md:gap-8 lg:gap-12">
          {CAMPAIGNS.map((campaign, index) => (
            <li key={campaign.name} className="w-full max-w-[400px]">
              <CampaignTile campaign={campaign} index={index} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CampaignTile({ campaign, index }: { campaign: Campaign; index: number }) {
  return (
    <article className="campaign-video-card group">
      <div className="relative isolate mx-auto w-full max-w-[292px] rounded-[28px] border border-white/10 bg-white/[0.035] p-[2px] shadow-[0_18px_50px_rgba(0,0,0,0.28)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 -z-10 rounded-[32px] bg-[conic-gradient(from_0deg,rgba(255,31,142,0.42),rgba(236,72,153,0.2),rgba(124,58,237,0.32),rgba(255,31,142,0.42))] opacity-30 blur-2xl transition-[filter,transform] duration-700 motion-safe:animate-[pulse_5s_ease-in-out_infinite] motion-reduce:animate-none group-hover:scale-[1.03] group-hover:brightness-125"
        />
        <div className="relative aspect-[9/16] max-h-[520px] w-full overflow-hidden rounded-[26px] bg-[#09090b]">
          <video
            className="block size-full object-cover"
            controls
            playsInline
            preload="metadata"
            aria-label={`${campaign.name} campaign video`}
          >
            <source src={campaign.videoUrl} type="video/mp4" />
            Your browser does not support embedded videos.
          </video>
        </div>
      </div>
      <div className="mx-auto mt-5 flex w-full max-w-[292px] items-start gap-3 sm:gap-4">
        <span
          aria-hidden="true"
          className={`${INTER} mt-0.5 shrink-0 text-xs font-semibold tracking-[0.2em] text-[#EC008C]`}
        >
          0{index + 1}
        </span>
        <div>
          <h3 className={`${INTER} m-0 text-lg leading-tight font-bold uppercase text-white sm:text-xl`}>
            {campaign.name}
          </h3>
          <p className={`${INTER} mb-0 mt-2 text-sm leading-relaxed text-white/60`}>
            {campaign.description}
          </p>
        </div>
      </div>
    </article>
  );
}
