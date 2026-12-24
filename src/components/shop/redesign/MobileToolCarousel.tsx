"use client";

import Image from "@/components/ui/ZoomImage";
import { useRef, useState } from "react";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";
import { NAZR_360, ON_ME, SIP_CHECK, formatPrice, type ShopProduct } from "./products";

// alt and shopLabel: the SEO spec's card photo alt text and "Shop Now" accessible names.
// inset: how much room the photo leaves inside the card. The Sip Check sticker is drawn larger in its
// file than the other two, so it sits back a little further.
const TOOLS: { product: ShopProduct; alt: string; shopLabel: string; description: string; color: string; thumb: string; inset?: string }[] = [
  { product: ON_ME, alt: "NAZR On Me silver safety spray, a pepper spray bag charm", shopLabel: "Shop On Me safety spray", description: "Your everyday safety spray.", color: "#EBD2DB", thumb: "left-[22px] top-[2px] w-[58px] h-[96px]" },
  { product: SIP_CHECK, alt: "NAZR Sip Check anti-spiking drink sticker, a drink cover for your glass", shopLabel: "Shop Sip Check anti-spiking drink sticker", description: "Anti-spiking drink stickers.", color: "#EEDDFF", thumb: "left-[5px] top-[7px] w-[91px] h-[86px]", inset: "inset-[8%]" },
  { product: NAZR_360, alt: "NAZR 360° safety gift set with silver On Me safety spray and Sip Check stickers", shopLabel: "Shop the NAZR 360° safety gift set", description: "Two safety tools. One bundle.", color: "#080808", thumb: "left-[3px] top-[10px] w-[94px] h-[80px]" },
];

function Star({ className }: { className: string }) {
  return <svg viewBox="0 0 16.8 16" className={className} aria-hidden="true"><path d="M8.4 0L11 5.3L16.8 6.1L12.6 10.2L13.6 16L8.4 13.3L3.2 16L4.2 10.2L0 6.1L5.8 5.3L8.4 0Z" fill="#E6007E" /></svg>;
}

export function MobileToolCarousel() {
  const [active, setActive] = useState(0);
  const startX = useRef<number | null>(null);
  const current = TOOLS[active];
  const select = (index: number) => setActive((index + TOOLS.length) % TOOLS.length);
  const onPointerDown = (event: React.PointerEvent<HTMLElement>) => { startX.current = event.clientX; };
  const onPointerUp = (event: React.PointerEvent<HTMLElement>) => {
    if (startX.current === null) return;
    const delta = event.clientX - startX.current;
    if (Math.abs(delta) > 40) select(active + (delta < 0 ? 1 : -1));
    startX.current = null;
  };

  return (
    <section aria-label="Explore the three tools" className="relative overflow-hidden bg-[#111111] px-[clamp(16px,6vw,24px)] pt-8 pb-8 text-white md:hidden">
      <div className="mx-auto w-full max-w-[480px]">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className={`mb-[11.3px] md:mb-0 ${ANTON} m-0 uppercase text-[clamp(30px,9vw,40px)] leading-none tracking-tight`}>Three tools<span className="text-[#E6007E]">.</span></h2>
          <div className="flex shrink-0 gap-2">
            {[-1, 1].map((direction) => <button key={direction} type="button" onClick={() => select(active + direction)} aria-label={direction < 0 ? "Previous product" : "Next product"} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#E6007E] hover:text-[#E6007E] focus-visible:outline-2 focus-visible:outline-[#E6007E]"><SmallArrow className={`h-3 w-4 ${direction < 0 ? "rotate-180" : ""}`} /></button>)}
          </div>
        </div>

        <div onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => { startX.current = null; }} className="touch-pan-y select-none">
          <div key={current.product.id} data-zoom-title={current.product.zoomTitle.replace("{colour}", "SILVER")} className="group relative aspect-[1.18] w-full overflow-hidden rounded-[24px] transition-colors duration-500 motion-reduce:transition-none" style={{ backgroundColor: current.color }}>
            <svg className="pointer-events-none absolute inset-[8%] h-[84%] w-[84%] animate-[orbit_18s_linear_infinite] motion-reduce:animate-none" viewBox="0 0 360 300" fill="none" aria-hidden="true"><ellipse cx="180" cy="150" rx="150" ry="82" stroke="#E6007E" strokeOpacity=".55" strokeWidth="1.2" transform="rotate(-24 180 150)"/><ellipse cx="180" cy="150" rx="140" ry="94" stroke="#E6007E" strokeOpacity=".32" strokeWidth="1.2" transform="rotate(27 180 150)"/></svg>
            <Star className="absolute right-[11%] top-[13%] h-8 w-8 animate-pulse motion-reduce:animate-none" />
            <Star className="absolute left-[10%] bottom-[15%] h-4 w-4 animate-pulse motion-reduce:animate-none" />
            <div className={`absolute ${current.inset ?? "inset-[4%]"} animate-[float_4s_ease-in-out_infinite] motion-reduce:animate-none`}>
              <Image src={current.product.id === "nazr-360" ? "/images/shop-new/nazr-360-transparent.png" : current.product.image} alt={current.alt} fill priority sizes="(max-width: 767px) 90vw" className="object-contain p-[1%] transition-transform duration-500 ease-out group-hover:scale-[1.06]" />
            </div>
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-[5px]" aria-hidden="true">{TOOLS.map((tool, i) => <span key={tool.product.id} className={`h-1 rounded-full transition-all duration-300 ${i === active ? "w-8 bg-[#E6007E]" : "w-[18px] bg-[#E6007E]/35"}`} />)}</div>
          </div>
        </div>

        <div className="mt-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className={`${ANTON} m-0 text-[clamp(30px,9vw,40px)] leading-none`}><a href={`#${current.product.id}`}>{current.product.name}</a></h3>
            <p className={`${INTER} mt-2 mb-0 text-[16px] leading-5 text-white/85`}>{current.description}</p>
          </div>
          <div className="shrink-0 pt-1 text-right">
            <p className={`${ANTON} m-0 text-[28px] leading-none`}>{formatPrice(current.product.price)}</p>
            <p className={`${INTER} mt-2 mb-0 flex items-center justify-end gap-1 text-[13px]`}><Star className="h-3 w-3" />{current.product.rating} ({current.product.reviewCount})</p>
          </div>
        </div>

        <a href={current.product.url} aria-label={current.shopLabel} className={`${INTER} mt-5 flex h-[58px] w-full items-center justify-center gap-2 rounded-[4px] bg-[#E6007E] px-5 text-[17px] font-bold text-white transition-colors hover:bg-[#c9006e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}><span>Shop Now</span><span className="text-[25px] leading-none" aria-hidden="true"><span className="btn-arrow" aria-hidden="true">↗</span></span></a>

        <div className="mt-5 grid grid-cols-3 gap-2" aria-label="Choose a product">
          {TOOLS.map(({ product, thumb, color }, index) => <button key={product.id} type="button" onClick={() => select(index)} aria-label={`Show ${product.name}`} aria-pressed={index === active} className={`group relative aspect-[1.2] min-w-0 overflow-hidden rounded-[13px] border-2 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${index === active ? "border-[#E6007E] shadow-[0_0_14px_#e6007e55]" : "border-white/15 opacity-75 hover:opacity-100"}`} style={{ backgroundColor: color }}><span className={`absolute ${thumb}`}><Image src={product.id === "nazr-360" ? "/images/shop-new/nazr-360-transparent.png" : product.image} alt="" fill sizes="100px" className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.08]" /></span><span className="sr-only">{product.name}</span></button>)}
        </div>
      </div>
      <style jsx>{`@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}@keyframes orbit{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){*{animation-duration:0.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`}</style>
    </section>
  );
}
