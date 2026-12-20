import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Magnetic from "@/components/Magnetic";

/** Shared Xane Media building blocks: Architectural Signal system. */

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-6 ${className}`}>{children}</div>;
}

export function SectionHead({
  heading,
  body,
  id,
  kicker,
}: {
  heading: string;
  body?: string;
  id?: string;
  kicker?: string;
}) {
  return (
    <div className="max-w-3xl">
      {kicker && <p className="eyebrow mb-4">{kicker}</p>}
      <h2
        id={id}
        className="text-balance font-display text-[clamp(2rem,4.1vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-paper"
      >
        {heading}
      </h2>
      {body && (
        <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-steel sm:text-lg">
          {body}
        </p>
      )}
    </div>
  );
}

export function PrimaryButton({
  href,
  children,
  large = false,
}: {
  href: string;
  children: React.ReactNode;
  large?: boolean;
}) {
  return (
    <Magnetic>
      <Link
        href={href}
        className={`group inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-signal font-semibold tracking-tight text-white shadow-[0_14px_38px_-12px_rgb(255_46_46/0.65)] transition-[background-color,transform,box-shadow] duration-200 hover:bg-[#ff4242] hover:shadow-[0_18px_44px_-10px_rgb(255_46_46/0.8)] active:scale-[0.98] ${
          large ? "min-h-16 px-9 text-base sm:text-lg" : "min-h-13 px-7 text-[0.92rem]"
        }`}
      >
        {children}
        <span
          aria-hidden="true"
          className="inline-flex size-6 items-center justify-center rounded-full bg-white/15 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          <ArrowUpRight className="size-3.5" />
        </span>
      </Link>
    </Magnetic>
  );
}

export function GhostButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Magnetic>
      <Link
        href={href}
        className="glass inline-flex min-h-13 items-center whitespace-nowrap rounded-full px-7 text-[0.92rem] font-medium text-paper/90 transition-[background-color,border-color,color] duration-200 hover:border-line-strong hover:bg-white/[0.08] hover:text-white active:scale-[0.98]"
      >
        {children}
      </Link>
    </Magnetic>
  );
}
