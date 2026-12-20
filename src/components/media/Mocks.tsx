import Image from "next/image";
import { BrandIcon } from "@/components/BrandLogo";
import type { MockKind } from "@/content/media-groups";

/**
 * Refined live HTML previews of the systems each service delivers.
 * Uses real official platform logos (WhatsApp, Meta, Google Maps, Razorpay)
 * and never leaks a hospitality villa photo onto Retail, Real Estate or Utah pages.
 */

function Frame({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <figure
      role="img"
      aria-label={label}
      className="overflow-hidden rounded-2xl border border-line-strong bg-[#0a0b0e] shadow-[0_40px_90px_-36px_rgb(0_0_0/0.95)]"
    >
      <div className="flex items-center justify-between border-b border-line bg-white/[0.02] px-4 py-2.5" aria-hidden="true">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
        </div>
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-steel/70">{title}</span>
        <span className="size-2 rounded-full bg-signal/70" />
      </div>
      <div aria-hidden="true">{children}</div>
    </figure>
  );
}

export function BrowserMock({
  domain = "yourbusiness.in",
  brand = "YOUR BRAND",
  kicker = "Built for speed",
  headline = "Fast mobile website that brings enquiries",
  image = "/images/services/web-development-hero.jpg",
  metrics = [
    ["Load", "0.8s"],
    ["Mobile", "Ready"],
    ["Leads", "Direct"],
  ],
}: {
  domain?: string;
  brand?: string;
  kicker?: string;
  headline?: string;
  image?: string;
  metrics?: [string, string][];
}) {
  return (
    <Frame label={`Preview of ${brand} website with WhatsApp enquiry button`} title={domain}>
      <div className="p-5 sm:p-6">
        <div className="mb-5 flex items-center justify-between border-b border-line pb-3">
          <span className="font-display text-xs font-semibold tracking-wide text-paper">{brand}</span>
          <div className="flex gap-3 text-[0.62rem] text-steel">
            <span>Services</span>
            <span>Work</span>
            <span className="text-paper">Enquire</span>
          </div>
        </div>
        <div className="grid grid-cols-[1.15fr_1fr] items-center gap-4">
          <div>
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-signal">{kicker}</p>
            <div className="mt-2 font-display text-base font-semibold leading-tight text-paper">
              {headline}
            </div>
            <p className="mt-2 text-[0.64rem] leading-relaxed text-steel">
              Direct enquiry flow routed cleanly to your WhatsApp and CRM.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#25D366] px-3 py-1 text-[0.6rem] font-semibold text-black">
                <BrandIcon brand="whatsapp" size={11} monochrome />
                WhatsApp
              </span>
              <span className="rounded-full border border-line px-3 py-1 text-[0.6rem] text-paper/80">
                Explore
              </span>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
            <Image src={image} alt="" fill sizes="240px" className="object-cover" />
          </div>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {metrics.map(([k, v]) => (
            <div key={k} className="rounded-lg border border-line bg-white/[0.02] p-2.5">
              <div className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-steel">{k}</div>
              <div className="mt-1 text-xs font-semibold text-paper">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

const pipeline = [
  { stage: "New", tone: "bg-white/10 text-paper/80", leads: [["Hotel enquiry", "website"], ["Bulk order", "whatsapp"]] as const },
  { stage: "Active", tone: "bg-white/10 text-paper/80", leads: [["Clinic site", "google"]] as const },
  { stage: "Quoted", tone: "bg-signal/15 text-signal", leads: [["Café menu", "meta"], ["Shop build", "google"]] as const },
  { stage: "Won", tone: "bg-[#25D366]/15 text-[#25D366]", leads: [["School CRM", "whatsapp"]] as const },
];

export function CrmMock() {
  return (
    <Frame label="Preview of a CRM lead pipeline with follow-up stages" title="leads.crm">
      <div className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <span className="text-sm font-semibold text-paper">Lead Pipeline</span>
            <p className="font-mono text-[0.58rem] text-steel">Synced with WhatsApp & Meta</p>
          </div>
          <span className="rounded-full border border-signal/30 bg-signal/10 px-2.5 py-1 font-mono text-[0.58rem] text-signal">
            3 due today
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {pipeline.map((col) => (
            <div key={col.stage} className="min-w-0 rounded-xl border border-line bg-white/[0.015] p-2">
              <div className={`mb-2 inline-block rounded-md px-2 py-0.5 font-mono text-[0.56rem] ${col.tone}`}>
                {col.stage}
              </div>
              <div className="grid gap-1.5">
                {col.leads.map(([name, src]) => (
                  <div key={name} className="rounded-lg border border-line bg-graphite p-2">
                    <div className="truncate text-[0.65rem] font-medium text-paper/90">{name}</div>
                    <div className="mt-1 flex items-center gap-1 font-mono text-[0.54rem] capitalize text-steel">
                      {src !== "website" && <BrandIcon brand={src === "google" ? "google" : src} size={9} />}
                      {src}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function SearchMock({ query = "web design near Kullu", location = "Dhalpur, Kullu" }: { query?: string; location?: string }) {
  return (
    <Frame label="Preview of a Google Maps style business listing" title="google.maps">
      <div className="p-5">
        <div className="flex items-center gap-2.5 rounded-full border border-line-strong bg-white/[0.03] px-4 py-2.5 text-[0.72rem] text-paper/85">
          <BrandIcon brand="google" size={14} />
          <span className="truncate">{query}</span>
        </div>
        <div className="mt-4 rounded-xl border border-line bg-white/[0.02] p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-paper">
                <BrandIcon brand="google-maps" size={14} />
                Your Business
              </div>
              <div className="mt-1 font-mono text-[0.62rem] text-steel">Open 24 hours · {location}</div>
            </div>
            <span className="rounded-full border border-signal/30 bg-signal/10 px-2.5 py-0.5 font-mono text-[0.56rem] text-signal">
              Map Pack
            </span>
          </div>
          <div className="mt-3.5 grid grid-cols-3 gap-2">
            {["Call", "Directions", "Website"].map((a) => (
              <span key={a} className="rounded-lg border border-line bg-graphite py-1.5 text-center text-[0.64rem] font-medium text-paper/85">
                {a}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          {[
            ["Searches", "Tracked"],
            ["Calls", "Logged"],
            ["Reviews", "Synced"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg border border-line bg-white/[0.015] p-2.5">
              <div className="text-[0.65rem] font-medium text-paper/90">{k}</div>
              <div className="mt-0.5 font-mono text-[0.55rem] text-steel">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/** Dedicated WhatsApp automation thread preview for automation service hero. */
export function AutomationMock() {
  return (
    <Frame label="Preview of an automated WhatsApp Business follow-up workflow" title="whatsapp.automation">
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between border-b border-line pb-3">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-paper">
            <BrandIcon brand="whatsapp" size={15} />
            WhatsApp Business API
          </span>
          <span className="rounded-full bg-[#25D366]/15 px-2.5 py-0.5 font-mono text-[0.56rem] text-[#25D366]">
            Auto-reply active
          </span>
        </div>
        <div className="max-w-[82%] rounded-xl rounded-tl-sm border border-line bg-graphite px-3.5 py-2.5 text-[0.68rem] text-paper/90">
          Hi, are rooms or custom quotes available for next week?
        </div>
        <div className="ml-auto max-w-[86%] rounded-xl rounded-tr-sm border border-[#25D366]/25 bg-[#25D366]/10 px-3.5 py-2.5 text-[0.68rem] text-paper">
          Thanks for messaging! Sent your details to our team and logged your lead automatically.
        </div>
        <div className="grid grid-cols-3 gap-2 pt-1">
          {[
            { label: "CRM Logged", brand: "supabase" as const },
            { label: "Payment Link", brand: "razorpay" as const },
            { label: "Sheet Synced", brand: "google-sheets" as const },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-center gap-1.5 rounded-lg border border-line bg-white/[0.02] px-2 py-2 text-[0.58rem] text-steel">
              <BrandIcon brand={item.brand} size={11} />
              <span className="truncate">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/** Dedicated E-commerce storefront & checkout preview. */
export function EcommerceMock() {
  return (
    <Frame label="Preview of an online storefront with Razorpay checkout" title="store.yourbrand.in">
      <div className="p-5">
        <div className="grid grid-cols-[1fr_1.1fr] items-center gap-4">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
            <Image src="/images/services/ecommerce-detail.jpg" alt="" fill sizes="240px" className="object-cover" />
          </div>
          <div>
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.15em] text-signal">Handloom Store</p>
            <p className="mt-1 font-display text-sm font-semibold text-paper">Kullu Woollen Shawl</p>
            <p className="mt-1 text-[0.62rem] text-steel">Order confirmed · tracking sent automatically.</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-md border border-line bg-graphite px-2 py-1 text-[0.56rem] text-paper/90">
                <BrandIcon brand="razorpay" size={11} /> Razorpay
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-line bg-graphite px-2 py-1 text-[0.56rem] text-paper/90">
                <BrandIcon brand="whatsapp" size={11} /> Order update
              </span>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function PhotoMock({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line-strong shadow-[0_40px_90px_-36px_rgb(0_0_0/0.95)]">
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" priority />
    </div>
  );
}

export function Mock({ kind, image, alt }: { kind: MockKind; image: string; alt: string }) {
  if (kind === "browser") return <BrowserMock />;
  if (kind === "crm") return <CrmMock />;
  if (kind === "search") return <SearchMock />;
  return <PhotoMock src={image} alt={alt} />;
}
