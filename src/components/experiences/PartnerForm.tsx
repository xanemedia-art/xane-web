"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { Check } from "lucide-react";
import { submitLead } from "@/app/actions/leads";
import { experiencesServices } from "@/content/sitemap";
import { waLink } from "@/lib/site";

const types = ["Boutique hotel", "Resort", "Homestay or villa", "Restaurant or café", "Other"];

const field =
  "min-h-12 w-full rounded-2xl border border-pine/15 bg-white px-4 text-pine placeholder:text-ink-soft/60 transition-colors focus:border-copper-deep focus:outline-none aria-[invalid=true]:border-[#b42318]";

/**
 * Owner enquiry for Xane Experiences. Accepts ?type= and ?service= from the
 * hero bar and service pages. Saved as a "partner" lead in Supabase.
 */
export default function PartnerForm() {
  const params = useSearchParams();
  const preType = params.get("type");
  const preService = params.get("service");
  const [d, setD] = useState({
    business: "",
    property_type: preType && types.includes(preType) ? preType : "",
    size: "",
    location: "",
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [picked, setPicked] = useState<string[]>(preService && experiencesServices.some((s) => s.slug === preService) ? [preService] : []);
  const [error, setError] = useState<{ text: string; field?: string } | null>(null);
  const [done, setDone] = useState(false);
  const [pending, start] = useTransition();
  const startedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const set = (k: keyof typeof d) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setD((v) => ({ ...v, [k]: e.target.value }));
  const titles = picked.map((s) => experiencesServices.find((x) => x.slug === s)?.title ?? s);

  if (done) {
    const text = [
      "Hi Xane Experiences, I'd like a free call about my property.",
      `Property: ${d.business} (${d.property_type || "type not given"})`,
      d.location && `Location: ${d.location}`,
      titles.length ? `Interested in: ${titles.join(", ")}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    return (
      <div role="status" className="text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-pine text-snow">
          <Check className="size-8" aria-hidden="true" />
        </span>
        <h2 className="mt-6 font-serif text-3xl font-light text-pine">Your request is in</h2>
        <p className="mx-auto mt-3 max-w-md font-light text-ink-soft">We reply on WhatsApp or email to set up the call. You can also send the same details on WhatsApp now.</p>
        <a href={waLink(text)} target="_blank" rel="noopener" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[#25D366] px-7 font-medium text-black">
          Send on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setError(null);
        if (!d.business.trim()) return setError({ text: "Write the name of your property.", field: "business" });
        start(async () => {
          const res = await submitLead({
            site: "experiences",
            type: "partner",
            name: d.name,
            phone: d.phone,
            email: d.email,
            business: d.business,
            property_type: d.property_type,
            size: d.size,
            services: titles,
            message: [d.location && `Location: ${d.location}`, d.message].filter(Boolean).join("\n\n"),
            source_page: window.location.pathname + window.location.search,
            company_fax: honeypot.current?.value ?? "",
            started_at: startedAt.current,
          });
          if (res.ok) setDone(true);
          else setError({ text: res.error, field: res.field });
        });
      }}
      className="grid gap-6"
    >
      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 font-serif text-2xl font-light text-pine">Your property</legend>
        <label className="grid gap-2 text-sm text-ink-soft sm:col-span-2">
          Property name
          <input value={d.business} onChange={set("business")} autoComplete="organization" className={field} aria-invalid={error?.field === "business"} />
        </label>
        <label className="grid gap-2 text-sm text-ink-soft">
          Type
          <select value={d.property_type} onChange={set("property_type")} className={field}>
            <option value="">Pick one</option>
            {types.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-sm text-ink-soft">
          Rooms or covers
          <input value={d.size} onChange={set("size")} inputMode="numeric" className={field} />
        </label>
        <label className="grid gap-2 text-sm text-ink-soft sm:col-span-2">
          Location
          <input value={d.location} onChange={set("location")} className={field} />
        </label>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm text-ink-soft">What would you like help with? (optional)</legend>
        <div className="flex flex-wrap gap-2">
          {experiencesServices.map((s) => {
            const on = picked.includes(s.slug);
            return (
              <button
                key={s.slug}
                type="button"
                aria-pressed={on}
                onClick={() => setPicked((p) => (on ? p.filter((x) => x !== s.slug) : [...p, s.slug]))}
                className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-sm transition-colors ${
                  on ? "border-pine bg-pine text-snow" : "border-pine/15 bg-white text-pine hover:border-pine/40"
                }`}
              >
                {on && <Check className="size-3.5" aria-hidden="true" />}
                {s.title}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 font-serif text-2xl font-light text-pine">You</legend>
        <label className="grid gap-2 text-sm text-ink-soft sm:col-span-2">
          Your name
          <input value={d.name} onChange={set("name")} autoComplete="name" className={field} aria-invalid={error?.field === "name"} />
        </label>
        <label className="grid gap-2 text-sm text-ink-soft">
          WhatsApp or phone
          <input value={d.phone} onChange={set("phone")} type="tel" autoComplete="tel" className={field} aria-invalid={error?.field === "phone"} />
        </label>
        <label className="grid gap-2 text-sm text-ink-soft">
          Email
          <input value={d.email} onChange={set("email")} type="email" autoComplete="email" className={field} aria-invalid={error?.field === "email"} />
        </label>
        <label className="grid gap-2 text-sm text-ink-soft sm:col-span-2">
          Anything else? (optional)
          <textarea value={d.message} onChange={set("message")} rows={4} className={`${field} py-3`} />
        </label>
      </fieldset>

      <input ref={honeypot} name="company_fax" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />
      {error && <p role="alert" className="rounded-2xl border border-[#b42318]/30 bg-[#b42318]/5 px-4 py-3 text-sm text-pine">{error.text}</p>}
      <button type="submit" disabled={pending} className="inline-flex min-h-14 items-center justify-center rounded-full bg-pine px-8 text-[0.78rem] uppercase tracking-[0.2em] text-snow transition-colors hover:bg-[#2a4d3d] disabled:opacity-60">
        {pending ? "Sending…" : "Request a free call"}
      </button>
      <p className="text-center text-xs font-light text-ink-soft">Add a phone number or an email. Your details are only used to reply to this request.</p>
    </form>
  );
}
