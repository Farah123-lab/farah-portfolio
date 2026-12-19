"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Sprout } from "lucide-react";
import { journey, motivation } from "@/data/journey";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Accent, SectionHeading } from "@/components/ui/SectionHeading";

export function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.7", "end 0.6"] });
  const line = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section id="journey" aria-labelledby="journey-title" className="relative py-28 md:py-40">
      <Container>
        <SectionHeading
          id="journey-title"
          number="04"
          label="My development journey"
          title={
            <>
              Growing one <Accent>real project</Accent> at a time.
            </>
          }
        />

        <div className="grid gap-16 lg:grid-cols-12">
          {/* Timeline */}
          <ol ref={listRef} className="relative lg:col-span-7">
            <span aria-hidden className="absolute left-[7px] top-2 bottom-2 w-px bg-line" />
            <motion.span
              aria-hidden
              className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-amber to-field"
              style={{ scaleY: reduce ? 1 : line }}
            />
            {journey.map((step, i) => (
              <li key={step.title} className="relative pb-14 pl-12 last:pb-0">
                <span
                  aria-hidden
                  className={`absolute left-0 top-1.5 size-[15px] rounded-full border-2 ${
                    step.current ? "border-amber bg-amber/30" : "border-line-strong bg-ink"
                  }`}
                >
                  {step.current && (
                    <span className="animate-pulse-dot absolute inset-0 rounded-full bg-amber/50 blur-sm" />
                  )}
                </span>
                <Reveal delay={i * 0.05}>
                  <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-muted">
                    {step.phase}
                    {step.current && (
                      <span className="rounded-full bg-amber/15 px-2 py-0.5 text-amber">Now</span>
                    )}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-2 max-w-lg leading-relaxed text-muted">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>

          {/* Motivation */}
          <div className="space-y-4 lg:col-span-5">
            <Reveal>
              <div className="rounded-3xl border border-line bg-ink-2/60 p-7">
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-amber">What drives me</h3>
                <p className="mt-4 text-lg leading-relaxed">{motivation.drives}</p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="rounded-3xl border border-line bg-ink-2/60 p-7">
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-amber">
                  Problems I want to solve
                </h3>
                <ul className="mt-4 space-y-3">
                  {motivation.problems.map((p) => (
                    <li key={p} className="flex items-start gap-3">
                      <Sprout aria-hidden className="mt-0.5 size-4 shrink-0 text-field" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="relative overflow-hidden rounded-3xl border border-amber/30 bg-gradient-to-br from-amber/15 to-transparent p-7">
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-amber">
                  Where I&apos;m heading
                </h3>
                <p className="mt-4 font-serif text-2xl italic leading-snug">{motivation.ambition}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
