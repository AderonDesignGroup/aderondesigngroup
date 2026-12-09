import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  const tags = [...project.sectors, ...project.disciplines];
  return (
    <article className="group flex h-full flex-col border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        className="relative block aspect-[4/3] overflow-hidden border-b border-border bg-background"
        tabIndex={-1}
        aria-hidden="true"
      >
        <img
          src={project.cover.src}
          alt=""
          width={project.cover.w}
          height={project.cover.h}
          loading="lazy"
          className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 bg-ink px-2 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ink-foreground">
          {project.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <span key={t} className="rounded-sm bg-secondary px-2 py-0.5 text-[0.7rem] font-medium text-secondary-foreground">
              {t}
            </span>
          ))}
        </div>
        <h3 className="mt-4 text-xl font-bold leading-snug text-foreground">{project.title}</h3>
        {project.location && <p className="mt-1 font-mono text-xs text-muted-foreground">{project.location}</p>}
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
        <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-muted-foreground">
          {project.drawings.length} of {project.packageSheets} sheets shown
          {project.calcPages ? ` · ${project.calcPages}-page calculations` : ""}
        </p>
        <Link
          to="/projects/$slug"
          params={{ slug: project.slug }}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-royal"
        >
          View Project
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          <span className="sr-only">: {project.title}</span>
        </Link>
      </div>
    </article>
  );
}
