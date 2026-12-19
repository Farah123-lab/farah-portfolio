const items = [
  "Software Engineering",
  "Artificial Intelligence",
  "AgriTech",
  "Somali-language Tech",
  "Real-world Problems",
];

/* Slow-moving ribbon of focus areas between the hero and About. */
export function Marquee() {
  const row = [...items, ...items];
  return (
    <div
      aria-hidden
      className="relative overflow-hidden border-y border-line bg-ink-2 py-5 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
    >
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {[...row, ...row].map((item, i) => (
          <span key={i} className="flex items-center gap-10 text-2xl font-medium tracking-tight text-text/80">
            {item}
            <span className="font-serif text-3xl italic text-amber">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
