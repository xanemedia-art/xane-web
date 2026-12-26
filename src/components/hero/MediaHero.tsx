"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Container, GhostButton, PrimaryButton, RedEnd } from "@/components/media/Kit";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type ProofFact = { value: string; label: string };

/** Pixel positions inside hero-mountains.jpg (1672 x 941), left to right. */
const LIGHTS = [
  [239, 653],
  [432, 567],
  [777, 508],
  [1177, 504],
  [1298, 363],
  [1475, 422],
] as const;
const RIDGE =
  "M239 653 L432 567 L777 508 L873 494 L947 460 L1050 488 L1120 449 L1174 411 L1298 363 L1349 390 L1475 422 L1618 470";

/**
 * Night ridge opening. The copy is plain server HTML, so it never waits for GSAP.
 * On load the red lights come on once along the ridge; while scrolling, the ridge
 * drifts and a light runs down it. Reduced motion shows the finished, still picture.
 */
export default function MediaHero({
  h1,
  sub,
  primary,
  secondary,
  proofFacts,
}: {
  h1: string;
  sub: string;
  primary: string;
  secondary: string;
  proofFacts: ProofFact[];
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.timeline({ delay: 0.25 });
        intro
          .fromTo(
            ".ridge-trail",
            { strokeDashoffset: 1, opacity: 0.9 },
            { strokeDashoffset: 0, duration: 1.7, ease: "power2.inOut" },
          )
          .to(".ridge-trail", { opacity: 0.28, duration: 0.8, ease: "power2.out" });
        LIGHTS.forEach((_, i) => {
          intro.fromTo(
            `.ridge-light-${i}`,
            { attr: { r: 48 }, opacity: 1 },
            { attr: { r: 20 }, opacity: 0.6, duration: 1.1, ease: "expo.out", immediateRender: false },
            0.25 + i * 0.22,
          );
        });

        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.4 },
          })
          .to(".ridge-scene", { yPercent: 9, scale: 1.05, duration: 1 }, 0)
          .to(".hero-copy", { y: -48, duration: 1 }, 0)
          .to(".ridge-runner", { opacity: 1, duration: 0.05 }, 0.02)
          .fromTo(".ridge-runner", { strokeDashoffset: -0.92 }, { strokeDashoffset: 0, duration: 0.7 }, 0.02);
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-void pt-28 sm:pt-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-10 -z-10 aspect-[1672/941] w-full min-w-[54rem] sm:-bottom-16 sm:right-0"
      >
        <div className="ridge-scene absolute inset-0 origin-bottom [mask-image:linear-gradient(to_bottom,transparent,black_24%)]">
          <Image
            src="/images/hero-mountains.jpg"
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 864px) 100vw, 864px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[radial-gradient(38%_46%_at_77%_44%,rgb(255_49_49/0.17),transparent_74%)] mix-blend-screen" />
          <svg viewBox="0 0 1672 941" className="absolute inset-0 size-full" fill="none">
            <defs>
              <radialGradient id="ridge-glow">
                <stop offset="0" stopColor="var(--p-crimson-300)" />
                <stop offset="0.22" stopColor="var(--p-crimson-500)" stopOpacity="0.85" />
                <stop offset="1" stopColor="var(--p-crimson-500)" stopOpacity="0" />
              </radialGradient>
            </defs>
            <path
              className="ridge-trail"
              d={RIDGE}
              pathLength={1}
              strokeDasharray="1 1"
              stroke="var(--p-crimson-500)"
              strokeWidth="2.2"
              strokeLinejoin="round"
              opacity="0.28"
            />
            <path
              className="ridge-runner"
              d={RIDGE}
              pathLength={1}
              strokeDasharray="0.08 1"
              stroke="var(--p-crimson-300)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0"
            />
            {LIGHTS.map(([x, y], i) => (
              <circle key={x} className={`ridge-light-${i}`} cx={x} cy={y} r="20" fill="url(#ridge-glow)" opacity="0.6" />
            ))}
          </svg>
        </div>
      </div>

      <div className="hero-copy my-auto pb-60 pt-4 sm:pb-36 sm:pt-6">
        <Container>
          <h1 className="rise max-w-[19ch] text-balance font-display text-[clamp(2.3rem,5.3vw,5rem)] font-bold leading-[1.02] tracking-[-0.035em] text-paper">
            <RedEnd>{h1}</RedEnd>
          </h1>
          <p
            className="rise mt-6 max-w-xl text-pretty text-base leading-relaxed text-paper/80 sm:text-xl"
            style={{ animationDelay: "0.08s" }}
          >
            {sub}
          </p>
          <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "0.16s" }}>
            <PrimaryButton href="/quote">{primary}</PrimaryButton>
            <GhostButton href="/services">{secondary}</GhostButton>
          </div>
        </Container>
      </div>

      <div className="border-t border-line bg-void/80 backdrop-blur-xl">
        <Container className="grid grid-cols-2 gap-x-6 sm:grid-cols-4">
          {proofFacts.map((item) => (
            <div key={item.label} className="py-4 sm:py-5">
              <p className="font-display text-[1.05rem] min-[360px]:whitespace-nowrap font-semibold tabular-nums tracking-[-0.02em] text-paper sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-0.5 text-sm text-steel">{item.label}</p>
            </div>
          ))}
        </Container>
      </div>
    </section>
  );
}
