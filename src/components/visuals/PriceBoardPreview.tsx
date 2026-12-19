/*
  Stylised illustration of a crop-price board for Sicirka Suuqa.
  It is NOT real data or a screenshot. Replace with a real screenshot
  later by swapping this component for an <Image>.
*/
const rows = [
  { crop: "Maize", trend: "up", bar: 72 },
  { crop: "Sorghum", trend: "down", bar: 48 },
  { crop: "Sesame", trend: "up", bar: 88 },
  { crop: "Cowpea", trend: "flat", bar: 60 },
];

const trendStyle = {
  up: { icon: "▲", color: "text-field" },
  down: { icon: "▼", color: "text-amber" },
  flat: { icon: "■", color: "text-muted" },
} as const;

export function PriceBoardPreview() {
  return (
    <div aria-hidden className="relative flex h-full w-full items-center p-6 sm:p-8">
      <div className="grid-bg absolute inset-0 opacity-60" />
      <div className="relative mx-auto flex w-full max-w-md flex-col rounded-xl border border-line-strong bg-ink/80 shadow-2xl shadow-black/60 backdrop-blur">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-white/10" />
            <span className="size-2.5 rounded-full bg-white/10" />
            <span className="size-2.5 rounded-full bg-white/10" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
            Sicirka Suuqa
          </span>
        </div>

        <div className="space-y-1 p-4">
          <div className="mb-3 flex justify-between font-mono text-[10px] uppercase tracking-widest text-muted">
            <span>Crop</span>
            <span>Verified price</span>
          </div>
          {rows.map((r, i) => {
            const t = trendStyle[r.trend as keyof typeof trendStyle];
            return (
              <div
                key={r.crop}
                className="flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors group-hover:bg-white/[0.02]"
              >
                <span className="w-20 text-sm">{r.crop}</span>
                <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/5">
                  <span
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-amber/40 to-amber transition-all duration-1000 ease-out group-hover:brightness-125"
                    style={{ width: `${r.bar}%`, transitionDelay: `${i * 80}ms` }}
                  />
                </span>
                <span className={`w-4 text-center text-[10px] ${t.color}`}>{t.icon}</span>
              </div>
            );
          })}
        </div>

        <svg viewBox="0 0 300 60" className="h-16 w-full px-4 pb-4" preserveAspectRatio="none">
          <defs>
            <linearGradient id="spark" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--amber)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--amber)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,45 C30,40 45,22 75,28 S120,48 150,30 S210,8 240,18 S280,12 300,6 L300,60 L0,60 Z"
            fill="url(#spark)"
          />
          <path
            d="M0,45 C30,40 45,22 75,28 S120,48 150,30 S210,8 240,18 S280,12 300,6"
            fill="none"
            stroke="var(--amber)"
            strokeWidth="1.5"
          />
        </svg>
      </div>
      <span className="absolute bottom-3 right-4 font-mono text-[9px] uppercase tracking-widest text-muted/70">
        Illustration · not real data
      </span>
    </div>
  );
}
