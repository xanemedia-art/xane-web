import Image from "next/image";
import { BrandIcon } from "@/components/BrandLogo";
import type { MockKind } from "@/content/media-groups";

/**
 * Taste `cards.md`-compliant live HTML UI fragments:
 * Dark UI sits cleanly on a calm, lit backdrop panel (`lit-panel-sand|sky|sage|stone`)
 * for unmistakable 3:1 separation (never dark-on-dark-on-dark!).
 * Official full-color brand logos sit on uniform light tiles.
 */

type PanelTone = "sand" | "sky" | "sage" | "stone";

function Frame({
  label,
  title,
  tone = "stone",
  children,
}: {
  label: string;
  title: string;
  tone?: PanelTone;
  children: React.ReactNode;
}) {
  return (
    <figure
      role="img"
      aria-label={label}
      className={`lit-panel-${tone} overflow-hidden rounded-2xl p-5 sm:p-7`}
    >
      <div
        aria-hidden="true"
        className="overflow-hidden rounded-xl border border-black/10 bg-[#141517] shadow-[0_24px_48px_-20px_rgb(0_0_0/0.45)]"
      >
        <div className="flex items-center justify-between border-b border-line bg-white/[0.02] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-white/18" />
            <span className="size-2 rounded-full bg-white/18" />
            <span className="size-2 rounded-full bg-white/18" />
          </div>
          <span className="font-mono text-[0.62rem] tracking-[0.06em] text-steel">{title}</span>
          <span className="size-2 rounded-full bg-signal" />
        </div>
        <div>{children}</div>
      </div>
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
    <Frame label={`Preview of ${brand} website with WhatsApp enquiry button`} title={domain} tone="stone">
      <div className="p-5">
        <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
          <span className="font-display text-xs font-semibold tracking-wide text-paper">{brand}</span>
          <div className="flex gap-3 text-[0.65rem] text-steel">
            <span>Services</span>
            <span>Work</span>
            <span className="text-paper">Enquire</span>
          </div>
        </div>
        <div className="grid grid-cols-[1.15fr_1fr] items-center gap-4">
          <div>
            <p className="text-[0.62rem] font-medium text-signal-soft">{kicker}</p>
            <div className="mt-1.5 font-display text-[0.98rem] font-semibold leading-snug text-paper">
              {headline}
            </div>
            <p className="mt-2 text-[0.68rem] leading-relaxed text-steel">
              Direct enquiry flow routed cleanly to your WhatsApp and CRM.
            </p>
            <div className="mt-3.5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-wa px-3 py-1 text-[0.62rem] font-semibold text-void">
                <BrandIcon brand="whatsapp" size={11} monochrome />
                WhatsApp
              </span>
              <span className="rounded-full border border-line-strong px-3 py-1 text-[0.62rem] text-paper/90">
                Explore
              </span>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
            <Image src={image} alt="" fill sizes="240px" className="object-cover" />
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {metrics.map(([k, v]) => (
            <div key={k} className="rounded-lg border border-line bg-graphite px-2.5 py-2">
              <div className="text-[0.58rem] text-steel">{k}</div>
              <div className="mt-0.5 text-xs font-semibold tabular-nums text-paper">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

const pipeline = [
  { stage: "New", tone: "bg-white/10 text-paper", leads: [["Hotel enquiry", "website"], ["Bulk order", "whatsapp"]] as const },
  { stage: "Active", tone: "bg-white/10 text-paper", leads: [["Clinic site", "google"]] as const },
  { stage: "Quoted", tone: "bg-signal/18 text-signal-soft", leads: [["Café menu", "meta"], ["Shop build", "google"]] as const },
  { stage: "Won", tone: "bg-wa/15 text-wa", leads: [["School CRM", "whatsapp"]] as const },
];

export function CrmMock() {
  return (
    <Frame label="Preview of a CRM lead pipeline with follow-up stages" title="leads.crm" tone="sky">
      <div className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <span className="text-sm font-semibold text-paper">Lead Pipeline</span>
            <p className="text-[0.64rem] text-steel">Synced with WhatsApp & Meta</p>
          </div>
          <span className="rounded-full bg-signal px-2.5 py-1 text-[0.6rem] font-medium text-white">
            3 due today
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {pipeline.map((col) => (
            <div key={col.stage} className="min-w-0 rounded-lg border border-line bg-graphite p-2">
              <div className={`mb-2 inline-block rounded px-1.5 py-0.5 text-[0.58rem] font-medium ${col.tone}`}>
                {col.stage}
              </div>
              <div className="grid gap-1.5">
                {col.leads.map(([name, src]) => (
                  <div key={name} className="rounded border border-line bg-panel p-1.5">
                    <div className="truncate text-[0.66rem] font-medium text-paper">{name}</div>
                    <div className="mt-1 flex items-center gap-1 text-[0.56rem] capitalize text-steel">
                      {src !== "website" && (
                        <span className="inline-flex size-3.5 items-center justify-center rounded-[3px] bg-white">
                          <BrandIcon brand={src === "google" ? "google" : src} size={9} />
                        </span>
                      )}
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
    <Frame label="Preview of a Google Maps style business listing" title="google.maps" tone="sage">
      <div className="p-5">
        <div className="flex items-center gap-2.5 rounded-full border border-line-strong bg-graphite px-4 py-2 text-[0.74rem] text-paper">
          <span className="inline-flex size-5 items-center justify-center rounded-full bg-white">
            <BrandIcon brand="google" size={12} />
          </span>
          <span className="truncate">{query}</span>
        </div>
        <div className="mt-3.5 rounded-xl border border-line bg-graphite p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-paper">
                <span className="inline-flex size-5 items-center justify-center rounded bg-white">
                  <BrandIcon brand="google-maps" size={13} />
                </span>
                Your Business
              </div>
              <div className="mt-1 text-[0.68rem] text-steel">Open 24 hours · {location}</div>
            </div>
            <span className="rounded-full bg-signal px-2.5 py-0.5 text-[0.58rem] font-medium text-white">
              Map Pack
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {["Call", "Directions", "Website"].map((a) => (
              <span key={a} className="rounded-lg border border-line bg-panel py-1.5 text-center text-[0.66rem] font-medium text-paper">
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
            <div key={k} className="rounded-lg border border-line bg-graphite p-2">
              <div className="text-[0.66rem] font-medium text-paper">{k}</div>
              <div className="mt-0.5 text-[0.58rem] text-steel">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/** Dedicated WhatsApp automation workflow preview. */
export function AutomationMock() {
  return (
    <Frame label="Preview of an automated WhatsApp Business follow-up workflow" title="whatsapp.api" tone="sage">
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between border-b border-line pb-3">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-paper">
            <span className="inline-flex size-6 items-center justify-center rounded-md bg-white">
              <BrandIcon brand="whatsapp" size={14} />
            </span>
            WhatsApp Business API
          </span>
          <span className="rounded-full bg-wa/15 px-2.5 py-0.5 text-[0.6rem] font-medium text-wa">
            Auto-reply active
          </span>
        </div>
        <div className="max-w-[82%] rounded-xl rounded-tl-sm border border-line bg-graphite px-3.5 py-2.5 text-[0.72rem] text-paper">
          Hi, are rooms or custom quotes available for next week?
        </div>
        <div className="ml-auto max-w-[86%] rounded-xl rounded-tr-sm border border-wa/30 bg-wa/12 px-3.5 py-2.5 text-[0.72rem] text-paper">
          Thanks for messaging! Your enquiry is logged and our team will reply in minutes.
        </div>
        <div className="grid grid-cols-3 gap-2 pt-1">
          {[
            { label: "CRM Logged", brand: "supabase" as const },
            { label: "Payment Link", brand: "razorpay" as const },
            { label: "Sheet Sync", brand: "google-sheets" as const },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-center gap-1.5 rounded-lg border border-line bg-graphite px-2 py-2 text-[0.6rem] text-paper/90">
              <span className="inline-flex size-4 shrink-0 items-center justify-center rounded bg-white">
                <BrandIcon brand={item.brand} size={10} />
              </span>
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
    <Frame label="Preview of an online storefront with Razorpay checkout" title="store.yourbrand.in" tone="sand">
      <div className="p-5">
        <div className="grid grid-cols-[1fr_1.1fr] items-center gap-4">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
            <Image src="/images/services/ecommerce-detail.jpg" alt="" fill sizes="240px" className="object-cover" />
          </div>
          <div>
            <p className="text-[0.6rem] font-medium text-signal-soft">Handloom Store</p>
            <p className="mt-1 font-display text-sm font-semibold text-paper">Kullu Woollen Shawl</p>
            <p className="mt-1 text-[0.66rem] text-steel">Order confirmed and tracking sent automatically.</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-line bg-graphite px-2 py-1 text-[0.58rem] text-paper">
                <span className="inline-flex size-4 items-center justify-center rounded bg-white">
                  <BrandIcon brand="razorpay" size={10} />
                </span>
                Razorpay
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-line bg-graphite px-2 py-1 text-[0.58rem] text-paper">
                <span className="inline-flex size-4 items-center justify-center rounded bg-white">
                  <BrandIcon brand="whatsapp" size={10} />
                </span>
                Order update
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
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line-strong shadow-[0_28px_60px_-30px_rgb(0_0_0/0.85)]">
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
