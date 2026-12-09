import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Layers, FileText, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Reveal } from "@/components/site/Reveal";
import { availableFilters, matchesFilter, projects, sheetTotals, type ProjectFilter } from "@/lib/projects";
import { pageMeta } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/projects/")({
  head: () =>
    pageMeta({
      title: "Projects & Engineering Portfolio",
      description:
        "Architectural, structural, electrical and plumbing drawing packages by ADERON Design Group — permit sets, an ADU, steel carports, solar canopies, decks and pergolas.",
      path: "/projects",
    }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const filters = availableFilters();
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const list = useMemo(() => projects.filter((p) => matchesFilter(p, filter)), [filter]);
  const spotlight = projects[0]!;
  const totals = sheetTotals();

  return (
    <>
      <PageHero
        eyebrow="Projects / Portfolio"
        title="Drawings that show how we work."
        intro="Selected sheets from real drawing packages, grouped by project and filterable by discipline. Only part of each package is displayed."
        crumbs={[{ label: "Projects" }]}
      />

      {/* Stats */}
      <section className="border-b border-border">
        <div className="container-site grid grid-cols-2 divide-x sm:grid-cols-4 divide-border">
          {[
            { icon: Layers, v: projects.length, l: "Projects" },
            { icon: FileText, v: totals.packageSheets, l: "Sheets in original packages" },
            { icon: FileText, v: totals.displayed, l: "Sheets displayed" },
            { icon: MapPin, v: totals.calcPages, l: "Calculation pages (not shown)" },
          ].map(({ icon: Icon, v, l }) => (
            <div key={l} className="flex flex-col items-start gap-1 px-3 py-6 first:pl-0 sm:flex-row sm:items-center sm:gap-4 sm:px-8">
              <Icon className="h-5 w-5 text-royal" aria-hidden="true" />
              <div>
                <p className="font-display text-2xl font-bold text-foreground sm:text-3xl">{v}</p>
                <p className="text-xs text-muted-foreground sm:text-sm">{l}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Spotlight */}
      <section className="section-y surface-paper blueprint-grid">
        <div className="container-site">
          <span className="eyebrow text-royal">Featured project</span>
          <Reveal className="mt-5">
            <article className="group grid overflow-hidden border border-border bg-card shadow-card lg:grid-cols-[1.35fr_1fr]">
              <Link
                to="/projects/$slug"
                params={{ slug: spotlight.slug }}
                className="block bg-background p-4 sm:p-8"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src={spotlight.cover.src}
                  alt=""
                  width={spotlight.cover.w}
                  height={spotlight.cover.h}
                  className="mx-auto max-h-[28rem] w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </Link>
              <div className="flex flex-col border-t border-border p-7 sm:p-10 lg:border-l lg:border-t-0">
                <div className="flex flex-wrap gap-1.5">
                  {[...spotlight.sectors, ...spotlight.disciplines].map((t) => (
                    <span key={t} className="rounded-sm bg-secondary px-2 py-0.5 text-[0.7rem] font-medium text-secondary-foreground">
                      {t}
                    </span>
                  ))}
                </div>
                <h2 className="mt-4 text-2xl font-bold leading-tight text-foreground sm:text-3xl">{spotlight.title}</h2>
                {spotlight.location && <p className="mt-1 font-mono text-xs text-muted-foreground">{spotlight.location}</p>}
                <p className="mt-4 text-muted-foreground">{spotlight.summary}</p>
                <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden border border-border bg-border">
                  {spotlight.facts.map((f) => (
                    <div key={f.label} className="bg-card p-3">
                      <dt className="text-[0.7rem] uppercase tracking-wider text-muted-foreground">{f.label}</dt>
                      <dd className="mt-1 text-sm font-semibold text-foreground">{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <Button asChild className="mt-8 self-start">
                  <Link to="/projects/$slug" params={{ slug: spotlight.slug }}>
                    View Project <ArrowRight />
                  </Link>
                </Button>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Filters + grid */}
      <section className="section-y">
        <div className="container-site">
          <div className="flex flex-col gap-5 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-bold text-foreground">All projects</h2>
              <p className="mt-1 text-sm text-muted-foreground" aria-live="polite">
                Showing {list.length} of {projects.length} projects
              </p>
            </div>
            <div role="toolbar" aria-label="Filter projects" className="-mx-1 flex flex-wrap gap-2">
              {filters.map((f) => {
                const count = projects.filter((p) => matchesFilter(p, f)).length;
                const active = filter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(f)}
                    className={cn(
                      "inline-flex h-10 items-center gap-2 rounded-sm border px-4 text-sm font-medium transition-colors",
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-foreground hover:border-royal hover:text-royal",
                    )}
                  >
                    {f}
                    <span className={cn("font-mono text-xs", active ? "text-primary-foreground/70" : "text-muted-foreground")}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Have a similar project?" button="Request a Quote" />
    </>
  );
}
