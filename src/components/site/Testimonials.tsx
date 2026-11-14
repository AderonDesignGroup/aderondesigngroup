import { Info, Quote } from "lucide-react";
import { SAMPLE_LABEL, TESTIMONIALS_ARE_SAMPLES, type Testimonial } from "@/lib/testimonials";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SampleNotice({ className }: { className?: string }) {
  if (!TESTIMONIALS_ARE_SAMPLES) return null;
  return (
    <div className={cn("flex items-start gap-3 border border-royal/30 bg-secondary px-4 py-3 text-sm", className)}>
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-royal" aria-hidden="true" />
      <p className="text-muted-foreground">
        <strong className="font-semibold text-foreground">{SAMPLE_LABEL}.</strong> The names and quotes below are
        invented examples that show how client feedback will appear. They are not reviews from actual clients.
      </p>
    </div>
  );
}

export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="group relative flex h-full flex-col border border-border bg-card p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-royal/40 hover:shadow-lift sm:p-8">
      <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-royal transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
      <div className="flex items-start justify-between gap-4">
        <Quote className="h-8 w-8 -scale-x-100 fill-royal/10 text-royal" aria-hidden="true" />
        {TESTIMONIALS_ARE_SAMPLES && (
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground">Sample</span>
        )}
      </div>
      <blockquote className="mt-5 flex-1 text-[0.98rem] leading-relaxed text-foreground">“{t.quote}”</blockquote>
      <figcaption className="mt-7 border-t border-border pt-5">
        <p className="font-bold text-foreground">{t.name}</p>
        <p className="mt-0.5 text-sm text-muted-foreground">{t.clientType}</p>
        <p className="mt-2 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-royal">{t.project}</p>
      </figcaption>
    </figure>
  );
}

export function TestimonialGrid({ items }: { items: Testimonial[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((t, i) => (
        <Reveal key={t.name} delay={(i % 3) * 80}>
          <TestimonialCard t={t} />
        </Reveal>
      ))}
    </div>
  );
}
