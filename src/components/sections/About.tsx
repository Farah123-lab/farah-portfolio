import { about } from "@/data/journey";
import { Container } from "@/components/ui/Container";
import { Placeholder } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollRevealText } from "@/components/ui/ScrollRevealText";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-28 md:py-40">
      <Container>
        <Reveal>
          <p className="mb-10 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-muted">
            <span className="text-amber">01</span>
            <span className="h-px w-10 bg-line-strong" aria-hidden />
            <span id="about-title">About me</span>
          </p>
        </Reveal>

        <ScrollRevealText
          text={about.statement}
          className="max-w-5xl text-3xl font-medium leading-[1.2] tracking-tight text-balance sm:text-4xl md:text-5xl"
        />

        <div className="mt-20 grid gap-12 md:grid-cols-12">
          {/* Story */}
          <div className="space-y-6 text-lg leading-relaxed text-muted md:col-span-7">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>

          {/* Quick facts */}
          <Reveal delay={0.1} className="md:col-span-4 md:col-start-9">
            <dl className="divide-y divide-line rounded-2xl border border-line bg-ink-2/60">
              {about.facts.map((fact) => (
                <div key={fact.label} className="flex items-center justify-between gap-4 px-5 py-4">
                  <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">
                    {fact.label}
                  </dt>
                  <dd className="text-right text-sm">{fact.value ?? <Placeholder />}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Principles */}
        <ul className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {about.principles.map((p, i) => (
            <li key={p.title} className="group bg-ink p-8 transition-colors duration-500 hover:bg-ink-2">
              <Reveal delay={i * 0.08}>
                <span className="font-mono text-xs text-amber">0{i + 1}</span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
