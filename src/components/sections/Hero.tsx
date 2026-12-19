"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Magnetic } from "@/components/ui/Magnetic";
import { ContourField } from "@/components/visuals/ContourField";

const ease = [0.22, 1, 0.36, 1] as const;

/* One word of the name, revealed letter by letter from below. */
function AnimatedWord({ word, delay, reduce }: { word: string; delay: number; reduce: boolean }) {
  return (
    <span className="inline-flex overflow-hidden pb-[0.06em]" aria-hidden>
      {word.split("").map((letter, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={reduce ? false : { y: "110%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 1, delay: delay + i * 0.04, ease }}
        >
          {letter}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "35%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const words = site.name.toUpperCase().split(" ");
  // The project you're working on now, shown as a link in the top row
  const current = projects.find((p) => p.status === "In development");

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-28 pb-10"
    >
      {/* Background: contour lines + soft glows */}
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.2, delay: 0.2 }}
      >
        <ContourField />
      </motion.div>
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 size-[60rem] -translate-x-1/2 rounded-full bg-amber/10 blur-[140px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent to-ink"
      />

      <Container className="relative flex flex-1 flex-col">
        {/* Top meta row */}
        <motion.div
          {...fadeUp(0.1)}
          className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-muted"
        >
          <span className="flex items-center gap-2">
            <span className="animate-pulse-dot size-1.5 rounded-full bg-field" aria-hidden />
            {site.availability}
          </span>
          {current ? (
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full border border-line-strong bg-ink/50 px-3 py-1.5 backdrop-blur transition-colors hover:border-amber hover:text-text"
            >
              Now building
              <span className="text-amber">{current.name}</span>
              <ArrowRight aria-hidden className="size-3 transition-transform group-hover:translate-x-0.5" />
            </a>
          ) : (
            <span>Portfolio · {site.location}</span>
          )}
        </motion.div>

        {/* Name */}
        <motion.div style={{ y: nameY, opacity: fade }} className="mt-auto pt-16">
          <motion.p
            {...fadeUp(0.3)}
            className="mb-6 font-serif text-2xl italic text-amber-soft sm:text-3xl"
          >
            Hello, I&apos;m
          </motion.p>
          <h1
            id="hero-title"
            className="text-[clamp(3.4rem,12.5vw,12.5rem)] font-semibold leading-[0.88] tracking-[-0.045em]"
          >
            <span className="sr-only">{site.name}</span>
            <span className="flex flex-wrap gap-x-[0.22em]">
              {words.map((w, i) => (
                <AnimatedWord key={w} word={w} delay={0.35 + i * 0.18} reduce={reduce} />
              ))}
            </span>
          </h1>
        </motion.div>

        {/* Headline + actions */}
        <div className="mt-12 grid gap-10 md:grid-cols-12 md:items-end">
          <motion.p
            {...fadeUp(1.1)}
            className="text-xl leading-snug text-balance text-text/90 sm:text-2xl md:col-span-7"
          >
            {site.role.replace("&", "and")}. I build software and AI for{" "}
            <span className="font-serif italic text-amber-soft">real-world problems</span>, starting
            with the farmers who feed Somalia.
          </motion.p>
          <motion.div
            {...fadeUp(1.3)}
            className="flex flex-wrap gap-3 md:col-span-5 md:justify-end"
          >
            <Magnetic>
              <Button href="#work">View my work</Button>
            </Magnetic>
            <Magnetic>
              <Button href="#contact" variant="ghost">
                Contact me
              </Button>
            </Magnetic>
          </motion.div>
        </div>

        <motion.a
          href="#about"
          {...fadeUp(1.6)}
          className="mt-14 hidden items-center gap-3 self-start font-mono text-[11px] uppercase tracking-[0.25em] text-muted transition-colors hover:text-text md:inline-flex"
        >
          <span className="grid size-8 place-items-center rounded-full border border-line-strong">
            <ArrowDown aria-hidden className="size-3.5" />
          </span>
          Scroll to explore
        </motion.a>
      </Container>
    </section>
  );
}
