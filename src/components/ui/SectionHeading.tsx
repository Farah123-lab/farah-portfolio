import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  number: string;
  label: string;
  title: React.ReactNode;
  intro?: string;
  id?: string;
};

/* The numbered label + big title used at the top of every section. */
export function SectionHeading({ number, label, title, intro, id }: SectionHeadingProps) {
  return (
    <div className="mb-14 md:mb-20">
      <Reveal>
        <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-muted">
          <span className="text-amber">{number}</span>
          <span className="h-px w-10 bg-line-strong" aria-hidden />
          {label}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id={id}
          className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl md:text-6xl"
        >
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.16}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}

/* Italic serif accent used inside headings. */
export function Accent({ children }: { children: React.ReactNode }) {
  return <span className="font-serif font-normal italic text-amber-soft">{children}</span>;
}
