"use client";

import { useEffect, useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { RequestForm } from "./RequestForm";
import { RequestTracker } from "./RequestTracker";
import { PromiseCard, ReceivedPreview, StatusCard } from "./RequestSidebar";
import { STATUS_CARD_ID, loadRequests, type SavedRequest } from "./requestData";
import { ANTON, INTER, Icon } from "./requestUi";

// Figma WebReDesign "Request - 01 Default" (494:7406) to "04 Tracking" (494:8057). The figures are
// for 1440 wide (md:). Mobile ("Request - 01 Default - Mobile", 494:8196) stacks the header, the form
// as a full-width grey band, then the status and promise cards. The tracker has no mobile design.
// The open ticket lives in the URL (?ticket=NZR-12345), so the browser's back button returns to the form.

const NAV_EVENT = "nazr-request-nav";

function subscribeTicket(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(NAV_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(NAV_EVENT, onChange);
  };
}

function useOpenTicket() {
  return useSyncExternalStore(
    subscribeTicket,
    () => new URLSearchParams(window.location.search).get("ticket"),
    () => null,
  );
}

// Requests opened in this visit, in case the browser won't store them (private mode, storage full).
const opened = new Map<string, SavedRequest>();

function findRequest(ticket: string) {
  return opened.get(ticket) ?? loadRequests().find((r) => r.ticket === ticket) ?? null;
}

function openTicket(request: SavedRequest) {
  opened.set(request.ticket, request);
  window.history.pushState(null, "", `?ticket=${encodeURIComponent(request.ticket)}`);
  window.dispatchEvent(new Event(NAV_EVENT));
  window.scrollTo({ top: 0 });
}

export function RaiseRequest() {
  const ticket = useOpenTicket();
  // Only tickets raised in this browser can be shown: there is no ticket database to look others up in.
  const request = useMemo(() => (ticket ? findRequest(ticket) : null), [ticket]);

  // "Check Request Status" on the Help page links to #check-status.
  useEffect(() => {
    if (window.location.hash !== `#${STATUS_CARD_ID}`) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(STATUS_CARD_ID)?.scrollIntoView({ block: "start" });
      document.getElementById("request-ticket")?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="flex w-full flex-col bg-white text-[#111111] md:gap-10 md:px-[120px] md:pt-16 md:pb-[120px]">
      <div className="flex flex-col gap-5 px-4 pt-6 pb-8 md:contents">
        <Link
          href="/help"
          className={`${INTER} flex items-center gap-2 self-start text-[14px] leading-[1.5] font-medium text-[#111111]/64 transition-colors hover:text-[#111111]`}
        >
          <Icon icon={ChevronLeft} size={16} />
          Back to Help Centre
        </Link>

        <header className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-10">
          <div className="flex flex-col gap-4">
            <p
              className={`${INTER} m-0 flex items-center gap-3 text-[12px] leading-[1.2] font-medium tracking-[1.68px] uppercase text-[#E6007E]`}
            >
              <span aria-hidden="true" className="block h-[2px] w-7 bg-[#E6007E]" />
              {request ? "Request submitted" : "Report a problem"}
            </p>
            <h1 className={`${ANTON} m-0 text-[48px] leading-none uppercase md:text-[90px]`}>
              {request ? "We’re on it." : "Raise a request."}
            </h1>
          </div>
          <p className={`${INTER} m-0 text-[14px] leading-[1.5] text-[#111111]/64 md:w-[460px] md:shrink-0 md:pt-5 md:text-[16px] md:leading-[1.6]`}>
            {request
              ? `Your request ${request.ticket} is in. Keep this ticket ID to check on it. We will reply on the phone or email you gave us.`
              : "Damaged, wrong, missing or delayed? Tell us what happened and we will sort it. One form for every order problem."}
          </p>
        </header>
      </div>

      <div className="flex flex-col md:flex-row md:items-start md:gap-8">
        {request ? <RequestTracker key={request.ticket} request={request} /> : <RequestForm onSubmitted={openTicket} />}
        <aside className="flex min-w-0 flex-col gap-4 px-4 py-8 md:w-[380px] md:shrink-0 md:gap-5 md:p-0">
          {!request && <ReceivedPreview />}
          <StatusCard onOpen={openTicket} showStages={!request} />
          <PromiseCard />
        </aside>
      </div>
    </section>
  );
}
