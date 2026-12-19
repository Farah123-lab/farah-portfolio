"use client";

import { useRef } from "react";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/data/projects";
import { Placeholder } from "@/components/ui/Placeholder";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { PriceBoardPreview } from "@/components/visuals/PriceBoardPreview";
import { CropScanPreview } from "@/components/visuals/CropScanPreview";

const previews = {
  "price-board": PriceBoardPreview,
  "crop-scan": CropScanPreview,
};

function ProjectLink({ href, label, icon }: { href: string | null; label: string; icon: React.ReactNode }) {
  if (!href) {
    return (
      <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-line-strong px-4 py-2 text-sm text-muted">
        {icon}
        {label}: coming soon
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm transition-colors hover:border-amber hover:text-amber"
    >
      {icon}
      {label}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export function ProjectCard({ project, reverse = false }: { project: Project; reverse?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const Preview = previews[project.preview];
  const glow = project.accent === "amber" ? "242,169,59" : "95,211,160";

  // Spotlight that follows the mouse across the card
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <article
      ref={ref}
      onPointerMove={onMove}
      aria-labelledby={`${project.slug}-title`}
      className="group relative overflow-hidden rounded-3xl border border-line bg-ink-2/70 transition-colors duration-500 hover:border-line-strong"
      style={{ "--glow": glow } as React.CSSProperties}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(600px circle at var(--mx, 50%) var(--my, 50%), rgba(var(--glow), 0.10), transparent 40%)",
        }}
      />

      <div className={`relative grid lg:grid-cols-2 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
        {/* Visual preview */}
        <div className="relative min-h-[320px] border-b border-line bg-ink/50 sm:min-h-[400px] lg:border-b-0 lg:border-r">
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.02]">
            <Preview />
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col p-7 sm:p-10">
          <div className="flex items-start justify-between gap-4">
            <span className="font-serif text-6xl italic leading-none text-white/10 transition-colors duration-500 group-hover:text-amber/40">
              {project.index}
            </span>
            <StatusBadge status={project.status} />
          </div>

          <h3 id={`${project.slug}-title`} className="mt-8 text-3xl font-semibold tracking-tight sm:text-4xl">
            {project.name}
          </h3>
          <p className="mt-3 text-lg text-text/80">{project.tagline}</p>

          <dl className="mt-8 space-y-6 text-[15px] leading-relaxed">
            <div>
              <dt className="mb-1.5 font-mono text-[11px] uppercase tracking-widest text-amber">The problem</dt>
              <dd className="text-muted">{project.problem}</dd>
            </div>
            <div>
              <dt className="mb-1.5 font-mono text-[11px] uppercase tracking-widest text-amber">
                {project.status === "Concept" ? "Proposed solution" : "The solution"}
              </dt>
              <dd className="text-muted">{project.solution}</dd>
            </div>
            <div>
              <dt className="mb-1.5 font-mono text-[11px] uppercase tracking-widest text-amber">My role</dt>
              <dd className="text-muted">{project.contribution ?? <Placeholder />}</dd>
            </div>
            {/* Shown only when technologies are listed in src/data/projects.ts */}
            {project.tech.length > 0 && (
              <div>
                <dt className="mb-2 font-mono text-[11px] uppercase tracking-widest text-amber">Technologies</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <li key={t} className="rounded-full border border-line-strong px-3 py-1 text-xs">
                        {t}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
          </dl>

          <div className="mt-auto flex flex-wrap gap-3 pt-10">
            {/* The code button appears once a public GitHub link is added */}
            {(project.github || !project.demo) && (
              <ProjectLink href={project.github} label="Code" icon={<GithubIcon />} />
            )}
            <ProjectLink href={project.demo} label="Live demo" icon={<ExternalLink aria-hidden className="size-4" />} />
          </div>
        </div>
      </div>
    </article>
  );
}
