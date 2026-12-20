"use client";

import { useRef, type ReactNode } from "react";

/** Architectural glass card with subtle 3D tilt and pointer-tracked specular glow. */
export default function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--sx", `${px * 100}%`);
    el.style.setProperty("--sy", `${py * 100}%`);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.style.transform = `perspective(1000px) rotateX(${(0.5 - py) * 6}deg) rotateY(${(px - 0.5) * 7}deg) translateY(-3px)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      className={`group relative overflow-hidden rounded-2xl border border-line bg-graphite transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] hover:border-line-strong hover:shadow-[0_28px_60px_-28px_rgb(0_0_0/0.9),0_0_0_1px_rgb(255_46_46/0.18)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(380px circle at var(--sx, 50%) var(--sy, 50%), rgb(255 46 46 / 0.12), transparent 60%)",
        }}
      />
      {children}
    </div>
  );
}
