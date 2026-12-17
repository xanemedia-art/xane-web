"use client";

import { useState } from "react";
import { waLink } from "@/lib/site";

const needs = ["Website", "CRM or database", "Automation", "Consulting", "Brand shoot / production", "Not sure yet"];

/**
 * Collects a short brief and opens WhatsApp with it written out.
 * No data is stored on this site; it goes straight to the Xane Media WhatsApp.
 */
export default function QuoteForm() {
  const [picked, setPicked] = useState<string[]>([]);

  const toggle = (n: string) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = [
      "Hi Xane Media, I'd like a custom quote.",
      `Name: ${f.get("name")}`,
      `Business: ${f.get("business")}`,
      `Need: ${picked.join(", ") || "Not sure yet"}`,
      f.get("timeline") ? `Timeline: ${f.get("timeline")}` : "",
      f.get("details") ? `Details: ${f.get("details")}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waLink(text), "_blank", "noopener");
  };

  const field =
    "min-h-12 w-full rounded-2xl border border-line bg-white/[0.04] px-4 text-paper placeholder:text-steel/70 transition-colors focus:border-signal/70 focus:bg-white/[0.07] focus:outline-none";

  return (
    <form onSubmit={submit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm text-steel">
          Your name
          <input name="name" required autoComplete="name" className={field} placeholder="Full name" />
        </label>
        <label className="grid gap-2 text-sm text-steel">
          Business
          <input name="business" required autoComplete="organization" className={field} placeholder="Business name or link" />
        </label>
      </div>

      <fieldset className="grid gap-3">
        <legend className="mb-1 text-sm text-steel">What do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {needs.map((n) => {
            const on = picked.includes(n);
            return (
              <button
                key={n}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(n)}
                className={`min-h-11 rounded-full border px-4 text-sm transition-colors ${
                  on ? "border-signal bg-signal text-white" : "border-line bg-white/[0.04] text-paper/90 hover:border-paper/40"
                }`}
              >
                {n}
              </button>
            );
          })}
        </div>
      </fieldset>

      <label className="grid gap-2 text-sm text-steel">
        When do you want to start?
        <select name="timeline" className={field} defaultValue="">
          <option value="" disabled>
            Pick one
          </option>
          <option>As soon as possible</option>
          <option>Within a month</option>
          <option>In 1 to 3 months</option>
          <option>Just exploring</option>
        </select>
      </label>

      <label className="grid gap-2 text-sm text-steel">
        Anything else? (optional)
        <textarea name="details" rows={4} className={`${field} py-3`} placeholder="What should the system do for you?" />
      </label>

      <button
        type="submit"
        className="mt-2 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-signal px-8 font-semibold text-white transition-colors hover:bg-[#ff4a4a]"
      >
        Send on WhatsApp
        <span aria-hidden="true">→</span>
      </button>
      <p className="text-xs text-steel">Opens WhatsApp with your answers filled in. Nothing is stored on this website.</p>
    </form>
  );
}
