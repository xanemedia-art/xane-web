import Link from "next/link";
import Magnetic from "@/components/Magnetic";

/** Shared Xane Media building blocks: one section scaffold, one button set. */

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-6 ${className}`}>{children}</div>;
}

export function SectionHead({ heading, body, id }: { heading: string; body?: string; id?: string }) {
  return (
    <div className="max-w-3xl">
      <h2 id={id} className="text-balance font-display text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.02em]">
        {heading}
      </h2>
      {body && <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-steel">{body}</p>}
    </div>
  );
}

export function PrimaryButton({ href, children, large = false }: { href: string; children: React.ReactNode; large?: boolean }) {
  return (
    <Magnetic>
      <Link
        href={href}
        className={`group inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-signal font-semibold text-white shadow-[0_18px_40px_-18px_rgb(255_46_46/0.7)] transition-[background-color,transform] duration-200 hover:bg-[#ff4a4a] active:scale-[0.98] ${
          large ? "min-h-16 px-10 text-lg" : "min-h-14 px-8"
        }`}
      >
        {children}
        <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
      </Link>
    </Magnetic>
  );
}

export function GhostButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Magnetic>
      <Link
        href={href}
        className="glass inline-flex min-h-14 items-center whitespace-nowrap rounded-full px-8 font-medium text-paper transition-[background-color] duration-200 hover:bg-white/10 active:scale-[0.98]"
      >
        {children}
      </Link>
    </Magnetic>
  );
}
