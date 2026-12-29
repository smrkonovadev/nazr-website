import Link from "next/link";

const BUTTON =
  "flex h-[48px] w-full items-center justify-center rounded-[4px] text-[16px] font-bold transition-colors sm:w-[200px]";

export function GiveawayEnded() {
  return (
    <section className="relative flex min-h-[80vh] w-full flex-col items-center justify-center overflow-hidden bg-[#0C0B0E] px-6 py-20 text-center text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 size-[320px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#E6007E_0%,transparent_70%)] opacity-20 blur-3xl"
      />
      <Link href="/" className="relative font-[family-name:var(--font-anton)] text-[36px] leading-[36px] tracking-[-0.025em] text-[#E6007E]">
        NAZR
      </Link>
      <h1 className="relative m-0 mt-8 font-[family-name:var(--font-anton)] text-[46px] leading-[50px] font-normal uppercase sm:text-[64px] sm:leading-[68px]">
        This giveaway <span className="text-[#E6007E]">has ended.</span>
      </h1>
      <p className="relative m-0 mt-5 max-w-[460px] text-balance font-[family-name:var(--font-inter)] text-[16px] leading-[25px] text-white/80">
        Entries for the NAZR Mystery Box at MMASFH closed at 6&nbsp;PM on 31&nbsp;October 2026. Thank you to everyone who entered.
      </p>
      <div className="relative mt-8 flex w-full max-w-[420px] flex-col gap-3 font-[family-name:var(--font-inter)] sm:flex-row sm:justify-center">
        <Link href="/shop" className={`${BUTTON} bg-[#E6007E] text-white hover:bg-[#cc0070]`}>
          Shop the tools
        </Link>
        <Link href="/nazrapp" className={`${BUTTON} border border-white/60 text-white hover:bg-white/10`}>
          Get the App
        </Link>
      </div>
      <p className="relative m-0 mt-8 font-[family-name:var(--font-inter)] text-[13px] leading-[20px] text-white/65">
        <Link href="/giveaway/terms" className="underline underline-offset-2 hover:text-white">
          Giveaway terms
        </Link>
        . Want your entry deleted? Email{" "}
        <a href="mailto:support@nazrco.in" className="underline underline-offset-2 hover:text-white">
          support@nazrco.in
        </a>
        .
      </p>
    </section>
  );
}
