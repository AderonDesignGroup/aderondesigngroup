import { FileCheck2, MapPinned, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    icon: MapPinned,
    title: "We check what your jurisdiction requires",
    text: "During project assessment we confirm, from your local requirements and scope, whether sealed or stamped drawings are needed.",
  },
  {
    icon: ShieldCheck,
    title: "Sealing is arranged per project",
    text: "Where a seal is required, the work is reviewed and sealed only by a professional licensed in the project's state and engaged for that project. Your quotation states how this will be handled.",
  },
  {
    icon: FileCheck2,
    title: "No overstated claims",
    text: "We do not claim licensure in every state and cannot promise permit approval — approvals are decided by the reviewing jurisdiction.",
  },
];

export function LicensedReview({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const dark = tone === "dark";
  return (
    <div className={cn("grid gap-px overflow-hidden border md:grid-cols-3", dark ? "border-ink-border bg-ink-border" : "border-border bg-border", className)}>
      {steps.map(({ icon: Icon, title, text }) => (
        <div key={title} className={cn("p-6 sm:p-7", dark ? "bg-ink" : "bg-card")}>
          <Icon className={cn("h-6 w-6", dark ? "text-royal-bright" : "text-royal")} aria-hidden="true" />
          <h3 className={cn("mt-4 font-bold", dark ? "text-ink-foreground" : "text-foreground")}>{title}</h3>
          <p className={cn("mt-2 text-sm leading-relaxed", dark ? "text-ink-muted" : "text-muted-foreground")}>{text}</p>
        </div>
      ))}
    </div>
  );
}
