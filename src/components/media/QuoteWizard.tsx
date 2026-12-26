"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { Check } from "lucide-react";
import { submitLead } from "@/app/actions/leads";
import { mediaServices } from "@/content/sitemap";
import { waLink } from "@/lib/site";

const steps = ["Services", "Your business", "Timing", "Contact"] as const;
const timelines = ["As soon as possible", "Within a month", "In 1 to 3 months", "Just exploring"];
const budgets = ["Under ₹50,000", "₹50,000 to ₹2 lakh", "₹2 to 5 lakh", "Above ₹5 lakh", "Not sure yet"];

const field =
  "min-h-12 w-full rounded-2xl border border-line bg-white/[0.04] px-4 text-paper placeholder:text-steel/70 transition-colors focus:border-signal/70 focus:bg-white/[0.07] focus:outline-none aria-[invalid=true]:border-signal";

/**
 * Four-step quote request. Step 1 can be preselected with ?service=slug.
 * The lead is saved to Supabase; afterwards the visitor can also send it on WhatsApp.
 */
export default function QuoteWizard() {
  const params = useSearchParams();
  const pre = params.get("service");
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string[]>(pre && mediaServices.some((s) => s.slug === pre) ? [pre] : []);
  const [data, setData] = useState({ name: "", business: "", website: "", timeline: "", budget: "", message: "", phone: "", email: "" });
  const [error, setError] = useState<{ text: string; field?: string } | null>(null);
  const [done, setDone] = useState(false);
  const [pending, start] = useTransition();
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  const honeypot = useRef<HTMLInputElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  const set = (k: keyof typeof data) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setData((d) => ({ ...d, [k]: e.target.value }));
  const toggle = (slug: string) => setPicked((p) => (p.includes(slug) ? p.filter((x) => x !== slug) : [...p, slug]));
  const titles = picked.map((s) => mediaServices.find((m) => m.slug === s)?.title ?? s);

  const go = (n: number) => {
    setError(null);
    if (n > step) {
      if (step === 1 && !data.name.trim()) return setError({ text: "Write your name so we know who to reply to.", field: "name" });
      if (step === 1 && !data.business.trim()) return setError({ text: "Write your business name or a link to it.", field: "business" });
    }
    setStep(n);
    requestAnimationFrame(() => heading.current?.focus());
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) return go(step + 1);
    setError(null);
    start(async () => {
      const res = await submitLead({
        site: "media",
        type: "quote",
        services: titles,
        ...data,
        source_page: typeof window !== "undefined" ? window.location.pathname + window.location.search : undefined,
        company_fax: honeypot.current?.value ?? "",
        started_at: startedAt.current,
      });
      if (res.ok) {
        setDone(true);
        requestAnimationFrame(() => heading.current?.closest("form, div")?.scrollIntoView({ behavior: "smooth", block: "center" }));
      }
      else setError({ text: res.error, field: res.field });
    });
  };

  const waText = [
    "Hi Xane Media, I'd like a custom quote.",
    `Name: ${data.name}`,
    `Business: ${data.business}`,
    `Need: ${titles.join(", ") || "Not sure yet"}`,
    data.timeline && `Timeline: ${data.timeline}`,
    data.budget && `Budget: ${data.budget}`,
    data.message && `Details: ${data.message}`,
  ]
    .filter(Boolean)
    .join("\n");

  if (done) {
    return (
      <div role="status" className="text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-signal text-void">
          <Check className="size-8" aria-hidden="true" />
        </span>
        <h2 className="mt-6 font-display text-3xl font-semibold">Your quote request is in</h2>
        <p className="mx-auto mt-3 max-w-md text-steel">We reply on WhatsApp or email. You can also send the same answers on WhatsApp now.</p>
        <a href={waLink(waText)} target="_blank" rel="noopener" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[#25D366] px-7 font-semibold text-black">
          Send on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      {/* progress */}
      <ol className="mb-8 grid grid-cols-4 gap-2" aria-label="Progress">
        {steps.map((s, i) => (
          <li key={s}>
            <button
              type="button"
              onClick={() => i < step && go(i)}
              disabled={i > step}
              aria-current={i === step ? "step" : undefined}
              className="flex min-h-11 w-full flex-col justify-center text-left disabled:cursor-default"
            >
              <span className={`block h-1 w-full rounded-full transition-colors ${i <= step ? "bg-signal" : "bg-white/10"}`} />
              <span className={`mt-2 hidden text-xs sm:block ${i === step ? "text-paper" : "text-steel"}`}>{s}</span>
            </button>
          </li>
        ))}
      </ol>

      <h2 ref={heading} tabIndex={-1} className="font-display text-2xl font-semibold outline-none!">
        {["What do you need?", "Tell us about your business", "When and how much?", "Where do we reply?"][step]}
      </h2>
      <p className="mt-1 text-sm text-steel">Step {step + 1} of 4</p>

      <div className="mt-6 min-h-[17rem]">
        {step === 0 && (
          <fieldset>
            <legend className="sr-only">Services</legend>
            <div className="flex flex-wrap gap-2">
              {mediaServices.map((s) => {
                const on = picked.includes(s.slug);
                return (
                  <button
                    key={s.slug}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(s.slug)}
                    className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-sm transition-colors ${
                      on ? "border-signal bg-signal text-void" : "border-line bg-white/[0.04] text-paper/90 hover:border-paper/40"
                    }`}
                  >
                    {on && <Check className="size-3.5" aria-hidden="true" />}
                    {s.title}
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-sm text-steel">Pick one or more, or skip if you are not sure yet.</p>
          </fieldset>
        )}

        {step === 1 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm text-steel">
              Your name
              <input value={data.name} onChange={set("name")} autoComplete="name" className={field} aria-invalid={error?.field === "name"} aria-describedby={error?.field === "name" ? "quote-error" : undefined} />
            </label>
            <label className="grid gap-2 text-sm text-steel">
              Business name
              <input value={data.business} onChange={set("business")} autoComplete="organization" className={field} aria-invalid={error?.field === "business"} aria-describedby={error?.field === "business" ? "quote-error" : undefined} />
            </label>
            <label className="grid gap-2 text-sm text-steel sm:col-span-2">
              Website or Instagram (optional)
              <input value={data.website} onChange={set("website")} inputMode="url" className={field} />
            </label>
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm text-steel">
              When do you want to start?
              <select value={data.timeline} onChange={set("timeline")} className={field}>
                <option value="">Pick one</option>
                {timelines.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label className="grid gap-2 text-sm text-steel">
              Budget range (optional)
              <select value={data.budget} onChange={set("budget")} className={field}>
                <option value="">Pick one</option>
                {budgets.map((b) => <option key={b}>{b}</option>)}
              </select>
            </label>
            <label className="grid gap-2 text-sm text-steel sm:col-span-2">
              What should it do for you? (optional)
              <textarea value={data.message} onChange={set("message")} rows={4} className={`${field} py-3`} />
            </label>
          </div>
        )}

        {step === 3 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm text-steel">
              WhatsApp or phone
              <input value={data.phone} onChange={set("phone")} type="tel" autoComplete="tel" className={field} aria-invalid={error?.field === "phone"} aria-describedby={error?.field === "phone" ? "quote-error" : undefined} />
            </label>
            <label className="grid gap-2 text-sm text-steel">
              Email
              <input value={data.email} onChange={set("email")} type="email" autoComplete="email" className={field} aria-invalid={error?.field === "email"} aria-describedby={error?.field === "email" ? "quote-error" : undefined} />
            </label>
            <p className="text-sm text-steel sm:col-span-2">Add at least one. Your details are only used to reply to this request.</p>
          </div>
        )}
      </div>

      {/* honeypot: hidden from people and screen readers */}
      <input ref={honeypot} name="company_fax" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />

      {error && (
        <p id="quote-error" role="alert" className="mt-4 rounded-2xl border border-signal/40 bg-signal/10 px-4 py-3 text-sm text-paper">
          {error.text}
        </p>
      )}

      <div className="mt-8 flex items-center justify-between gap-4">
        {step > 0 ? (
          <button type="button" onClick={() => go(step - 1)} className="min-h-12 rounded-full px-5 text-steel hover:text-paper">
            Back
          </button>
        ) : (
          <span />
        )}
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-14 items-center gap-3 rounded-full bg-signal px-8 font-semibold text-void transition-colors hover:bg-[#ff4a4a] disabled:opacity-60"
        >
          {step < 3 ? "Next" : pending ? "Sending…" : "Send quote request"}
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
