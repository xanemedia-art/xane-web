/**
 * Diagram card: how one Xane Media system connects. Lead sources on the left
 * feed one CRM hub, which drives the work on the right. Red pulses travel the
 * lines (SVG animateMotion); the pulses are hidden under reduced motion.
 */
const inputs = ["Website", "WhatsApp", "Meta ads", "Google Maps"];
const outputs = ["Follow-up reminders", "Quotes and invoices", "Daily report"];

export default function FlowDiagram() {
  const h = 320;
  const inY = inputs.map((_, i) => 40 + i * ((h - 80) / (inputs.length - 1)));
  const outY = outputs.map((_, i) => 70 + i * ((h - 140) / (outputs.length - 1)));
  const hub = { x: 300, y: h / 2 };

  return (
    <figure role="img" aria-label="Leads from your website, WhatsApp, Meta ads and Google Maps flow into one CRM, which sends follow-up reminders, quotes and invoices and a daily report" className="w-full">
      {/* Phones: the same flow, stacked, at readable sizes */}
      <div aria-hidden="true" className="grid gap-4 sm:hidden">
        <div className="flex flex-wrap gap-2">
          {inputs.map((t) => (
            <span key={t} className="rounded-full border border-line px-3 py-1.5 text-sm text-steel">{t}</span>
          ))}
        </div>
        <div className="flex items-center gap-3 text-signal">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-signal" />
          <span className="flex size-16 items-center justify-center rounded-full border border-signal bg-graphite font-semibold text-paper shadow-[0_0_40px_rgb(255_46_46/0.35)]">CRM</span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-signal" />
        </div>
        <div className="grid gap-2">
          {outputs.map((t) => (
            <span key={t} className="rounded-full border border-line px-4 py-2 text-center text-sm text-paper">{t}</span>
          ))}
        </div>
      </div>
      <svg viewBox={`0 0 600 ${h}`} className="hidden h-auto w-full sm:block" aria-hidden="true">
        <defs>
          <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff2e2e" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ff2e2e" stopOpacity="0" />
          </radialGradient>
        </defs>
        {inY.map((y, i) => (
          <path key={`in${i}`} id={`in${i}`} d={`M 130 ${y} C 210 ${y}, 220 ${hub.y}, ${hub.x - 46} ${hub.y}`} fill="none" stroke="rgb(245 245 244 / 0.18)" strokeWidth="1.2" />
        ))}
        {outY.map((y, i) => (
          <path key={`out${i}`} id={`out${i}`} d={`M ${hub.x + 46} ${hub.y} C 380 ${hub.y}, 390 ${y}, 455 ${y}`} fill="none" stroke="rgb(245 245 244 / 0.18)" strokeWidth="1.2" />
        ))}
        <g className="flow-pulse">
          {inY.map((_, i) => (
            <circle key={`pi${i}`} r="3.5" fill="#ff2e2e">
              <animateMotion dur="2.8s" begin={`${i * 0.7}s`} repeatCount="indefinite">
                <mpath href={`#in${i}`} />
              </animateMotion>
            </circle>
          ))}
          {outY.map((_, i) => (
            <circle key={`po${i}`} r="3.5" fill="#f5f5f4">
              <animateMotion dur="2.4s" begin={`${1.4 + i * 0.6}s`} repeatCount="indefinite">
                <mpath href={`#out${i}`} />
              </animateMotion>
            </circle>
          ))}
        </g>
        <circle cx={hub.x} cy={hub.y} r="90" fill="url(#hubGlow)" />
        <circle cx={hub.x} cy={hub.y} r="46" fill="#141518" stroke="#ff2e2e" strokeWidth="1.5" />
        <text x={hub.x} y={hub.y + 5} textAnchor="middle" fill="#f5f5f4" fontSize="15" fontWeight="600" fontFamily="var(--font-geist)">CRM</text>
        {inputs.map((t, i) => (
          <g key={t}>
            <rect x="8" y={inY[i] - 15} width="122" height="30" rx="15" fill="#141518" stroke="rgb(245 245 244 / 0.16)" />
            <text x="69" y={inY[i] + 4.5} textAnchor="middle" fill="#a3a7ae" fontSize="12" fontFamily="var(--font-geist)">{t}</text>
          </g>
        ))}
        {outputs.map((t, i) => (
          <g key={t}>
            <rect x="455" y={outY[i] - 15} width="140" height="30" rx="15" fill="#141518" stroke="rgb(245 245 244 / 0.16)" />
            <text x="525" y={outY[i] + 4.5} textAnchor="middle" fill="#f5f5f4" fontSize="12" fontFamily="var(--font-geist)">{t}</text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
