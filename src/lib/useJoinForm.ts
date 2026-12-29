"use client";

import { useRef, useState, type FormEvent } from "react";
import { leadSource, newSubmissionId } from "@/lib/leadSource";
import { rememberJoined } from "@/lib/popupMemory";
import { submitForm } from "@/lib/submitForm";
import { trackLead } from "@/lib/tracking";
import { contactKind, validateContact } from "@/lib/validateContact";

/** Where someone joined from, as saved in the leads Sheet's form_id column. */
export type JoinForm = "footer" | "homepage-popup";

const channelOf = (contact: string) => (contact.trim() ? contactKind(contact) : null);

/** "Email or WhatsApp number" with permission for that channel: the footer sign-up and the homepage pop-up. */
export function useJoinForm(form: JoinForm) {
  const [contact, setContact] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "joined">("idle");
  const [error, setError] = useState<string | null>(null);
  // Set at once, unlike `status`, so two quick taps can't join twice.
  const joining = useRef(false);
  // Kept for a retry, and renewed when the email or number changes.
  const submissionId = useRef<string | null>(null);
  const channel = channelOf(contact);

  const changeContact = (value: string) => {
    // Permission is for one channel, so it is asked again if an email becomes a number or the other way round,
    // or if the box is emptied. An empty box counts as email, which is the permission the pop-up shows first.
    const next = channelOf(value);
    if (next === null ? channel !== null : next !== (channel ?? "email")) setConsent(false);
    setContact(value);
    setError(null);
    setStatus("idle");
    submissionId.current = null;
  };

  const changeConsent = (ticked: boolean) => {
    setConsent(ticked);
    setError(null);
  };

  const join = async (e: FormEvent) => {
    e.preventDefault();
    if (joining.current || status === "joined") return;
    const problem = validateContact(contact) ?? (consent ? null : "Please tick the box so we can message you.");
    setError(problem);
    if (problem) return;

    joining.current = true;
    setStatus("sending");
    try {
      await submitForm(
        "/api/join",
        {
          form,
          contact: contact.trim(),
          consent,
          submissionId: (submissionId.current ??= newSubmissionId()),
          source: leadSource(),
        },
        "We couldn't add you right now. Please try again in a few minutes.",
      );
      rememberJoined();
      trackLead(form, "b2c", { channel: contactKind(contact) });
      submissionId.current = null;
      setContact("");
      setConsent(false);
      setStatus("joined");
    } catch (err) {
      setStatus("idle");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      joining.current = false;
    }
  };

  return { contact, changeContact, channel, consent, changeConsent, status, error, join };
}
