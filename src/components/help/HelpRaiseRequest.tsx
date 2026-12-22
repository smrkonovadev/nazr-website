import Link from "next/link";
import { FileCheck, FileText } from "lucide-react";
import { SmallArrow } from "@/components/home/shared";
import { ANTON, INTER, Icon } from "./ui";
import { CHECK_REQUEST_HREF, RAISE_REQUEST_HREF, SECTION } from "./helpData";

// Figma "Uploaded Image" (node 426:17946): a flattened 1440 x 360 picture of the "Raise a request"
// band, rebuilt here from its measurements. "Raise a Request" opens the request form (/help/request,
// Figma 494:7406) and "Check Request Status" its status card. Desktop only: the mobile design
// (node 426:18265) has no Raise a Request band.

export function HelpRaiseRequest() {
  return (
    <section
      id={SECTION.request}
      aria-labelledby="raise-request-heading"
      className={`${INTER} hidden w-full scroll-mt-4 bg-white text-[#111111] md:block md:px-[120px] md:py-10`}
    >
      <p className="translate-y-[0px] md:translate-y-[0px] m-0 flex items-center gap-[12px] text-[14px] font-semibold leading-[1.2] tracking-[0.14em] uppercase text-[#E6007E]">
        <span aria-hidden="true" className="block w-7 h-[2px] bg-[#E6007E]" />
        Report a problem
      </p>
      <h2 id="raise-request-heading" className={`${ANTON} m-0 mt-4 text-[40px] leading-[0.95] md:text-[64px]`}>
        RAISE A REQUEST.
      </h2>
      <p className="m-0 mt-3 text-[16px] leading-[1.2] text-[#5C5C5C] md:mt-[6px]">
        Something not right with your order? We&apos;re here to help.
      </p>

      <div className="mt-6 flex flex-col items-stretch gap-4 md:flex-row">
        <div className="flex flex-col gap-5 rounded-[20px] bg-[#F4F4F4] p-6 md:h-[128px] md:w-[720px] md:flex-row md:items-center md:justify-between md:gap-6 md:py-0">
          <div className="flex items-start gap-4 md:self-start md:pt-6">
            <span className="icon-grad flex size-12 shrink-0 items-center justify-center rounded-[10px] bg-[#E6007E] text-white">
              <Icon icon={FileText} size={24} />
            </span>
            <div className="flex flex-col">
              <h3 className="m-0 text-[20px] leading-[24px] font-bold md:-mt-0.5">Report an order issue</h3>
              <p className="m-0 mt-1.5 text-[14px] leading-[20px] text-[#5C5C5C]">
                Damaged, wrong, missing or delayed items.
                <br />
                Returns and replacement requests.
              </p>
            </div>
          </div>
          <Link
            href={RAISE_REQUEST_HREF}
            className="group flex h-11 shrink-0 items-center justify-between gap-6 rounded-[4px] bg-[#E6007E] pl-5 pr-5 text-[14px] leading-[17px] font-bold text-white transition-colors hover:bg-[#C4006B] md:w-[204px]"
          >
            Raise a Request
            <SmallArrow className="w-[14px] h-[12px] transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="flex items-start gap-4 rounded-[20px] bg-[#111111] p-6 text-white md:h-[128px] md:flex-1">
          <span className="icon-grad flex size-12 shrink-0 items-center justify-center rounded-[10px] bg-[#E6007E]">
            <Icon icon={FileCheck} size={24} />
          </span>
          <div className="flex flex-col">
            <h3 className="m-0 text-[20px] leading-[24px] font-bold md:-mt-0.5">Already raised a request?</h3>
            <p className="m-0 mt-1.5 text-[14px] leading-[20px] text-[#BDBDBD]">Track updates using your request ID.</p>
            <Link
              href={CHECK_REQUEST_HREF}
              className="group mt-3 inline-flex items-center gap-4 self-start text-[14px] leading-[17px] font-bold text-white hover:text-[#E6007E] transition-colors"
            >
              Check Request Status
              <SmallArrow className="w-[16px] h-[12px] text-[#E6007E] transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
