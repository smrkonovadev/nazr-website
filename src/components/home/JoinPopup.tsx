"use client";

import { useEffect, useRef, useState } from "react";
// Not ZoomImage: the pop-up sits outside DesktopScaler, so its sizes are real screen px.
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { INTER } from "@/components/home/shared";
import { useMobileImageZoom } from "@/components/ui/MobileImageZoom";
import { useNavigation } from "@/context/NavigationContext";
import { NOTICES } from "@/lib/consentNotices";
import { popupAllowed, rememberDismissed, rememberShown } from "@/lib/popupMemory";
import { trackEvent } from "@/lib/tracking";
import { useJoinForm } from "@/lib/useJoinForm";

// The NAZR community pop-up, on the homepage only. It opens after 20 seconds on the page or 40% of the way down,
// once per visit, and stays away for 7 days after it is closed and for good once someone has joined (popupMemory).
// A sheet at the bottom of the screen on phones, a two-column card from md up.

const OPEN_AFTER_SECONDS = 20;
const OPEN_AFTER_SCROLL = 0.4;
const TICK_MS = 500;

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]";

function scrolledFraction() {
  const room = document.documentElement.scrollHeight - window.innerHeight;
  return room > 0 ? window.scrollY / room : 0;
}

export function JoinPopup() {
  const [open, setOpen] = useState(false);
  const { isMenuOpen } = useNavigation();
  const { isOpen: isPhotoOpen } = useMobileImageZoom();
  const busy = isMenuOpen || isPhotoOpen;
  const seconds = useRef(0);

  useEffect(() => {
    if (open || busy || !popupAllowed()) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      seconds.current += TICK_MS / 1000;
      if (seconds.current < OPEN_AFTER_SECONDS && scrolledFraction() < OPEN_AFTER_SCROLL) return;
      // Never interrupt someone who is typing, such as in the footer sign-up. It opens once they are done.
      if (document.activeElement?.matches("input, textarea, select")) return;
      window.clearInterval(timer);
      // Asked again here, as they may have joined from the footer or closed it in another tab since.
      if (!popupAllowed()) return;
      rememberShown();
      trackEvent("popup_shown");
      setOpen(true);
    }, TICK_MS);
    return () => window.clearInterval(timer);
  }, [open, busy]);

  return open ? <JoinDialog onClose={() => setOpen(false)} /> : null;
}

function JoinDialog({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const doneRef = useRef<HTMLButtonElement>(null);
  const pressedOutside = useRef(false);
  const join = useJoinForm("homepage-popup");
  const joined = join.status === "joined";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    // Not the first field, which would open the keyboard on phones.
    dialog.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      dialog.close();
    };
  }, []);

  // The form, and the button that had focus, are gone once someone has joined.
  useEffect(() => {
    if (joined) doneRef.current?.focus();
  }, [joined]);

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      tabIndex={-1}
      aria-labelledby="join-popup-title"
      data-lenis-prevent
      data-no-zoom="true"
      // Runs for every way of closing: the buttons, Escape and a click outside.
      onClose={() => {
        if (dialogRef.current?.open) return;
        if (!joined) rememberDismissed();
        onClose();
      }}
      // Both ends of the click must be outside, so selecting text and letting go out there doesn't close it.
      onMouseDown={(e) => {
        pressedOutside.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (pressedOutside.current && e.target === e.currentTarget) close();
      }}
      className={`${INTER} fixed inset-x-0 top-auto bottom-0 m-0 w-full max-w-none overflow-hidden rounded-t-[16px] border border-b-0 border-[rgba(255,255,255,0.2)] bg-[#0B0B0B] p-0 text-white outline-none backdrop:bg-black/70 motion-safe:transition-[opacity,translate] motion-safe:duration-300 motion-safe:ease-out motion-safe:starting:translate-y-6 motion-safe:starting:opacity-0 md:inset-0 md:m-auto md:h-fit md:w-[min(880px,calc(100vw-48px))] md:rounded-[16px] md:border-b`}
    >
      <div className="grid max-h-[92dvh] overflow-y-auto overscroll-contain md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="relative h-[calc(100vw*9/16)] max-md:[@media(max-height:640px)]:h-[96px] max-md:[@media(min-height:641px)_and_(max-height:760px)]:h-[132px] md:h-auto md:min-h-[500px]">
          {/* The women sit right of centre in the photo, so on phones it is 8% wider than the frame and pinned to the
              right: that trims the empty left edge and centres them. */}
          <div className="absolute inset-y-0 right-0 w-[108%] md:w-full">
            <Image
              src="/images/footer/sequence/wide/053.webp"
              alt=""
              fill
              sizes="(max-width: 767px) 100vw, 900px"
              className="object-cover object-[50%_0%] max-md:[@media(min-height:641px)_and_(max-height:760px)]:object-[50%_68%] max-md:[@media(max-height:640px)]:object-[50%_48%] md:object-[55%_50%]"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,transparent_75%,#0B0B0B_100%)] md:bg-[linear-gradient(90deg,transparent_75%,#0B0B0B_100%)]"
          />
        </div>

        <div className="flex flex-col justify-center px-5 pt-3 pb-[max(20px,env(safe-area-inset-bottom))] md:px-10 md:py-12">
          <p className="sec-eyebrow">THE NAZR COMMUNITY</p>
          <h2 id="join-popup-title" className="sec-title">
            {joined ? (
              <>
                You&apos;re <span className="text-[#E6007E]">in.</span>
              </>
            ) : (
              <>
                Stare back, <span className="text-[#E6007E]">together.</span>
              </>
            )}
          </h2>
          <p role="status" className="sec-sub text-pretty text-[#BDBDBD]">
            {joined
              ? "Thanks for joining NAZR. You'll hear from us about drops, events and offers."
              : "Be the first to hear about new drops, events and offers."}
          </p>

          {joined ? (
            <button
              ref={doneRef}
              type="button"
              onClick={close}
              className={`mt-6 h-[44px] w-full cursor-pointer rounded-[4px] bg-[#E6007E] text-[16px] font-bold text-white transition-colors hover:bg-[#cc0070] ${FOCUS}`}
            >
              Keep exploring
            </button>
          ) : (
            <form onSubmit={join.join} noValidate className="mt-3 flex flex-col md:mt-4">
              <label htmlFor="popup-contact" className="text-[14px] leading-[20px] font-medium">
                Email or WhatsApp number
              </label>
              <input
                id="popup-contact"
                type="text"
                value={join.contact}
                onChange={(e) => join.changeContact(e.target.value)}
                readOnly={join.status === "sending"}
                aria-invalid={!!join.error}
                aria-describedby={join.error ? "popup-error" : undefined}
                placeholder="you@email.com or 98765 43210"
                maxLength={100}
                required
                className="mt-2 h-[44px] w-full rounded-[4px] border border-[rgba(255,255,255,0.45)] bg-[#1B1B1B] px-4 text-[16px] text-white transition-colors outline-none placeholder:text-[rgba(255,255,255,0.55)] focus:border-[#FFFFFF]"
              />
              <label className="mt-3 flex cursor-pointer items-start gap-[10px] py-1 text-[14px] leading-[20px] text-[rgba(255,255,255,0.85)]">
                <input
                  id="popup-consent"
                  type="checkbox"
                  checked={join.consent}
                  onChange={(e) => join.changeConsent(e.target.checked)}
                  className={`m-0 mt-[1px] size-[18px] shrink-0 cursor-pointer accent-[#E6007E] ${FOCUS}`}
                />
                <span>{NOTICES.joinMarketing}</span>
              </label>
              {join.error && (
                <p id="popup-error" role="alert" className="m-0 mt-2 text-[14px] leading-[20px] text-[#FF5FB2]">
                  {join.error}
                </p>
              )}
              <button
                type="submit"
                disabled={join.status === "sending"}
                className={`mt-4 h-[44px] w-full cursor-pointer rounded-[4px] bg-[#E6007E] text-[16px] font-bold text-white transition-colors hover:bg-[#cc0070] disabled:cursor-default disabled:opacity-70 ${FOCUS}`}
              >
                {join.status === "sending" ? "Joining…" : "Join"}
              </button>
              <div className="mt-2 flex items-center justify-between text-[14px] leading-[20px] text-[rgba(255,255,255,0.75)]">
                <button type="button" onClick={close} className={`-ml-2 cursor-pointer rounded-[4px] px-2 py-3 hover:text-white ${FOCUS}`}>
                  Not now
                </button>
                {/* A new tab, so reading it doesn't lose what they typed. */}
                <Link
                  href="/privacy-policy"
                  target="_blank"
                  className={`-mr-2 rounded-[4px] px-2 py-3 underline underline-offset-2 hover:text-white ${FOCUS}`}
                >
                  Privacy Policy
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Outside the scrolling part, so it can always be reached. */}
      <button
        type="button"
        aria-label="Close"
        onClick={close}
        className={`absolute top-3 right-3 flex size-11 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black ${FOCUS}`}
      >
        <X aria-hidden="true" size={20} />
      </button>
    </dialog>
  );
}
