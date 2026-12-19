"use server";

import { z } from "zod";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";

/**
 * Saves a lead from any form on either site. Public visitors can only insert
 * (row-level security); nothing is read back. Spam guards: a hidden honeypot
 * field and a minimum fill time.
 */

const text = (max: number) => z.string().trim().max(max).optional().transform((v) => (v ? v : undefined));

const schema = z
  .object({
    site: z.enum(["media", "experiences"]),
    type: z.enum(["quote", "partner", "contact"]),
    name: z.string().trim().min(1, "Write your name so we know who to reply to.").max(120),
    phone: text(40),
    email: z.union([z.literal(""), z.string().trim().email("Check the email address."), z.undefined()]).transform((v) => (v ? v : undefined)),
    business: text(200),
    website: text(300),
    property_type: text(80),
    size: text(80),
    services: z.array(z.string().max(80)).max(20).default([]),
    timeline: text(80),
    budget: text(80),
    message: text(4000),
    source_page: text(300),
    // spam guards
    company_fax: z.string().max(0, "spam").optional(),
    started_at: z.coerce.number(),
  })
  .refine((d) => d.phone || d.email, { message: "Add a phone number or an email so we can reply.", path: ["phone"] });

export type LeadInput = z.input<typeof schema>;
export type LeadResult = { ok: true } | { ok: false; error: string; field?: string };

export async function submitLead(input: LeadInput): Promise<LeadResult> {
  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    if (issue.message === "spam") return { ok: true }; // quietly drop bots
    return { ok: false, error: issue.message, field: String(issue.path[0] ?? "") };
  }
  const d = parsed.data;
  if (Date.now() - d.started_at < 2500) return { ok: true }; // filled faster than a person can

  const h = await headers();
  const referer = h.get("referer") ?? undefined;

  const supabase = await createClient();
  const { error } = await supabase.from("leads").insert({
    site: d.site,
    type: d.type,
    name: d.name,
    phone: d.phone,
    email: d.email,
    business: d.business,
    website: d.website,
    property_type: d.property_type,
    size: d.size,
    services: d.services,
    timeline: d.timeline,
    budget: d.budget,
    message: d.message,
    source_page: d.source_page ?? referer?.slice(0, 300),
  });

  if (error) {
    console.error("lead insert failed", error.message);
    return { ok: false, error: "We could not save your request. Please WhatsApp us on +91 76500 07000." };
  }
  return { ok: true };
}
