"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { Container, GhostButton, PrimaryButton } from "@/components/media/Kit";

type ProofFact = { value: string; label: string };

/**
 * Minimalist architectural hero for Xane Media.
 * No WebGL wireframe or wavy mesh — a pure architectural monolith photograph
 * paired with a calm, GPU-composited scroll parallax effect, gentle foreground
 * lift/fade, and a razor-thin crimson scroll-progress hairline.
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
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Minimalist parallax: backdrop gently drifts & zooms while foreground lifts & dissolves.
  const bgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 1.09]);
  const bgOpacity = useTransform(scrollYProgress, [0, 1], reduce ? [0.78, 0.78] : [0.82, 0.22]);

  const copyY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -52]);
  const copyOpacity = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 0.08]);

  const lineScaleX = useTransform(scrollYProgress, [0, 0.9], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-void pt-32 sm:pt-36"
    >
      {/* Pure minimalist architectural backdrop with scroll parallax */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgY, scale: bgScale, opacity: bgOpacity }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center]"
        />
      </motion.div>

      {/* Clean left-to-right obsidian scrim so typography is effortless to read */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-void via-void/72 to-void/15"
      />
      {/* Seamless dissolve into page ground */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-b from-transparent via-void/65 to-void"
      />
      {/* Hairline architectural framing grid (barely perceptible) */}
      <div
        aria-hidden="true"
        className="arch-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_at_60%_40%,black_10%,transparent_75%)]"
      />

      {/* Foreground hero copy with smooth upward scroll drift */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 my-auto pb-16 pt-8 will-change-transform"
      >
        <Container className="flex flex-col justify-between gap-12 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="rise mb-7 inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-void/60 px-4 py-1.5 backdrop-blur-md">
              <span aria-hidden="true" className="pulse-dot size-1.5 rounded-full bg-signal" />
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-paper/85">
                31.9579° N, 77.1095° E · Kullu Studio
              </span>
            </div>

            <h1 className="rise text-balance font-display text-[clamp(2.8rem,6.8vw,6.1rem)] font-bold leading-[0.97] tracking-[-0.038em] text-paper">
              {h1}
            </h1>

            <p
              className="rise mt-7 max-w-xl text-pretty text-base leading-relaxed text-steel sm:text-xl"
              style={{ animationDelay: "0.08s" }}
            >
              {sub}
            </p>

            <div className="rise mt-10 flex flex-wrap items-center gap-3" style={{ animationDelay: "0.16s" }}>
              <PrimaryButton href="/quote">{primary}</PrimaryButton>
              <GhostButton href="/services">{secondary}</GhostButton>
            </div>
          </div>

          {/* Minimalist scroll cue */}
          <div
            aria-hidden="true"
            className="rise hidden flex-col items-center gap-3 pb-2 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-steel/75 lg:flex"
            style={{ animationDelay: "0.28s" }}
          >
            <span className="[writing-mode:vertical-rl]">Scroll</span>
            <span className="relative h-14 w-px overflow-hidden bg-line-strong">
              <motion.span
                animate={reduce ? undefined : { y: ["-100%", "100%"] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-signal to-transparent"
              />
            </span>
          </div>
        </Container>
      </motion.div>

      {/* Razor-thin crimson scroll-progress hairline above the proof strip */}
      <div className="relative z-10 border-t border-line bg-void/75 backdrop-blur-xl">
        <motion.div
          aria-hidden="true"
          style={{ scaleX: lineScaleX }}
          className="h-px w-full origin-left bg-signal"
        />
        <Container className="grid grid-cols-2 divide-x divide-line sm:grid-cols-4">
          {proofFacts.map((item) => (
            <div key={item.label} className="px-3 py-5 first:pl-0 sm:px-6">
              <p className="font-display text-xl font-semibold tabular-nums tracking-[-0.02em] text-paper sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-0.5 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-steel">
                {item.label}
              </p>
            </div>
          ))}
        </Container>
      </div>
    </section>
  );
}
