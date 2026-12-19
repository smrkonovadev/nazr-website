import Link from "next/link";
import { ANTON, INTER, SmallArrow } from "@/components/home/shared";
import { RETURNS_POLICY_HREF, SECTION } from "@/components/help/helpData";

// Figma "ShopPage - mobile", "Good to know" (423:11168). Mobile only: the desktop shop page has no FAQ.
// The answers are the site's existing copy (Help Centre FAQs and the home page "Ask us anything").

type Faq = { q: string; a: string; link?: { label: string; href: string } };

const FAQS: Faq[] = [
  {
    q: "Which product is right for me?",
    a: "The NAZR 360° safety system works best together: keep On Me pepper spray on your keys or bag for physical defense, Sip Check for nights out and social drinks, and the NAZR app with Shield Mode and Trusted Circle active on your phone.",
  },
  {
    q: "How do I place an order?",
    a: "You can order On Me pepper spray and Sip Check directly from our online store at nazrco.in/shop with fast, discreet delivery across India.",
  },
  {
    q: "What payment methods do you accept?",
    a: "UPI, debit/credit cards and net banking. Cash on Delivery (COD) is available across most serviceable pin codes in India.",
  },
  {
    q: "How long does delivery take?",
    a: "Metro cities take 3 to 5 business days and other areas 5 to 10 business days. These are estimates and can vary with location and courier.",
  },
  {
    q: "What is your return and refund policy?",
    a: "Because these are personal safety products, we only accept returns for manufacturing defects, damage in transit, or wrong or missing items. Tell us within 48 hours of delivery, with photos or video. Approved refunds go back to your original payment method.",
    link: { label: "Returns policy", href: RETURNS_POLICY_HREF },
  },
];

export function ShopGoodToKnow() {
  return (
    <section aria-labelledby="good-to-know" className={`${INTER} w-full bg-white text-[#111111] px-4 py-11`}>
      <div className="flex flex-col items-start gap-3">
        <h2 id="good-to-know" className={`${ANTON} m-0 text-[36px] leading-none`}>
          GOOD TO KNOW.
        </h2>
        {/* Figma's text box is 361px wide (393 frame); ours is 358, which would push "products," down a line. */}
        <p className="-mb-[27.7px] md:mb-0 m-0 self-stretch -mr-2 text-[14px] leading-[1.45] text-[#555555]">
          Here are some common questions about our products, orders and more.
        </p>
        <Link
          href={`/help#${SECTION.faqs}`}
          className="flex items-center gap-2 text-[16px] leading-[20px] font-bold text-[#E6007E] hover:text-[#cc0070] transition-colors"
        >
          Visit Help Centre
          <SmallArrow className="btn-arrow w-[13px] h-[11px]" />
        </Link>
      </div>

      <div className="mt-3 pt-2">
        {FAQS.map((faq, i) => (
          <details key={faq.q} className={`group border-b border-[#E0E0E0] ${i === 0 ? "border-t" : ""}`}>
            <summary className="flex items-center justify-between gap-4 py-[18px] cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <span className="text-[16px] leading-[1.3] font-medium">{faq.q}</span>
              <span aria-hidden="true" className="shrink-0 text-[24px] leading-[24px] text-[#E6007E] transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="m-0 -mt-1 pb-[18px] pr-8 text-[14px] leading-[1.45] text-[#555555]">
              {faq.a}
              {faq.link && (
                <>
                  {" "}
                  <Link href={faq.link.href} className="font-bold text-[#E6007E] underline underline-offset-2">
                    {faq.link.label}
                  </Link>
                </>
              )}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
