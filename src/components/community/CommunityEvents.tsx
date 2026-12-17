import Image from "next/image";
import { ANTON, H2, INTER, Eyebrow } from "./ui";
import { EVENTS } from "./communityData";

// Figma "05 Where We Connect" mobile (426:15120): stacked black cards with a 282px photo.
// Desktop "04 Events (posters)" (426:15502), 1440 x 1047: three poster cards with a 300px photo.
export function CommunityEvents() {
  return (
    <section
      aria-labelledby="community-events-heading"
      className="flex w-full flex-col gap-4 bg-[#F5F5F5] px-4 py-14 text-[#111111] md:h-[1047px] md:gap-14 md:p-[120px]"
    >
      {/* The 1.5 line-height adds 16px above the caps, so the box gap is 0 on desktop for a 16px visual gap. */}
      <div className="flex flex-col gap-4 md:gap-0">
        <Eyebrow>Where We Connect</Eyebrow>
        <h2 id="community-events-heading" className={`${H2} md:w-[1000px] md:leading-[1.5]`}>
          REAL CONVERSATIONS. REAL CONNECTIONS.
        </h2>
      </div>
      <ul className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 md:grid-cols-3 md:gap-6">
        {EVENTS.map((event, i) => (
          <li key={i} className="flex flex-col overflow-hidden rounded-[12px] bg-[#111111] md:rounded-[20px]">
            <div className="relative h-[282px] w-full md:h-[300px]">
              <Image src={event.image} alt={event.alt} fill sizes="(min-width: 768px) 384px, 100vw" className="object-cover object-top" />
            </div>
            <div className="flex flex-col items-start gap-2 px-4 pt-4 pb-5 md:gap-2.5 md:px-7 md:pt-6 md:pb-7">
              <p className="m-0 flex items-center gap-3 md:items-end">
                <span className={`${ANTON} text-[28px] leading-none text-[#E6007E] md:text-[30px] md:leading-[0.92] md:text-[#EC008C]`}>
                  {event.day}
                </span>
                <span
                  className={`${INTER} text-[12px] leading-[normal] font-medium tracking-[2.88px] uppercase text-white/72 md:leading-[1.2] md:font-semibold md:tracking-[1.68px] md:text-[#BDBDBD]`}
                >
                  {event.monthYear}
                </span>
              </p>
              <p
                className={`${INTER} m-0 text-[12px] leading-[normal] font-medium tracking-[2.88px] uppercase text-[#E6007E] md:leading-[1.2] md:font-semibold md:tracking-[1.68px] md:text-[#EC008C]`}
              >
                {event.kind}
              </p>
              <h3 className={`${INTER} m-0 text-[18px] leading-[1.2] font-semibold text-white md:text-[22px] md:leading-[1.3] md:font-bold`}>
                {event.name}
              </h3>
              <p className={`${INTER} m-0 text-[14px] leading-[normal] text-white/72 md:leading-[1.55] md:text-[#BDBDBD]`}>{event.location}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
