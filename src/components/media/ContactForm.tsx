"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { submitLead } from "@/app/actions/leads";

const field =
  "min-h-12 w-full rounded-2xl border border-line bg-white/[0.04] px-4 text-paper placeholder:text-steel/70 transition-colors focus:border-signal/70 focus:bg-white/[0.07] focus:outline-none aria-[invalid=true]:border-signal";

/** Short contact form: name, a way to reply, a message. Saved as a "contact" lead. */
export default function ContactForm() {
  const [d, setD] = useState({ name: "", phone: "", email: "", message: "" });
  const [error, setError] = useState<{ text: string; field?: string } | null>(null);
  const [done, setDone] = useState(false);
  const [pending, start] = useTransition();
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  const honeypot = useRef<HTMLInputElement>(null);
  const set = (k: keyof typeof d) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setD((v) => ({ ...v, [k]: e.target.value }));

  if (done) {
    return (
      <p role="status" className="rounded-2xl border border-line bg-white/[0.04] p-6 text-lg">
        Your message is in. We reply on WhatsApp or email.
      </p>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setError(null);
        start(async () => {
          const res = await submitLead({
            site: "media",
            type: "contact",
            ...d,
            source_page: window.location.pathname,
            company_fax: honeypot.current?.value ?? "",
            started_at: startedAt.current,
          });
          if (res.ok) setDone(true);
          else setError({ text: res.error, field: res.field });
        });
      }}
      className="grid gap-5"
    >
      <label className="grid gap-2 text-sm text-steel">
        Your name
        <input value={d.name} onChange={set("name")} autoComplete="name" className={field} aria-invalid={error?.field === "name"} />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm text-steel">
          WhatsApp or phone
          <input value={d.phone} onChange={set("phone")} type="tel" autoComplete="tel" className={field} aria-invalid={error?.field === "phone"} />
        </label>
        <label className="grid gap-2 text-sm text-steel">
          Email
          <input value={d.email} onChange={set("email")} type="email" autoComplete="email" className={field} aria-invalid={error?.field === "email"} />
        </label>
      </div>
      <label className="grid gap-2 text-sm text-steel">
        Message
        <textarea value={d.message} onChange={set("message")} rows={5} className={`${field} py-3`} />
      </label>
      <input ref={honeypot} name="company_fax" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />
      {error && <p role="alert" className="rounded-2xl border border-signal/40 bg-signal/10 px-4 py-3 text-sm">{error.text}</p>}
      <button type="submit" disabled={pending} className="inline-flex min-h-14 items-center justify-center rounded-full bg-paper px-8 font-semibold text-void transition-colors hover:bg-white disabled:opacity-60">
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
