import { cn } from "@/lib/utils";

export function IllustrativeBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border border-border bg-background/95 px-2 py-0.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground",
        className,
      )}
      title="Illustrative profile — portrait and identity pending approval"
    >
      Illustrative profile
    </span>
  );
}
