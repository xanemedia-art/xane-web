import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

/** Shared Xane Experiences building blocks (no banned eyebrow kickers above headings). */

export function ExpContainer({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-6 ${className}`}>{children}</div>;
}

export function ExpHead({
  heading,
  body,
  id,
  center = false,
}: {
  heading: string;
  body?: string;
  id?: string;
  kicker?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <h2
        id={id}
        className="text-balance font-serif text-[clamp(2.1rem,4.5vw,3.65rem)] font-light leading-[1.04] tracking-[-0.02em] text-pine"
      >
        {heading}
      </h2>
      {body && (
        <p className={`mt-5 max-w-2xl text-pretty text-base font-light leading-relaxed text-ink-soft sm:text-lg ${center ? "mx-auto" : ""}`}>
          {body}
        </p>
      )}
    </div>
  );
}

const base =
  "t-btn inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-[0.72rem] font-medium uppercase tracking-[0.2em]";

export function ExpPrimary({ href, children, large = false }: { href: string; children: React.ReactNode; large?: boolean }) {
  return (
    <Link
      href={href}
      className={`${base} bg-pine text-snow shadow-[0_14px_30px_-16px_rgb(23_43_34/0.5)] hover:bg-pine-soft ${
        large ? "min-h-15 px-10" : "min-h-13 px-8"
      }`}
    >
      {children}
      <ArrowUpRight className="size-3.5" aria-hidden="true" />
    </Link>
  );
}

export function ExpGhost({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={`${base} min-h-12 border border-pine/20 bg-linen/70 px-7 text-pine hover:border-pine/45 hover:bg-linen`}
    >
      {children}
    </Link>
  );
}

/** Framed editorial photograph used on Experiences inner pages (no apologetic caption). */
export function ExpPhoto({
  src,
  alt,
  priority = false,
  ratio = "aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/5]",
}: {
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
  ratio?: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-pine/10 bg-stone/30 ${ratio}`}>
      <Image src={src} alt={alt} fill priority={priority} sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
    </div>
  );
}
