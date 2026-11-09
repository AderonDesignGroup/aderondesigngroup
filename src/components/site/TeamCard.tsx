import type { TeamMember } from "@/lib/team";
import { IllustrativeBadge } from "./IllustrativeBadge";

export function TeamCard({ member, compact = false }: { member: TeamMember; compact?: boolean }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        <img
          src={member.photo}
          alt={`Portrait of ${member.name}, ${member.role}`}
          width={800}
          height={1000}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-3 left-3 bg-ink px-2 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink-foreground">
          {member.discipline}
        </span>
        {member.illustrative && <IllustrativeBadge className="absolute right-3 top-3" />}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-foreground">{member.name}</h3>
        <p className="mt-0.5 text-sm font-medium text-royal">{member.role}</p>
        {!compact && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>}
      </div>
    </article>
  );
}
