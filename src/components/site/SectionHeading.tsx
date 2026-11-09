import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <div className={cn("mb-4 flex items-center gap-3", align === "center" && "justify-center")}>
          <span className={cn("dim-line w-10", dark ? "text-royal-bright" : "text-royal")} />
          <span className={cn("eyebrow", dark ? "text-royal-bright" : "text-royal")}>{eyebrow}</span>
        </div>
      )}
      <h2
        className={cn(
          "text-3xl font-bold leading-[1.1] sm:text-4xl lg:text-[2.75rem]",
          dark ? "text-ink-foreground" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", dark ? "text-ink-muted" : "text-muted-foreground")}>
          {intro}
        </p>
      )}
    </div>
  );
}
