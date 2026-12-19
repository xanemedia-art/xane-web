import Image from "next/image";
import type { MockKind } from "@/content/media-groups";

/**
 * Live HTML previews of the kind of system each service delivers. They show
 * the work's subject (a lead pipeline, a search listing, a site) as real UI,
 * not screenshots. Contents are generic examples, labelled as previews.
 */

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <figure role="img" aria-label={label} className="overflow-hidden rounded-2xl border border-line bg-[#101114] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)]">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
      </div>
      <div aria-hidden="true">{children}</div>
    </figure>
  );
}

export function BrowserMock() {
  return (
    <Frame label="Preview of a business website with an enquiry button">
      <div className="p-5">
        <div className="mb-5 flex items-center justify-between">
          <div className="h-3 w-24 rounded bg-white/25" />
          <div className="flex gap-3">
            <div className="h-2 w-10 rounded bg-white/10" />
            <div className="h-2 w-10 rounded bg-white/10" />
            <div className="h-2 w-10 rounded bg-white/10" />
          </div>
        </div>
        <div className="grid grid-cols-[1.2fr_1fr] gap-4">
          <div>
            <div className="h-5 w-11/12 rounded bg-white/70" />
            <div className="mt-2 h-5 w-8/12 rounded bg-white/70" />
            <div className="mt-4 h-2 w-full rounded bg-white/15" />
            <div className="mt-2 h-2 w-10/12 rounded bg-white/15" />
            <div className="mt-5 flex gap-2">
              <span className="whitespace-nowrap rounded-full bg-[#25D366] px-3 py-1.5 text-[0.65rem] font-semibold text-black">WhatsApp us</span>
              <span className="rounded-full border border-white/20 px-3 py-1.5 text-[0.65rem] text-white/80">Services</span>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image src="/images/clients/kriday-exterior.jpg" alt="" fill sizes="240px" className="object-cover" />
          </div>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {["Rooms", "Dining", "Visit"].map((t) => (
            <div key={t} className="rounded-lg border border-white/10 p-3">
              <div className="text-[0.65rem] text-white/70">{t}</div>
              <div className="mt-2 h-1.5 w-3/4 rounded bg-white/10" />
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

const pipeline = [
  { stage: "New", tone: "bg-white/10", leads: [["Hotel enquiry", "Website"], ["Bulk order", "WhatsApp"]] },
  { stage: "Contacted", tone: "bg-white/10", leads: [["Clinic site", "Referral"]] },
  { stage: "Quoted", tone: "bg-signal/20 text-signal", leads: [["Café menu app", "Meta ad"], ["Shop rebuild", "Google"]] },
  { stage: "Won", tone: "bg-[#25D366]/15 text-[#25D366]", leads: [["School CRM", "Walk-in"]] },
];

export function CrmMock() {
  return (
    <Frame label="Preview of a CRM lead pipeline with follow-up stages">
      <div className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm font-semibold text-white">Leads</span>
          <span className="rounded-full bg-signal px-2.5 py-1 text-[0.65rem] font-semibold text-white">3 follow-ups due today</span>
        </div>
        <div className="grid grid-cols-4 gap-2.5">
          {pipeline.map((col) => (
            <div key={col.stage} className="min-w-0">
              <div className={`mb-2 inline-block rounded-full px-2 py-0.5 text-[0.6rem] ${col.tone}`}>{col.stage}</div>
              <div className="grid gap-2">
                {col.leads.map(([name, source]) => (
                  <div key={name} className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
                    <div className="truncate text-[0.68rem] text-white/90">{name}</div>
                    <div className="mt-1 text-[0.58rem] text-white/50">{source}</div>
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

export function SearchMock() {
  return (
    <Frame label="Preview of a Google Maps style business listing">
      <div className="p-5">
        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-[0.75rem] text-white/80">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          web design near Kullu
        </div>
        <div className="mt-4 rounded-xl border border-white/10 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-white">Your business</div>
              <div className="mt-1 text-[0.7rem] text-white/60">Open 24 hours · Dhalpur, Kullu</div>
            </div>
            <span className="rounded-full bg-signal/20 px-2 py-0.5 text-[0.6rem] text-signal">Top result</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {["Call", "Directions", "Website"].map((a) => (
              <span key={a} className="rounded-full border border-white/15 py-1.5 text-center text-[0.65rem] text-white/80">{a}</span>
            ))}
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          {[["Searches", "+ this month"], ["Calls", "tracked"], ["Directions", "tracked"]].map(([k, v]) => (
            <div key={k} className="rounded-lg border border-white/10 p-2">
              <div className="text-[0.65rem] text-white/80">{k}</div>
              <div className="text-[0.58rem] text-white/45">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function PhotoMock({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)]">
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
