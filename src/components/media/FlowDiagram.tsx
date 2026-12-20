import { Globe, Bell, FileText, BarChart3 } from "lucide-react";
import { BrandIcon, type BrandKey } from "@/components/BrandLogo";

/**
 * Architectural blueprint diagram: how one Xane Media system connects.
 * Uses real official platform marks for WhatsApp, Meta, and Google Maps.
 */
const inputs: { label: string; brand?: BrandKey }[] = [
  { label: "Website" },
  { label: "WhatsApp", brand: "whatsapp" },
  { label: "Meta ads", brand: "meta" },
  { label: "Google Maps", brand: "google-maps" },
];
const outputs = [
  { label: "Follow-up reminders", Icon: Bell },
  { label: "Quotes & invoices", Icon: FileText },
  { label: "Daily report", Icon: BarChart3 },
];

export default function FlowDiagram() {
  const h = 340;
  const inY = inputs.map((_, i) => 46 + i * ((h - 92) / (inputs.length - 1)));
  const outY = outputs.map((_, i) => 74 + i * ((h - 148) / (outputs.length - 1)));
  const hub = { x: 300, y: h / 2 };

  return (
    <figure
      role="img"
      aria-label="Leads from your website, WhatsApp, Meta ads and Google Maps flow into one CRM, which sends follow-up reminders, quotes and invoices and a daily report"
      className="w-full"
    >
      {/* Phones: clean stacked blueprint with real brand icons */}
      <div aria-hidden="true" className="grid gap-5 sm:hidden">
        <div>
          <p className="mb-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-steel">Inbound</p>
          <div className="flex flex-wrap gap-2">
            {inputs.map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-void/70 px-3 py-1.5 text-xs text-paper/90"
              >
                {item.brand ? (
                  <BrandIcon brand={item.brand} size={13} />
                ) : (
                  <Globe className="size-3.5 text-steel" />
                )}
                {item.label}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-signal/80" />
          <span className="flex size-16 items-center justify-center rounded-full border border-signal/80 bg-void font-mono text-xs font-medium tracking-[0.12em] text-paper shadow-[0_0_40px_rgb(255_46_46/0.3)]">
            CRM
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-signal/80" />
        </div>
        <div>
          <p className="mb-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-steel">Automated</p>
          <div className="grid gap-2">
            {outputs.map(({ label, Icon }) => (
              <span
                key={label}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-void/70 px-4 py-2.5 text-xs font-medium text-paper"
              >
                <Icon className="size-3.5 text-signal" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop: SVG hub-and-spoke schematic with official brand marks */}
      <svg viewBox={`0 0 600 ${h}`} className="hidden h-auto w-full sm:block" aria-hidden="true">
        <defs>
          <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff2e2e" stopOpacity="0.32" />
            <stop offset="60%" stopColor="#ff2e2e" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#ff2e2e" stopOpacity="0" />
          </radialGradient>
        </defs>

        <text x="74" y="20" textAnchor="middle" fill="#6f7580" fontSize="9.5" letterSpacing="1.8" fontFamily="var(--font-jetbrains)">
          SOURCES
        </text>
        <text x="524" y="20" textAnchor="middle" fill="#6f7580" fontSize="9.5" letterSpacing="1.8" fontFamily="var(--font-jetbrains)">
          AUTOMATED
        </text>

        {inY.map((y, i) => (
          <path
            key={`in${i}`}
            id={`in${i}`}
            d={`M 142 ${y} C 214 ${y}, 218 ${hub.y}, ${hub.x - 48} ${hub.y}`}
            fill="none"
            stroke="rgb(244 243 239 / 0.14)"
            strokeWidth="1.25"
          />
        ))}
        {outY.map((y, i) => (
          <path
            key={`out${i}`}
            id={`out${i}`}
            d={`M ${hub.x + 48} ${hub.y} C 382 ${hub.y}, 386 ${y}, 448 ${y}`}
            fill="none"
            stroke="rgb(244 243 239 / 0.14)"
            strokeWidth="1.25"
          />
        ))}

        <g className="flow-pulse">
          {inY.map((_, i) => (
            <circle key={`pi${i}`} r="3" fill="#ff2e2e">
              <animateMotion dur="2.6s" begin={`${i * 0.65}s`} repeatCount="indefinite">
                <mpath href={`#in${i}`} />
              </animateMotion>
            </circle>
          ))}
          {outY.map((_, i) => (
            <circle key={`po${i}`} r="3" fill="#f4f3ef">
              <animateMotion dur="2.4s" begin={`${1.2 + i * 0.6}s`} repeatCount="indefinite">
                <mpath href={`#out${i}`} />
              </animateMotion>
            </circle>
          ))}
        </g>

        <circle cx={hub.x} cy={hub.y} r="96" fill="url(#hubGlow)" />
        <circle cx={hub.x} cy={hub.y} r="64" fill="none" stroke="rgb(244 243 239 / 0.08)" strokeDasharray="3 5" />
        <circle cx={hub.x} cy={hub.y} r="46" fill="#0d0e11" stroke="#ff2e2e" strokeWidth="1.5" />
        <text x={hub.x} y={hub.y - 3} textAnchor="middle" fill="#f4f3ef" fontSize="13" fontWeight="600" letterSpacing="1.2" fontFamily="var(--font-jetbrains)">
          CRM
        </text>
        <text x={hub.x} y={hub.y + 13} textAnchor="middle" fill="#9a9fa8" fontSize="8.5" letterSpacing="1" fontFamily="var(--font-jetbrains)">
          CORE
        </text>

        {inputs.map((item, i) => (
          <g key={item.label}>
            <rect x="6" y={inY[i] - 18} width="136" height="36" rx="10" fill="#0b0c0f" stroke="rgb(244 243 239 / 0.14)" />
            <foreignObject x="16" y={inY[i] - 8} width="16" height="16">
              {item.brand ? (
                <BrandIcon brand={item.brand} size={14} />
              ) : (
                <Globe size={14} color="#9a9fa8" />
              )}
            </foreignObject>
            <text x="38" y={inY[i] + 4} textAnchor="start" fill="#e4e6ec" fontSize="11.5" fontFamily="var(--font-geist)">
              {item.label}
            </text>
          </g>
        ))}

        {outputs.map(({ label, Icon }, i) => (
          <g key={label}>
            <rect x="448" y={outY[i] - 18} width="148" height="36" rx="10" fill="#0b0c0f" stroke="rgb(244 243 239 / 0.14)" />
            <foreignObject x="458" y={outY[i] - 7} width="16" height="16">
              <Icon size={13} color="#ff5a5a" />
            </foreignObject>
            <text x="478" y={outY[i] + 4} textAnchor="start" fill="#f4f3ef" fontSize="11.5" fontFamily="var(--font-geist)">
              {label}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
