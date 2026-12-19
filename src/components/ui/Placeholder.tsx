/* Marks information that has not been confirmed yet. */
export function Placeholder({ children = "To be confirmed" }: { children?: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md border border-dashed border-line-strong px-2 py-0.5 font-mono text-xs text-muted">
      {children}
    </span>
  );
}
