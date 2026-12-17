"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";

// Three.js reads window on import, so the scene loads in the browser only.
const RidgeScene = dynamic(() => import("./RidgeScene"), { ssr: false });

/**
 * Everything behind the hero text: the generated mountain photo, the live 3D
 * network on top of it, and a red spotlight that follows the pointer.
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
    <div className="absolute inset-0">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[url(/images/hero.jpg)] bg-cover bg-[70%_center] opacity-45"
      />
      <div className="absolute inset-y-0 right-0 w-full opacity-60 md:w-[62%] md:opacity-100">
        <RidgeScene />
      </div>
      <div
        ref={spot}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(560px circle at var(--mx, 70%) var(--my, 40%), rgb(255 46 46 / 0.16), transparent 60%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-void"
      />
    </div>
  );
}
