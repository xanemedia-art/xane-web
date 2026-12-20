import Link from "next/link";
import Image from "next/image";

/** Shared Xane Experiences building blocks: one section scaffold, one button set (Altitude style). */

export function ExpContainer({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-6 ${className}`}>{children}</div>;
}

export function ExpHead({ heading, body, id, center = false }: { heading: string; body?: string; id?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <h2 id={id} className="text-balance font-serif text-[clamp(2.1rem,4.4vw,3.6rem)] font-light leading-[1.06] tracking-[-0.01em] text-pine">
        {heading}
      </h2>
      {body && <p className={`mt-5 max-w-2xl text-pretty text-lg font-light leading-relaxed text-ink-soft ${center ? "mx-auto" : ""}`}>{body}</p>}
    </div>
  );
}

const base = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-[0.78rem] uppercase tracking-[0.2em] transition-[background-color,border-color,transform] duration-200 active:scale-[0.98]";

export function ExpPrimary({ href, children, large = false }: { href: string; children: React.ReactNode; large?: boolean }) {
  return (
    <Link href={href} className={`${base} bg-pine text-snow shadow-[0_18px_40px_-20px_rgb(31_58_46/0.6)] hover:bg-[#2a4d3d] ${large ? "min-h-16 px-10" : "min-h-14 px-8"}`}>
      {children}
    </Link>
  );
}

export function ExpGhost({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={`${base} min-h-14 border border-pine/20 px-8 text-pine hover:border-pine/40 hover:bg-pine/5`}>
      {children}
    </Link>
  );
}

/** Rounded photograph used as the hero aside on Experiences pages. */
export function ExpPhoto({ src, alt, caption, priority = false, ratio = "aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/5]" }: { src: string; alt: string; caption?: string; priority?: boolean; ratio?: string }) {
  return (
    <figure>
      <div className={`relative overflow-hidden rounded-[2rem] ${ratio}`}>
        <Image src={src} alt={alt} fill priority={priority} sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
      </div>
      {caption && <figcaption className="mt-3 text-[0.68rem] uppercase tracking-[0.28em] text-copper-deep">{caption}</figcaption>}
    </figure>
  );
}
