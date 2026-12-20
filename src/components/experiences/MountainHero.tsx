"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

/**
 * The Altitude hero: three mountain layers that drift at different speeds with
 * the pointer (CSS only, no WebGL), a sun, a slow cloud, and a liquid-glass bar
 * that starts the free-call request with the property type chosen.
 */
const types = ["Boutique hotel", "Resort", "Homestay or villa", "Restaurant or café"];

export default function MountainHero({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const router = useRouter();
  const [type, setType] = useState(types[0]);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const d = e.clientX / window.innerWidth - 0.5;
        el.style.setProperty("--p1", `${d * -14}px`);
        el.style.setProperty("--p2", `${d * -30}px`);
        el.style.setProperty("--p3", `${d * -60}px`);
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-[linear-gradient(#dde6ec,#f4eee6)]">
      <div aria-hidden="true" className="absolute right-[18%] top-[18%] size-28 rounded-full bg-[#f2c48d] shadow-[0_0_90px_#f2c48d] sm:size-36" style={{ transform: "translateX(var(--p1, 0))" }} />
      <div aria-hidden="true" className="exp-cloud absolute left-0 top-[24%] h-9 w-56 rounded-full bg-white/85" />
      <svg aria-hidden="true" viewBox="0 0 1440 500" preserveAspectRatio="none" className="absolute -inset-x-10 bottom-[18%] h-[52%] w-[calc(100%+5rem)] transition-transform duration-300 ease-out" style={{ transform: "translateX(var(--p1, 0))" }}>
        <path d="M0,420 L180,230 L300,320 L470,140 L620,280 L760,170 L900,300 L1060,120 L1240,290 L1440,200 L1440,500 L0,500 Z" fill="#9aaab4" />
        <path d="M470,140 L505,175 L490,172 L470,190 L452,168 L440,172 Z M1060,120 L1100,160 L1080,158 L1060,178 L1040,154 L1028,160 Z" fill="#ffffff" />
      </svg>
      <svg aria-hidden="true" viewBox="0 0 1440 500" preserveAspectRatio="none" className="absolute -inset-x-16 bottom-[8%] h-[44%] w-[calc(100%+8rem)] transition-transform duration-300 ease-out" style={{ transform: "translateX(var(--p2, 0))" }}>
        <path d="M0,460 L140,300 L260,380 L420,250 L560,360 L720,260 L880,390 L1020,280 L1200,380 L1440,290 L1440,500 L0,500 Z" fill="#5f7a73" />
      </svg>
      <svg aria-hidden="true" viewBox="0 0 1440 300" preserveAspectRatio="none" className="absolute -inset-x-20 bottom-0 h-[26%] w-[calc(100%+10rem)] transition-transform duration-300 ease-out" style={{ transform: "translateX(var(--p3, 0))" }}>
        <path d="M0,300 L0,170 L60,120 L90,160 L130,90 L170,150 L210,110 L260,170 L1180,180 L1220,110 L1260,150 L1300,80 L1340,140 L1380,100 L1440,160 L1440,300 Z" fill="#1f3a2e" />
      </svg>

      <div className="relative mx-auto flex min-h-[92svh] max-w-7xl flex-col items-center px-6 pb-12 pt-20 text-center sm:pt-28">
        {children}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            router.push(`/partner?type=${encodeURIComponent(type)}`);
          }}
          className="rise mt-auto flex w-full max-w-2xl flex-wrap items-end gap-3 rounded-[1.75rem] border border-white/60 bg-white/45 p-3 text-left shadow-[inset_0_1px_0_rgb(255_255_255/0.7),0_30px_60px_-30px_rgb(18_24_38/0.5)] backdrop-blur-2xl backdrop-saturate-150"
          style={{ animationDelay: "0.3s" }}
        >
          <label className="flex min-w-[12rem] flex-1 flex-col gap-1 px-4 py-1.5 text-[0.68rem] uppercase tracking-[0.25em] text-pine/80">
            Your property
            <select value={type} onChange={(e) => setType(e.target.value)} className="min-h-10 bg-transparent font-serif text-lg normal-case tracking-normal text-pine focus:outline-none">
              {types.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <button type="submit" className="min-h-14 flex-none rounded-full bg-pine px-8 text-[0.75rem] uppercase tracking-[0.2em] text-snow transition-colors hover:bg-[#2a4d3d]">
            Request a free call
          </button>
        </form>
      </div>
    </section>
  );
}
