import { US_DOTS } from "@/lib/us-dots";

/** Decorative dot map — illustrates nationwide inquiries, not office locations. */
export function UsCoverageMap({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 599 370" className={className} role="img" aria-label="Map of the United States illustrating nationwide project inquiries">
      {US_DOTS.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={3}
          className={i % 37 === 0 ? "fill-royal-bright" : "fill-ink-foreground/25"}
        />
      ))}
    </svg>
  );
}
