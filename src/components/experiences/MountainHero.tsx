"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

/**
 * Editorial Alpine Sanctuary hero: full-bleed Kathkuni Himalayan lodge
 * photograph at golden sunrise with delicate pointer drift, soft linen sky
 * wash for effortless serif legibility, and a frosted property-enquiry dock.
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
        const dx = (e.clientX / window.innerWidth - 0.5) * -18;
        const dy = (e.clientY / window.innerHeight - 0.5) * -10;
        el.style.setProperty("--px", `${dx}px`);
        el.style.setProperty("--py", `${dy}px`);
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-[#e7e1d7]">
      {/* Full-bleed editorial photograph with subtle pointer drift */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 transition-transform duration-700 ease-out"
        style={{ transform: "translate3d(var(--px, 0px), var(--py, 0px), 0)" }}
      >
        <Image
          src="/images/exp-hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="slow-zoom object-cover object-[center_58%]"
        />
      </div>

      {/* Gentle top atmospheric wash so deep-pine serif headline stays razor-sharp */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-snow/88 via-snow/52 to-night/35"
      />
      {/* Delicate bottom fade for dock legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-night/55 via-night/18 to-transparent"
      />

      <div className="relative mx-auto flex min-h-[88svh] max-w-7xl flex-col items-center px-5 pb-12 pt-16 text-center sm:px-6 sm:pt-24">
        <p className="rise exp-kicker mb-6 inline-flex items-center gap-3 rounded-full border border-pine/15 bg-snow/70 px-4 py-1.5 backdrop-blur-md">
          Kullu · Manali · Himachal Pradesh
        </p>

        {children}

        {/* Refined frosted enquiry dock */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            router.push(`/partner?type=${encodeURIComponent(type)}`);
          }}
          className="rise mt-auto flex w-full max-w-2xl flex-col gap-2 rounded-2xl border border-white/65 bg-snow/82 p-2.5 text-left shadow-[0_28px_70px_-24px_rgb(14_26_21/0.45),inset_0_1px_0_rgb(255_255_255/0.85)] backdrop-blur-2xl sm:flex-row sm:items-center sm:rounded-full sm:p-2"
          style={{ animationDelay: "0.25s" }}
        >
          <label className="flex min-w-0 flex-1 flex-col gap-0.5 px-5 py-2">
            <span className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-copper-deep">
              Your property type
            </span>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="min-h-8 cursor-pointer bg-transparent font-serif text-lg text-pine focus:outline-none"
            >
              {types.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            className="inline-flex min-h-13 flex-none items-center justify-center gap-2 rounded-xl bg-pine px-7 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-snow transition-colors hover:bg-pine-soft sm:rounded-full"
          >
            Request a free call
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}
