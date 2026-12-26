"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { Container, GhostButton, PrimaryButton } from "@/components/media/Kit";

type ProofFact = { value: string; label: string };

/**
 * Minimalist architectural hero for Xane Media:
 * Pure brutalist monolith photograph with gentle scroll parallax, clean single
 * load entrance, zero banned eyebrow pill above the H1, and verified proof rail.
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

  const bgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 1.09]);
  const bgOpacity = useTransform(scrollYProgress, [0, 1], reduce ? [0.78, 0.78] : [0.84, 0.24]);
  const copyY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -44]);
  const copyOpacity = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 0.1]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-void pt-32 sm:pt-36"
    >
      {/* Pure architectural backdrop with scroll parallax */}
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

      {/* Left-to-right obsidian scrim for razor-sharp headline contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-void via-void/72 to-void/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-b from-transparent via-void/65 to-void"
      />
      <div
        aria-hidden="true"
        className="arch-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_60%_40%,black_10%,transparent_75%)]"
      />

      {/* Foreground hero copy */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 my-auto pb-16 pt-8 will-change-transform"
      >
        <Container className="flex flex-col justify-between gap-12 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h1 className="rise text-balance font-display text-[clamp(2.85rem,6.6vw,5.9rem)] font-bold leading-[0.97] tracking-[-0.035em] text-paper">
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

          {/* Minimalist scroll indicator */}
          <div
            aria-hidden="true"
            className="rise hidden flex-col items-center gap-3 pb-2 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-steel lg:flex"
            style={{ animationDelay: "0.24s" }}
          >
            <span className="[writing-mode:vertical-rl]">Scroll</span>
            <span className="h-14 w-px bg-gradient-to-b from-signal via-line-strong to-transparent" />
          </div>
        </Container>
      </motion.div>

      {/* Verified proof strip anchored to bottom of screen 1 */}
      <div className="relative z-10 border-t border-line bg-void/78 backdrop-blur-xl">
        <Container className="grid grid-cols-2 divide-x divide-line sm:grid-cols-4">
          {proofFacts.map((item) => (
            <div key={item.label} className="px-3 py-5 first:pl-0 sm:px-6">
              <p className="font-display text-xl font-semibold tabular-nums tracking-[-0.02em] text-paper sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-0.5 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-steel">
                {item.label}
              </p>
            </div>
          ))}
        </Container>
      </div>
    </section>
  );
}
