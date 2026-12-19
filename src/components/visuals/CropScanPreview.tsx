/*
  Stylised concept illustration for Crop Doctor AI: a leaf being scanned
  next to a chat bubble. It is a concept, not a working screenshot.
*/
export function CropScanPreview() {
  return (
    <div aria-hidden className="relative h-full w-full p-6 sm:p-8">
      <div className="grid-bg absolute inset-0 opacity-60" />
      <div className="relative mx-auto flex h-full max-w-md items-center gap-4">
        {/* Scanner frame */}
        <div className="relative aspect-[3/4] w-1/2 overflow-hidden rounded-2xl border border-line-strong bg-ink/80 shadow-2xl shadow-black/60">
          <svg viewBox="0 0 100 130" className="absolute inset-0 h-full w-full p-5">
            <path
              d="M50 118 C50 118 14 92 18 52 C21 24 44 10 50 8 C56 10 79 24 82 52 C86 92 50 118 50 118 Z"
              fill="rgba(95,211,160,0.12)"
              stroke="var(--field)"
              strokeWidth="1"
            />
            <path d="M50 118 L50 14" stroke="var(--field)" strokeWidth="0.8" opacity="0.6" />
            {[30, 45, 60, 75, 90].map((y, i) => (
              <g key={y} stroke="var(--field)" strokeWidth="0.6" opacity="0.45">
                <path d={`M50 ${y} Q ${36 - i} ${y - 8} ${26 + i * 1.5} ${y - 14}`} fill="none" />
                <path d={`M50 ${y} Q ${64 + i} ${y - 8} ${74 - i * 1.5} ${y - 14}`} fill="none" />
              </g>
            ))}
            <circle cx="36" cy="66" r="5" fill="var(--amber)" opacity="0.55" />
            <circle cx="62" cy="48" r="3.5" fill="var(--amber)" opacity="0.45" />
            <circle cx="58" cy="84" r="4" fill="var(--amber)" opacity="0.5" />
          </svg>
          {/* Corner brackets */}
          {["left-2 top-2 border-l border-t", "right-2 top-2 border-r border-t", "left-2 bottom-2 border-l border-b", "right-2 bottom-2 border-r border-b"].map(
            (c) => (
              <span key={c} className={`absolute size-4 rounded-sm border-field ${c}`} />
            ),
          )}
          {/* Moving scan line */}
          <span className="animate-scan absolute inset-x-2 h-px bg-field shadow-[0_0_16px_2px_var(--field)]" />
        </div>

        {/* Conversation */}
        <div className="flex w-1/2 flex-col gap-3">
          <div className="self-end rounded-2xl rounded-br-sm bg-white/[0.06] px-3 py-2 text-xs text-text/80">
            What is wrong with my plant?
          </div>
          <div className="rounded-2xl rounded-bl-sm border border-field/30 bg-field/10 px-3 py-2 text-xs leading-relaxed text-text/90">
            <span className="mb-1 block font-mono text-[9px] uppercase tracking-widest text-field">
              Crop Doctor
            </span>
            Possible leaf disease detected. Here&apos;s what to check next…
          </div>
          <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-widest text-muted">
            <span className="rounded border border-line-strong px-1.5 py-0.5">SO</span>
            <span className="rounded border border-line-strong px-1.5 py-0.5">EN</span>
            Somali-first
          </div>
        </div>
      </div>
      <span className="absolute bottom-3 right-4 font-mono text-[9px] uppercase tracking-widest text-muted/70">
        Concept illustration
      </span>
    </div>
  );
}
