import { H2, INTER, Eyebrow } from "./ui";
import { CAMPAIGNS, type Campaign } from "./communityData";

export function CommunityCampaigns() {
  return (
    <section
      aria-labelledby="community-campaigns-heading"
      className="w-full bg-[#252525] px-4 py-10 text-white sm:px-8 md:py-14 lg:px-[120px]"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-8 flex flex-col gap-3 md:mb-8 md:gap-4">
          <Eyebrow>Our Campaigns</Eyebrow>
          <h2
            id="community-campaigns-heading"
            className={`${H2} max-w-[1100px] leading-[0.95]`}
          >
            TURNING CONVERSATIONS INTO ACTION.
          </h2>
          <p className={`${INTER} m-0 max-w-[560px] text-sm leading-relaxed text-white/65 md:text-base`}>
            Real moments from the people learning, practising and building safer communities with NAZR.
          </p>
        </div>

        <ul className="m-0 grid list-none grid-cols-1 justify-items-center gap-8 p-0 md:grid-cols-2 md:items-start md:gap-6 lg:gap-8">
          {CAMPAIGNS.map((campaign, index) => (
            <li key={campaign.name} className="w-full max-w-[320px]">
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
    <article className="group">
      <div className="overflow-hidden rounded-[20px] bg-[#171717] ring-1 ring-white/10 transition-colors group-hover:ring-[#E6007E]/70 sm:rounded-[24px]">
        <video
          className="block aspect-[9/16] w-full object-cover"
          controls
          playsInline
          preload="metadata"
          aria-label={`${campaign.name} campaign video`}
        >
          <source src={campaign.videoUrl} type="video/mp4" />
          Your browser does not support embedded videos.
        </video>
      </div>
      <div className="mt-3 flex items-start gap-3 sm:mt-4 sm:gap-4">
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
