/** The Xane Media wordmark: crisp white display letters with the brand's red offset shadow. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`logo-glitch signal-shadow inline-flex flex-col font-[family-name:var(--font-logo)] text-[0.98rem] font-extrabold leading-[0.94] tracking-[0.04em] text-paper ${className}`}
      aria-label="Xane Media"
    >
      <span aria-hidden="true">XΛNE</span>
      <span aria-hidden="true" className="pl-[0.82em]">MEDiΛ</span>
    </span>
  );
}
