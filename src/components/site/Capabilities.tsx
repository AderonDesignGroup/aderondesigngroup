import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { capabilities } from "@/lib/team";
import { founder } from "@/lib/team";
import { Logo } from "./Logo";
import { Reveal } from "./Reveal";

export function CapabilityGrid({ limit }: { limit?: number }) {
  const list = limit ? capabilities.slice(0, limit) : capabilities;
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((c, i) => (
        <Reveal key={c.title} delay={(i % 4) * 70}>
          <Link
            to={c.to}
            className="group flex h-full flex-col border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
          >
            <div className="aspect-[3/2] overflow-hidden border-b border-border bg-background">
              <img
                src={c.image}
                alt={c.imageAlt}
                loading="lazy"
                width={600}
                height={400}
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <c.icon className="h-6 w-6 text-royal" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-foreground">{c.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
              <ul className="mt-4 space-y-1 border-t border-border pt-4 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-muted-foreground">
                {c.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-royal">
                Learn more <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

/** Founder visual: Tommy's approved photograph when supplied, otherwise the official logo. */
export function FounderVisual({ className }: { className?: string }) {
  if (founder.photo) {
    return (
      <img
        src={founder.photo}
        alt={`${founder.name}, ${founder.role}`}
        width={800}
        height={1000}
        className={`aspect-[4/5] w-full object-cover object-top ${className ?? ""}`}
      />
    );
  }
  return (
    <div className={`grid aspect-[4/5] w-full place-items-center border border-border bg-paper blueprint-grid p-10 ${className ?? ""}`}>
      <Logo className="h-auto w-full max-w-xs" />
    </div>
  );
}

export const companyValues: [string, string][] = [
  ["Technical coordination", "Architectural, structural, civil and MEP sheets are developed together and checked against each other."],
  ["Project-specific design support", "Every package is scoped to your property, your goals and your jurisdiction — never a generic template."],
  ["Clear communication", "One point of contact, plain-language updates and prompt answers to your questions."],
  ["Drawing documentation", "Dimensions, notes, schedules and details organized so builders and reviewers can follow the intent."],
  ["Organized project delivery", "A written scope, defined deliverables and revision support within the agreed scope."],
  ["Client collaboration", "We review your sketches, photos and comments at each stage so the drawings reflect your decisions."],
];
