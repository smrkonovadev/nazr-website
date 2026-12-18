"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ORG_TYPES } from "./resourcesData";
import { ANTON, INTER } from "./ui";

const input = `${INTER} h-12 w-full min-w-0 rounded-[8px] border border-neutral-300 bg-white px-4 text-[14px] text-neutral-900 placeholder:text-neutral-400 outline-none focus:border-[#E6007E]`;

export function ResourceAccessForm({ slug, category, title, onSuccess }: { slug: string; category: string; title: string; onSuccess: () => void }) {
  const label = category.replace(/-/g, " ").toUpperCase();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setStatus("sending"); setError("");
    try {
      const response = await fetch("/api/resources-request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: form.get("name"), email, org: form.get("org"), orgType: form.get("orgType"), resource: `${label} — ${title}`, articleSlug: slug, category }) });
      const data = await response.json().catch(() => ({}));
      if (response.status !== 200) throw new Error(data.error || "Unable to send your request right now.");
      sessionStorage.setItem(`nazr-resource-access:${slug}`, "unlocked");
      setStatus("sent");
      onSuccess();
    } catch (err) { setError(err instanceof Error ? err.message : "Something went wrong. Please try again."); setStatus("error"); }
  }
  return <div className="w-full rounded-[16px] bg-white p-5 text-neutral-900 md:rounded-[24px] md:p-10">
    <h2 className={`${ANTON} mb-5 text-[28px] leading-none uppercase text-[#111111]`}>Get {label} Resources</h2>
    {status === "sent" ? <p role="status" className={`${INTER} text-[14px] text-neutral-700`}>Request received. Opening your article…</p> :
      <form onSubmit={submit} className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <label className={`${INTER} flex min-w-0 flex-col gap-2 text-[14px] text-neutral-700`}>Full name *<input required name="name" autoComplete="name" placeholder="Your full name" className={input} /></label>
        <label className={`${INTER} flex min-w-0 flex-col gap-2 text-[14px] text-neutral-700`}>Work email *<input required type="email" name="email" autoComplete="email" placeholder="name@organisation.com" value={email} onChange={(e) => setEmail(e.target.value)} className={input} /></label>
        <label className={`${INTER} flex min-w-0 flex-col gap-2 text-[14px] text-neutral-700`}>Organisation name *<input required name="org" autoComplete="organization" placeholder="Your organisation" className={input} /></label>
        <label className={`${INTER} flex min-w-0 flex-col gap-2 text-[14px] text-neutral-700`}>Organisation type *<span className="relative"><select required name="orgType" defaultValue="" className={`${input} appearance-none`}><option disabled value="">College, company, institution</option>{ORG_TYPES.map((type) => <option key={type}>{type}</option>)}</select><ChevronDown className="pointer-events-none absolute right-4 top-3 text-neutral-700" size={18} /></span></label>
        <label className={`${INTER} flex min-w-0 flex-col gap-2 text-[14px] text-neutral-700 md:col-span-2`}>Resource of interest<input readOnly value={`${label} — ${title}`} className={`${input} bg-[#F5F5F5]`} /></label>
        {status === "error" && <p role="alert" className="m-0 text-sm text-[#C4006B] md:col-span-2">{error}</p>}
        <button disabled={status === "sending"} className={`${INTER} h-12 rounded bg-[#E6007E] text-white disabled:opacity-60 md:col-span-2`}>{status === "sending" ? "Sending…" : "Request Access"}</button>
      </form>}
  </div>;
}
