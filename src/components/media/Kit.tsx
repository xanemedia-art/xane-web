import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Magnetic from "@/components/Magnetic";

/** Shared Xane Media building blocks (no banned eyebrow kickers above headings). */

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-6 ${className}`}>{children}</div>;
}

/** A headline whose last word runs from white into the logo's red. */
export function RedEnd({ children }: { children: string }) {
  const cut = children.trimEnd().lastIndexOf(" ") + 1;
  return (
    <>
      {children.slice(0, cut)}
      <span className="red-end">{children.slice(cut)}</span>
    </>
  );
}

export function SectionHead({
  heading,
  body,
  id,
}: {
  heading: string;
  body?: string;
  id?: string;
  kicker?: string;
}) {
  return (
    <div className="max-w-3xl">
      <h2
        id={id}
        className="text-balance font-display text-[clamp(2rem,4.1vw,3.45rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-paper"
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
        className={`t-btn group inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-signal font-semibold tracking-tight text-void shadow-[0_12px_28px_-12px_rgb(255_49_49/0.55)] hover:bg-signal-hover ${
          large ? "min-h-15 px-9 text-base sm:text-lg" : "min-h-13 px-7 text-[0.92rem]"
        }`}
      >
        {children}
        <span
          aria-hidden="true"
          className="inline-flex size-6 items-center justify-center rounded-full bg-void/12 transition-transform duration-150 group-hover:translate-x-[3px]"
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
        className="t-btn glass inline-flex min-h-13 items-center whitespace-nowrap rounded-full px-7 text-[0.92rem] font-medium text-paper hover:border-line-strong hover:bg-white/[0.08]"
      >
        {children}
      </Link>
    </Magnetic>
  );
}
