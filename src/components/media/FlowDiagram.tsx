"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  BarChart3,
  BellRing,
  Check,
  FileText,
  Globe,
  Pause,
  Play,
  Workflow,
} from "lucide-react";
import { BrandIcon, type BrandKey } from "@/components/BrandLogo";

/**
 * Regenerated CRM architecture diagram following Taste `bowtie-events` + `lanes-agent` specs:
 * - Crisp HTML/CSS node cards layered over a pure SVG hairline + gradient-comet rail layer
 *   (zero <foreignObject> blur, zero dot-grid wallpaper, zero 3-box nesting, zero (0,0) start flash).
 * - Official full-color brand icons on uniform crisp light tiles.
 * - Hovering or focusing any inbound source highlights its exact route through the CRM
 *   to all 3 automated lanes and restarts the 3.2s comet cycle.
 * - Includes a solid 32px Pause/Play disc for accessibility (Taste motion.md).
 */

gsap.registerPlugin(useGSAP, ScrollTrigger);

type SourceNode = {
  id: string;
  label: string;
  sub: string;
  brand?: BrandKey;
};

type OutputNode = {
  id: string;
  label: string;
  sub: string;
  brand?: BrandKey;
  Icon: typeof BellRing;
};

const sources: SourceNode[] = [
  { id: "web", label: "Website", sub: "Enquiry forms" },
  { id: "wa", label: "WhatsApp", sub: "Direct chats", brand: "whatsapp" },
  { id: "meta", label: "Meta ads", sub: "Lead forms", brand: "meta" },
  { id: "maps", label: "Google Maps", sub: "Calls & profile", brand: "google-maps" },
];

const outputs: OutputNode[] = [
  { id: "remind", label: "Follow-up alert", sub: "Owner WhatsApp", brand: "whatsapp", Icon: BellRing },
  { id: "quote", label: "Quote & invoice", sub: "Payment link", brand: "razorpay", Icon: FileText },
  { id: "report", label: "Daily summary", sub: "Sheet sync", brand: "google-sheets", Icon: BarChart3 },
];

// Normalized SVG coordinate space (0..100 x 0..100) aligned to equal-height grid rows.
const IN_Y = [10.5, 36.8, 63.2, 89.5];
const OUT_Y = [11.5, 50, 88.5];

// Normalized rounded cubic lanes from column 1 edge (x=28) -> core left (x=42),
// and core right (x=58) -> column 3 edge (x=72).
const inPath = (y: number) => `M 0 ${y} C 48 ${y}, 52 50, 100 50`;
const outPath = (y: number) => `M 0 50 C 48 50, 52 ${y}, 100 ${y}`;

export default function FlowDiagram() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);
  const root = useRef<HTMLElement>(null);

  // Lights the route once, in the order an enquiry travels it. Resting state is fully visible.
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const line = { strokeDasharray: "100 0", stroke: "var(--p-crimson-400)", duration: 0.55, stagger: 0.08, ease: "power2.inOut" };
        const node = { opacity: 1, duration: 0.4, stagger: 0.08, ease: "power2.out" };
        const all = ".dg-in, .dg-in-line, .dg-core, .dg-out-line, .dg-out";
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: "top 72%", once: true } })
          .fromTo(".dg-in", { opacity: 0.3 }, node)
          .fromTo(".dg-in-line", { strokeDasharray: "0 100" }, line, "-=0.35")
          .fromTo(".dg-core", { opacity: 0.3 }, { opacity: 1, duration: 0.35 }, "-=0.2")
          .fromTo(".dg-out-line", { strokeDasharray: "0 100" }, line, "-=0.1")
          .fromTo(".dg-out", { opacity: 0.3 }, node, "-=0.4")
          .set(all, { clearProps: "all" }, "+=0.35");
      });
    },
    { scope: root },
  );

  const handleEnter = (id: string) => {
    setActiveId(id);
    if (!paused) setCycleKey((k) => k + 1);
  };

  const handleLeave = () => {
    setActiveId(null);
  };

  return (
    <figure
      ref={root}
      role="img"
      aria-label="Leads from your website, WhatsApp, Meta ads and Google Maps flow into one Xane CRM core, which sends follow-up reminders, quotes and payment links, and a daily summary sheet."
      className={`relative w-full rounded-2xl border border-line bg-graphite p-5 sm:p-7 ${
        paused ? "dg-paused" : ""
      }`}
    >
      {/* Mobile (< md): razor-sharp static vertical flow */}
      <div className="grid gap-5 md:hidden" aria-hidden="true">
        <div>
          <p className="mb-2.5 text-sm font-medium text-steel">
            Inbound sources
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {sources.map((s) => (
              <div
                key={s.id}
                className="dg-in flex items-center gap-2.5 rounded-xl border border-line bg-panel-hi px-3 py-2.5"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white">
                  {s.brand ? (
                    <BrandIcon brand={s.brand} size={16} />
                  ) : (
                    <Globe className="size-4 text-void" strokeWidth={1.75} />
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[0.82rem] font-medium text-paper">{s.label}</span>
                  <span className="block truncate text-[0.7rem] text-steel">{s.sub}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="h-px flex-1 bg-line-strong" />
          <div className="dg-core inline-flex items-center gap-2.5 rounded-xl border border-signal/70 bg-void px-4 py-2.5 shadow-[0_8px_24px_-10px_rgb(0_0_0/0.8)]">
            <span className="flex size-7 items-center justify-center rounded-lg bg-signal text-white">
              <Workflow className="size-3.5" strokeWidth={2} />
            </span>
            <span className="text-left">
              <span className="block text-[0.82rem] font-semibold leading-none text-paper">Xane CRM</span>
              <span className="mt-1 block text-[0.68rem] leading-none text-steel">Auto-routed</span>
            </span>
          </div>
          <span className="h-px flex-1 bg-line-strong" />
        </div>

        <div>
          <p className="mb-2.5 text-sm font-medium text-steel">
            Automated outcomes
          </p>
          <div className="grid gap-2.5">
            {outputs.map((o) => (
              <div
                key={o.id}
                className="dg-out flex items-center justify-between gap-3 rounded-xl border border-line bg-panel-hi px-3.5 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white">
                    {o.brand ? (
                      <BrandIcon brand={o.brand} size={16} />
                    ) : (
                      <o.Icon className="size-4 text-void" strokeWidth={1.75} />
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[0.82rem] font-medium text-paper">{o.label}</span>
                    <span className="block truncate text-[0.7rem] text-steel">{o.sub}</span>
                  </span>
                </div>
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-wa/15 text-wa">
                  <Check className="size-3" strokeWidth={2.5} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop (md+): Taste bowtie HTML-over-SVG hairline + gradient comets */}
      <div className="hidden md:block">
        <div className="mb-4 flex items-center justify-between px-1">
          <span className="text-sm font-medium text-steel">
            Inbound sources
          </span>
          <span className="text-sm font-medium text-steel">
            Automated outcomes
          </span>
        </div>

        <div
          key={cycleKey}
          className="relative grid grid-cols-[minmax(0,1fr)_36px_112px_36px_minmax(0,1fr)] items-stretch lg:grid-cols-[minmax(0,1fr)_48px_124px_48px_minmax(0,1fr)]"
          style={{ minHeight: "304px" }}
        >
          {/* Column 1: Inbound source nodes */}
          <div className="grid min-w-0 content-between gap-3">
            {sources.map((s) => {
              const selected = activeId === s.id;
              const dimmed = activeId !== null && !selected;
              return (
                <button
                  key={s.id}
                  type="button"
                  onMouseEnter={() => handleEnter(s.id)}
                  onMouseLeave={handleLeave}
                  onFocus={() => handleEnter(s.id)}
                  onBlur={handleLeave}
                  className={`dg-in flex min-w-0 w-full items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-[border-color,background-color,opacity,transform] duration-150 ${
                    selected
                      ? "border-signal/60 bg-panel-hi -translate-y-px"
                      : dimmed
                        ? "border-line bg-panel opacity-45"
                        : "border-line bg-panel hover:border-line-strong hover:bg-panel-hi"
                  }`}
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white shadow-[0_1px_2px_rgb(0_0_0/0.25)]">
                    {s.brand ? (
                      <BrandIcon brand={s.brand} size={16} />
                    ) : (
                      <Globe className="size-4 text-void" strokeWidth={1.75} />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.82rem] font-medium leading-tight text-paper">
                      {s.label}
                    </span>
                    <span className="mt-0.5 block truncate text-[0.68rem] leading-tight text-steel">
                      {s.sub}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Left SVG Rail Layer (hairlines + gradient comets) */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="dg-in-comet" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--p-crimson-500)" stopOpacity="0" />
                <stop offset="70%" stopColor="var(--p-crimson-400)" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
              </linearGradient>
            </defs>
            {IN_Y.map((y, i) => {
              const s = sources[i];
              const isSelected = activeId === s.id;
              const isDim = activeId !== null && !isSelected;
              return (
                <g key={s.id}>
                  <path
                    className="dg-in-line"
                    d={inPath(y)}
                    fill="none"
                    pathLength={100}
                    vectorEffect="non-scaling-stroke"
                    stroke={isSelected ? "var(--p-crimson-400)" : "rgb(244 243 239 / 0.14)"}
                    strokeWidth={isSelected ? 1.5 : 1}
                    opacity={isDim ? 0.25 : 1}
                  />
                  {!isDim && (
                    <path
                      d={inPath(y)}
                      fill="none"
                      pathLength={100}
                      vectorEffect="non-scaling-stroke"
                      stroke="url(#dg-in-comet)"
                      strokeWidth={isSelected ? 2.4 : 1.8}
                      strokeLinecap="round"
                      className="dg-comet"
                      style={{ ["--dg-delay" as string]: `${i * 0.28}s` }}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Center Core Hub */}
          <div className="dg-core relative z-10 flex flex-col items-center justify-center self-center rounded-2xl border border-signal/70 bg-void px-3 py-5 text-center shadow-[0_14px_32px_-16px_rgb(0_0_0/0.95)]">
            <span className="mb-2.5 flex size-10 items-center justify-center rounded-xl bg-signal text-white shadow-[0_6px_16px_-6px_rgb(255_46_46/0.6)]">
              <Workflow className="size-5" strokeWidth={1.85} />
            </span>
            <p className="font-display text-[0.95rem] font-semibold leading-none tracking-[-0.01em] text-paper">
              Xane CRM
            </p>
            <p className="mt-1.5 text-[0.68rem] leading-none text-steel">One pipeline</p>
          </div>

          {/* Right SVG Rail Layer (hairlines + bone-white gradient comets) */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="dg-out-comet" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--p-bone-50)" stopOpacity="0" />
                <stop offset="68%" stopColor="var(--p-bone-50)" stopOpacity="0.88" />
                <stop offset="100%" stopColor="var(--p-emerald-500)" stopOpacity="1" />
              </linearGradient>
            </defs>
            {OUT_Y.map((y, i) => {
              const o = outputs[i];
              const lit = activeId !== null;
              return (
                <g key={o.id}>
                  <path
                    className="dg-out-line"
                    d={outPath(y)}
                    fill="none"
                    pathLength={100}
                    vectorEffect="non-scaling-stroke"
                    stroke={lit ? "rgb(244 243 239 / 0.34)" : "rgb(244 243 239 / 0.14)"}
                    strokeWidth={lit ? 1.4 : 1}
                  />
                  <path
                    d={outPath(y)}
                    fill="none"
                    pathLength={100}
                    vectorEffect="non-scaling-stroke"
                    stroke="url(#dg-out-comet)"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    className="dg-comet"
                    style={{ ["--dg-delay" as string]: `${1.05 + i * 0.24}s` }}
                  />
                </g>
              );
            })}
          </svg>

          {/* Column 3: Parallel outcome lanes */}
          <div className="grid min-w-0 content-between gap-4">
            {outputs.map((o) => {
              const lit = activeId !== null;
              return (
                <div
                  key={o.id}
                  className={`dg-out flex min-w-0 w-full items-center justify-between gap-2 rounded-xl border px-3 py-3 transition-[border-color,background-color] duration-150 ${
                    lit ? "border-line-strong bg-panel-hi" : "border-line bg-panel"
                  }`}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-2.5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white shadow-[0_1px_2px_rgb(0_0_0/0.25)]">
                      {o.brand ? (
                        <BrandIcon brand={o.brand} size={16} />
                      ) : (
                        <o.Icon className="size-4 text-void" strokeWidth={1.75} />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[0.82rem] font-medium leading-tight text-paper">
                        {o.label}
                      </span>
                      <span className="mt-0.5 block truncate text-[0.68rem] leading-tight text-steel">
                        {o.sub}
                      </span>
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="flex size-5 shrink-0 items-center justify-center rounded-full bg-wa/15 text-wa"
                  >
                    <Check className="size-3" strokeWidth={2.5} />
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom row: quiet legend + Taste-required 32px pause/play disc */}
        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
          <p className="text-[0.75rem] text-steel">
            {activeId
              ? `Showing route from ${sources.find((s) => s.id === activeId)?.label} to all outcomes`
              : "Hover a source to trace its path through the CRM"}
          </p>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play flow animation" : "Pause flow animation"}
            aria-pressed={paused}
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-line-strong bg-panel-hi text-paper transition-colors hover:border-paper/40 hover:bg-white/15"
          >
            {paused ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </figure>
  );
}
