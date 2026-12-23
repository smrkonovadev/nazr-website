import Image from "@/components/ui/ZoomImage";

export function AboutContactUs() {
  return (
    <section className="w-full bg-[#f4f4f4] max-md:pt-[20px] md:pt-[40px] pb-[48px] px-4 flex flex-col items-center justify-center text-center relative -mt-[2px] border-none outline-none z-20">
      {/* ======================= */}
      {/* MOBILE LAYOUT           */}
      {/* ======================= */}
      <div className="flex md:hidden flex-col items-center text-center w-full max-w-[400px] px-2 mx-auto">
        <h2
          className="m-0 text-[#161616] font-[family-name:var(--font-anton)] font-normal uppercase text-[46px] leading-[90%] tracking-[-0.03em] text-center"
        >
          JOIN THE CONVERSATION.
        </h2>

        <p
          className="mt-[12px] text-[#161616] font-['Inter',_sans-serif] font-normal text-[16px] leading-[140%] tracking-[-0.03em] text-center opacity-90"
        >
          NAZR is built through conversations with the people we build for. We'd love to hear yours.
        </p>

        <button
          className="mt-[16px] bg-[#F80090] hover:bg-[#d6007b] transition-colors text-white border border-[#F80090] shadow-sm font-normal text-[16px] leading-[150%]"
          style={{
            fontFamily: "Roboto, sans-serif",
            width: "127px",
            height: "40px",
            padding: "8px 20px",
            borderRadius: "4px",
            borderWidth: "1px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            opacity: 1
          }}
        >
          <span
            style={{
              fontFamily: "Roboto, sans-serif",
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "150%",
              width: "87px",
              height: "24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: 1,
              whiteSpace: "nowrap"
            }}
          >
            Tell us More
          </span>
        </button>
      </div>

      {/* ======================= */}
      {/* DESKTOP LAYOUT          */}
      {/* ======================= */}
      <div className="hidden md:flex flex-col items-center max-w-[621px] mx-auto">
        <h2
          className="m-0 text-[#161616] uppercase"
          style={{
            fontFamily: "var(--font-anton), sans-serif",
            fontWeight: 400,
            fontSize: "100px",
            lineHeight: "90%",
            letterSpacing: "-0.03em",
            textAlign: "center"
          }}
        >
          JOIN THE CONVERSATION.
        </h2>

        <p
          className="text-[#161616]"
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 400,
            fontSize: "20px",
            lineHeight: "140%",
            letterSpacing: "-0.03em",
            textAlign: "center",
            marginTop: "12px",
            maxWidth: "460px"
          }}
        >
          NAZR is built through conversations with the <br /> people we build for. We'd love to hear yours.
        </p>

        <button
          className="bg-[#F80090] hover:bg-[#d6007b] transition-colors text-white border border-[#F80090]"
          style={{
            fontFamily: "Roboto, sans-serif",
            fontSize: "16px",
            lineHeight: "150%",
            width: "127px",
            height: "40px",
            padding: "8px 20px",
            borderRadius: "4px",
            borderWidth: "1px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            marginTop: "24px",
            opacity: 1
          }}
        >
          <span
            style={{
              fontFamily: "Roboto, sans-serif",
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: "150%",
              width: "87px",
              height: "24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: 1,
              whiteSpace: "nowrap"
            }}
          >
            Tell us More
          </span>
        </button>
      </div>
    </section>
  );
}
