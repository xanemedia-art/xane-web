"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";

// Three.js reads window on import, so the scene loads in the browser only.
const RidgeScene = dynamic(() => import("./RidgeScene"), { ssr: false });

/**
 * Architectural hero backdrop: pure moody twilight Himalayan photograph,
 * subtle drafting hairline grid, live 3D ridge network on the right, and
 * a restrained pointer-reactive crimson bloom.
 */
export default function HeroBackdrop() {
  const spot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const el = spot.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (e.clientY > r.bottom) return;
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-void">
      <div
        aria-hidden="true"
        className="slow-zoom absolute inset-0 bg-[url(/images/hero.jpg)] bg-cover bg-[72%_center] opacity-65"
      />
      {/* Left-to-right editorial vignette for sharp headline legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-void via-void/80 to-void/25"
      />
      {/* Very subtle architectural grid */}
      <div aria-hidden="true" className="arch-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />
      {/* Live 3D ridge network */}
      <div className="absolute inset-y-0 right-0 w-full opacity-55 md:w-[60%] md:opacity-90">
        <RidgeScene />
      </div>
      {/* Subtle pointer-tracked ambient signal glow */}
      <div
        ref={spot}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(540px circle at var(--mx, 68%) var(--my, 38%), rgb(255 49 49 / 0.13), transparent 62%)",
        }}
      />
      {/* Seamless dissolve into page ground */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent via-void/70 to-void"
      />
    </div>
  );
}
