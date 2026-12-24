"use client";

import { useEffect, useRef, useState } from "react";
import Image from "@/components/ui/ZoomImage";
import Link from "next/link";
import { trackMetaViewContent } from "@/components/MetaPixel";
import { ANTON, CartIcon, INTER, SmallArrow, Stars, SHOP_LINKS } from "./shared";

// Figma WebReDesign "02_The_3_Tools" (node 245:1495), 1440 x 1000.

type Product = {
  id: string;
  eyebrow: string;
  title: string;
  /** Figma breaks the copy into fixed lines; desktop keeps them, mobile lets them wrap. */
  lines: string[];
  rating: string;
  reviewCount: number;
  price: number;
  originalPrice: number;
  image: string;
  imageAlt: string;
  /** Box of the product art in the image panel: mobile (node 168:341, panel ~337 x 240), then desktop (368 x 272). */
  imageBox: string;
  href: string;
  name: string;
  featured?: boolean;
};

// Ratings and review counts match the shop page (components/shop/ProductScrollStack/data.ts);
// the Figma uses a "4.X · XX reviews" placeholder there.
const PRODUCTS: Product[] = [
  {
    id: "on-me",
    eyebrow: "SAFETY SPRAY",
    title: "ON ME",
    lines: ["A safety spray that clips on as a bag charm.", "Glows in the dark, so it's easy to find at night.", "35 to 40 bursts."],
    rating: "4.9",
    reviewCount: 47,
    price: 777,
    originalPrice: 999,
    image: "/images/shop-new/on-me-v3.webp",
    imageAlt: "NAZR On Me pink safety spray bag charm, a pepper spray keychain that glows in the dark",
    imageBox: "left-[calc(50%-80px)] top-[10px] w-[160px] h-[220px] md:left-[96.7px] md:top-[18px] md:w-[174.6px] md:h-[240px]",
    href: SHOP_LINKS.onMe,
    name: "On Me Safety Spray",
  },
  {
    id: "sip-check",
    eyebrow: "ANTI-SPIKING DRINK STICKER",
    title: "SIP CHECK",
    lines: ["India's first anti-spiking drink sticker. Peel, stick,", "sip. Seals your drink in seconds. Pack of 11."],
    rating: "4.5",
    reviewCount: 32,
    price: 444,
    originalPrice: 555,
    // The sharper shop-page cut (686 x 780); on phones it fills the image area like On Me.
    image: "/images/shop-new/sip-check-pedestal.webp",
    imageAlt: "NAZR Sip Check anti-spiking drink sticker, a drink cover that seals your glass",
    imageBox: "left-[calc(50%-98px)] top-[9px] w-[196px] h-[223px] md:left-[94.1px] md:top-[41.5px] md:w-[178.5px] md:h-[203px]",
    href: SHOP_LINKS.sipCheck,
    name: "Sip Check Anti Drink Spike Stickers",
  },
  {
    id: "nazr-360",
    eyebrow: "BUNDLE: ON ME + SIP CHECK",
    title: "NAZR 360°",
    lines: ["One On Me and one Sip Check together, for", "your bag and your night out."],
    rating: "5.0",
    reviewCount: 18,
    price: 999,
    originalPrice: 1111,
    // The silver bundle on its pedestal, as on the shop page.
    image: "/images/shop-new/nazr-360-silver.webp",
    imageAlt: "NAZR 360° bundle: silver On Me spray, its box and Sip Check drink stickers on a pedestal",
    imageBox: "left-[calc(50%-115px)] top-[8px] w-[230px] h-[226px] md:left-[54px] md:top-[4px] md:w-[260px] md:h-[252px]",
    href: SHOP_LINKS.bundle,
    name: "NAZR 360° Bundle Pack",
    featured: true,
  },
];

// Figma cart: basket path plus two 3.2px wheels.
function ProductCard({ product }: { product: Product }) {
  const trackView = () =>
    trackMetaViewContent({
      content_name: product.name,
      content_ids: [product.id],
      content_type: "product",
      value: product.price,
      currency: "INR",
    });
  return (
    <article
      data-other={product.featured ? undefined : ""}
      className={`group relative flex flex-col gap-[14px] bg-[#252525] rounded-[16px] p-3 w-full outline outline-[1.5px] -outline-offset-[0.75px] transition-[outline-color,box-shadow] duration-300 hover:outline-[#D41380] hover:shadow-[0_0_10px_rgba(248,0,144,0.55)] md:gap-0 md:px-4 md:pt-4 md:pb-[14px] md:w-[400px] md:h-[606px] ${
        product.featured ? "outline-[#EC008C] shadow-[0_0_10px_rgba(248,0,144,0.55)] group-has-[[data-other]:hover]/cards:outline-transparent group-has-[[data-other]:hover]/cards:shadow-none hover:outline-[#D41380]" : "outline-transparent"
      }`}
    >
      <div className="relative w-full h-[240px] md:h-[272px] rounded-[12px] bg-[#1B1B1B] overflow-hidden">
        <div className={`absolute ${product.imageBox}`}>
          <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 767px) 320px, 374px" className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.06]" />
        </div>
      </div>

      <div className="flex flex-col flex-1 gap-[6px] px-1 md:gap-0 md:px-3 md:pt-6">
        <p className={`translate-y-[0px] md:translate-y-[0px] ${INTER} m-0 text-[14px] leading-[20px] font-bold tracking-normal text-[#EC008C]`}>{product.eyebrow}</p>
        <h3 className={`${ANTON} m-0 mt-[10px] text-[28px] leading-[1.1] text-white md:mt-[16px] md:-ml-[2px] md:text-[36px] md:leading-[44px]`}>
          <a href={product.href} onClick={trackView}>
            {product.title}
          </a>
        </h3>
        <p className={`${INTER} m-0 text-[16px] leading-[22px] text-[#BDBDBD] md:-mt-[3px] md:leading-[22px]`}>
          {product.lines.map((line) => (
            <span key={line} className="md:block md:whitespace-nowrap">
              {line}{" "}
            </span>
          ))}
        </p>

        <div className="mt-auto flex flex-col gap-[6px] pt-[6px] md:block md:pt-[14px]">
          <div className="flex items-center h-[18px]">
            <span className="ml-[1.9px]" aria-hidden="true">
              <Stars size={13.2} gap={2} color="#EC008C" />
            </span>
            <span className={`${INTER} ml-[12px] md:ml-[20.1px] text-[13px] leading-[18px] text-[#BDBDBD]`}>
              <span className="sr-only">Rated </span>
              {product.rating} · {product.reviewCount} reviews
            </span>
          </div>
          <p className={`${INTER} m-0 flex items-baseline gap-2 md:mt-[8px] md:items-start md:gap-[10px]`}>
            <span className="text-[24px] leading-[29px] font-bold text-white">₹{product.price}</span>
            <span className="relative md:mt-[8px] text-[15px] leading-[18px] text-[#BDBDBD] after:absolute after:inset-x-0 after:top-[9px] after:h-[1.2px] after:bg-[#BDBDBD]">
              <span className="sr-only">Was </span>₹{product.originalPrice}
            </span>
          </p>
        </div>
      </div>

      <a
        href={product.href}
        onClick={trackView}
        className={`${INTER} flex items-center justify-center gap-2 h-[46px] mt-4 md:mt-[18px] md:gap-[9px] w-full rounded-[4px] border-[1.5px] border-[#E6007E] bg-transparent hover:bg-[#E6007E] focus-visible:bg-[#E6007E] text-white text-[15px] leading-[18px] font-bold transition-colors`}
      >
        {/* Outlined at rest; on hover/focus the button fills pink and the cart pops in (global .btn-arrow rule). */}
        <span className="btn-arrow md:mt-[2.8px]">
          <CartIcon />
        </span>
        Add to cart
      </a>
    </article>
  );
}

function EcosystemBadge({ className, sizes, imgClassName }: { className: string; sizes: string; imgClassName: string }) {
  const [flipped, setFlipped] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleTap = () => {
    setFlipped(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setFlipped(false), 900);
  };

  return (
    <div
      className={`ecosystem-perspective cursor-pointer select-none ${className}`}
      data-flipped={flipped ? "true" : undefined}
      onClick={handleTap}
    >
      <div className="ecosystem-bob">
        <div className="ecosystem-flip">
          <Image src="/images/home/badge-first-safety-ecosystem.png" alt="India's first safety ecosystem" fill sizes={sizes} className={imgClassName} />
        </div>
      </div>
    </div>
  );
}

export function HomeThreeTools() {
  const [mobileProduct, setMobileProduct] = useState(0);
  // Phones clamp the intro to two lines; a tap shows the whole of it (and a second tap folds it back).
  const [introOpen, setIntroOpen] = useState(false);
  const mobileTouchStart = useRef<number | null>(null);
  const moveMobileProduct = (step: number) => setMobileProduct((current) => (current + step + PRODUCTS.length) % PRODUCTS.length);

  return (
    <section className="relative w-full bg-[#111111] text-white overflow-hidden flex flex-col items-center gap-4 px-4 py-12 md:block md:p-0 md:h-[1016px]">
      <style>{`
        .ecosystem-perspective {
          perspective: 800px;
          -webkit-tap-highlight-color: transparent;
        }
        .ecosystem-bob {
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          animation: ecosystem-float 3.4s ease-in-out infinite;
        }
        .ecosystem-flip {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), filter 0.7s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform, filter;
        }
        .ecosystem-perspective:hover .ecosystem-bob,
        .ecosystem-perspective:active .ecosystem-bob,
        .ecosystem-perspective[data-flipped="true"] .ecosystem-bob {
          animation-play-state: paused;
        }
        .ecosystem-perspective:hover .ecosystem-flip,
        .ecosystem-perspective:active .ecosystem-flip,
        .ecosystem-perspective[data-flipped="true"] .ecosystem-flip {
          transform: rotateY(360deg) scale(1.08);
          filter: drop-shadow(0 0 16px rgba(255, 0, 122, 0.55));
        }
        @keyframes ecosystem-float {
          0%, 100% {
            transform: translateY(-3px);
          }
          50% {
            transform: translateY(3px);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ecosystem-bob {
            animation: none;
          }
        }
      `}</style>
      {/* Heading block */}
      <h2
        className={`${ANTON} m-0 self-stretch uppercase text-center text-[36px] leading-[1.05] text-white md:absolute md:left-[457px] md:top-[74px] md:w-[528px] md:text-[64px] md:leading-[64px]`}
      >
        Safety, designed to go with you.
      </h2>
      <p
        onClick={() => setIntroOpen((open) => !open)}
        className={`${INTER} m-0 ${introOpen ? "" : "line-clamp-2"} cursor-pointer md:cursor-auto self-stretch text-center text-[16px] leading-[22px] text-[#BDBDBD] md:line-clamp-none md:text-white md:absolute md:left-[391px] md:top-[218px] md:w-[634px] md:text-center md:text-[16px] md:leading-[22px]`}
      >
        A growing range of smart safety products designed to work alongside the NAZR application, providing additional ways
        to stay prepared, connected, and supported.
      </p>

      {/* Desktop stickers around the heading */}
      <div className="hidden md:block absolute left-[162.4px] top-[59px] w-[194px] h-[188px]">
        <Image
          src="/images/home/sticker-stare-back.png"
          alt=""
          fill
          sizes="194px"
          className="object-contain hover:animate-[spin_4s_linear_infinite]"
        />
      </div>
      <EcosystemBadge
        className="hidden md:block absolute left-[1087px] top-[74px] w-[196px] h-[117px]"
        sizes="196px"
        imgClassName="object-cover"
      />

      {/* Cards */}
      <div
        className="relative w-full pt-2 overflow-hidden md:hidden"
        onPointerDown={(event) => { mobileTouchStart.current = event.clientX; }}
        onPointerUp={(event) => {
          if (mobileTouchStart.current === null) return;
          const delta = event.clientX - mobileTouchStart.current;
          if (Math.abs(delta) > 40) moveMobileProduct(delta < 0 ? 1 : -1);
          mobileTouchStart.current = null;
        }}
        onPointerCancel={() => { mobileTouchStart.current = null; }}
      >
        <div className="flex touch-pan-y transition-transform duration-500 motion-reduce:transition-none" style={{ transform: `translateX(-${mobileProduct * 100}%)` }}>
          {PRODUCTS.map((product) => (
            <div key={product.id} className="w-full shrink-0 px-px">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        <div className="mt-4 flex w-full items-center justify-center gap-4">
          <button type="button" onClick={() => moveMobileProduct(-1)} aria-label="Previous product" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 text-white"><svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
          <div className="flex items-center gap-2" aria-label={`Product ${mobileProduct + 1} of ${PRODUCTS.length}`}>
            {PRODUCTS.map((product, index) => <button key={product.id} type="button" onClick={() => setMobileProduct(index)} aria-label={`Show ${product.title}`} aria-current={mobileProduct === index ? "true" : undefined} className={`h-2 rounded-full transition-all ${mobileProduct === index ? "w-7 bg-[#E6007E]" : "w-2 bg-white/35"}`} />)}
          </div>
          <button type="button" onClick={() => moveMobileProduct(1)} aria-label="Next product" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 text-white"><svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
        </div>
      </div>

      {/* NAZR 360° is highlighted until another card is hovered; the highlight comes back when the pointer leaves. */}
      <div className="group/cards hidden md:flex md:absolute md:left-[80px] md:top-[290px] md:flex-row md:gap-[40px]">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="relative flex justify-center md:absolute md:left-[599.35px] md:top-[923.35px]">
        <Link
          href="/shop"
          aria-label="View all women's safety products"
          className={`${INTER} inline-flex items-center justify-center gap-2 h-[50px] px-5 rounded-[4px] md:gap-[6.4px] md:h-[51.3px] md:w-[241.3px] md:px-0 border-[1.3px] border-white text-white text-[16px] leading-[19px] font-bold hover:bg-white hover:text-[#111111] transition-colors`}
        >
          View all products
          <SmallArrow strokeWidth={1.8} className="btn-arrow w-[12px] h-[10px] md:w-[13.8px] md:h-[11.8px]" />
        </Link>
      </div>
    </section>
  );
}
