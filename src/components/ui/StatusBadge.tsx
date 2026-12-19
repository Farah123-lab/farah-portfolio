import type { ProjectStatus } from "@/data/projects";

const colors: Record<ProjectStatus, string> = {
  Concept: "text-muted bg-muted",
  "In development": "text-amber bg-amber",
  Live: "text-field bg-field",
};

/* Small pill that shows a project's status with a pulsing dot. */
export function StatusBadge({ status }: { status: ProjectStatus }) {
  const [textColor, dotColor] = colors[status].split(" ");
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-line-strong bg-ink/60 px-3 py-1 font-mono text-[11px] uppercase tracking-widest backdrop-blur ${textColor}`}
    >
      <span className={`animate-pulse-dot size-1.5 rounded-full ${dotColor}`} aria-hidden />
      <span className="sr-only">Status: </span>
      {status}
    </span>
  );
}
