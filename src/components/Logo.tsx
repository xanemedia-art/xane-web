/** The Xane Media wordmark: white letters with the red offset shadow from the logo. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`signal-shadow inline-flex flex-col font-display text-[1.05rem] font-extrabold leading-[0.95] tracking-wide text-paper ${className}`}
      aria-label="Xane Media"
    >
      <span aria-hidden="true">XΛNE</span>
      <span aria-hidden="true" className="pl-[0.9em]">MEDiΛ</span>
    </span>
  );
}
