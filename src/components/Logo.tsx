import Image from "next/image";

/**
 * The supplied Xane Media artwork with its black background removed.
 * Never redraw, recolour or animate it; set the height with `className`.
 */
export default function Logo({ className = "h-9" }: { className?: string }) {
  return (
    <Image
      src="/images/brand/xane-media-mark.png"
      alt="Xane Media"
      width={619}
      height={221}
      sizes="240px"
      loading="eager"
      className={`w-auto max-w-none ${className}`}
    />
  );
}
