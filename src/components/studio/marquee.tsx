const words = ["Brand identity", "Social media", "Packaging", "Campaigns", "Reels", "Posters", "Websites", "Art direction"];

/** A slow running strip of what the studio makes. Stops for reduced motion. */
export function StudioMarquee() {
  const row = [...words, ...words];
  return (
    <div className="mt-6 overflow-hidden border-y border-border py-5" aria-label="What we make">
      <div className="marquee flex w-max gap-10">
        {row.map((w, i) => (
          <span key={i} aria-hidden={i >= words.length} className="flex items-center gap-10 whitespace-nowrap text-2xl font-bold uppercase tracking-[-0.02em] text-foreground sm:text-3xl">
            {w}
            <span className="text-[var(--pop)]" aria-hidden="true">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
