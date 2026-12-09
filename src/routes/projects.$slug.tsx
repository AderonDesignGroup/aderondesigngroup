import { useMemo, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/CtaBand";
import { DrawingGallery } from "@/components/site/DrawingViewer";
import { ProjectCard } from "@/components/site/ProjectCard";
import { getProject, projects } from "@/lib/projects";
import { OG_IMAGE, SITE_ORIGIN } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Project | ADERON Design Group" }, { name: "robots", content: "noindex" }] };
    const p = loaderData.project;
    const title = `${p.title} | ADERON Design Group`;
    return {
      meta: [
        { title },
        { name: "description", content: p.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: p.summary },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `${SITE_ORIGIN}/projects/${params.slug}` },
        { property: "og:image", content: OG_IMAGE },
        { name: "twitter:image", content: OG_IMAGE },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `${SITE_ORIGIN}/projects/${params.slug}` }],
    };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { project } = Route.useLoaderData();
  const groups = useMemo(() => {
    const g = Array.from(new Set(project.drawings.map((d) => d.group).filter(Boolean))) as string[];
    return g.length > 1 ? ["All sheets", ...g] : [];
  }, [project]);
  const [tab, setTab] = useState("All sheets");
  const shown = tab === "All sheets" ? project.drawings : project.drawings.filter((d) => d.group === tab);

  const related = projects
    .filter((p) => p.slug !== project.slug)
    .map((p) => ({
      p,
      score:
        p.disciplines.filter((d) => project.disciplines.includes(d)).length +
        p.sectors.filter((s) => project.sectors.includes(s)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.p);

  return (
    <>
      <section className="relative isolate overflow-hidden surface-ink">
        <div className="absolute inset-0 -z-10 blueprint-grid-ink" />
        <div className="container-site grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_1.15fr] lg:py-20">
          <div className="animate-reveal">
            <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink-foreground">
              <ArrowLeft className="h-4 w-4" /> All projects
            </Link>
            <p className="eyebrow mt-8 text-royal-bright">{project.category}</p>
            <h1 className="mt-4 text-3xl font-bold leading-[1.1] text-ink-foreground sm:text-5xl">{project.title}</h1>
            {project.location && <p className="mt-3 font-mono text-sm text-ink-muted">{project.location}</p>}
            <p className="mt-6 max-w-xl text-ink-muted">{project.summary}</p>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {[...project.sectors, ...project.disciplines].map((t) => (
                <span key={t} className="rounded-sm border border-ink-border px-2.5 py-1 text-xs text-ink-foreground">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="corner-marks bg-background p-3 sm:p-5">
            <img
              src={project.cover.src}
              alt={project.cover.alt}
              width={project.cover.w}
              height={project.cover.h}
              className="mx-auto max-h-[26rem] w-full object-contain"
            />
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
          <div className="min-w-0 space-y-14">
            <div className="border-l-2 border-royal bg-paper p-6 sm:p-7">
              <p className="eyebrow text-royal">Project objective</p>
              <p className="mt-3 text-lg leading-relaxed text-foreground">{project.objective}</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Project overview</h2>
              <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
                {project.overview.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="text-xl font-bold text-foreground">Documentation scope</h2>
                <ul className="mt-4 space-y-3">
                  {project.scope.map((s) => (
                    <li key={s} className="flex gap-3 text-sm text-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-royal" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">Key deliverables</h2>
                <ul className="mt-4 space-y-3">
                  {project.deliverables.map((s) => (
                    <li key={s} className="flex gap-3 text-sm text-foreground">
                      <FileText className="mt-0.5 h-4 w-4 shrink-0 text-royal" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <div className="flex flex-col gap-4 border-b border-border pb-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Selected drawings</h2>
                  <p className="mt-1 text-sm text-muted-foreground">Select any sheet to open the fullscreen viewer.</p>
                </div>
                {groups.length > 0 && (
                  <div role="tablist" aria-label="Drawing groups" className="flex flex-wrap gap-1.5">
                    {groups.map((g) => (
                      <button
                        key={g}
                        role="tab"
                        type="button"
                        aria-selected={tab === g}
                        onClick={() => setTab(g)}
                        className={cn(
                          "h-9 rounded-sm border px-3 text-sm font-medium transition-colors",
                          tab === g
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border text-foreground hover:border-royal hover:text-royal",
                        )}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="mt-6">
                <DrawingGallery key={tab} drawings={shown} projectTitle={project.title} />
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                Showing {project.drawings.length} of {project.packageSheets} sheets in the original package. Shown for
                portfolio purposes only — not for construction.
              </p>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="border border-border bg-paper">
              <h2 className="border-b border-border px-5 py-4 eyebrow text-royal">Project data</h2>
              <dl className="divide-y divide-border">
                {project.facts.map((f) => (
                  <div key={f.label} className="px-5 py-3.5">
                    <dt className="text-xs text-muted-foreground">{f.label}</dt>
                    <dd className="mt-0.5 text-sm font-semibold text-foreground">{f.value}</dd>
                  </div>
                ))}
                <div className="px-5 py-3.5">
                  <dt className="text-xs text-muted-foreground">Sheets in original package</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-foreground">{project.packageSheets}</dd>
                </div>
                <div className="px-5 py-3.5">
                  <dt className="text-xs text-muted-foreground">Sheets displayed</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-foreground">{project.drawings.length}</dd>
                </div>
                {project.calcPages ? (
                  <div className="px-5 py-3.5">
                    <dt className="text-xs text-muted-foreground">Supporting calculations</dt>
                    <dd className="mt-0.5 text-sm font-semibold text-foreground">{project.calcPages} pages (not displayed)</dd>
                  </div>
                ) : null}
                <div className="px-5 py-3.5">
                  <dt className="text-xs text-muted-foreground">Disciplines</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-foreground">{project.disciplines.join(", ")}</dd>
                </div>
              </dl>
              <div className="border-t border-border p-5">
                <Button asChild className="w-full">
                  <Link to="/contact">
                    Request a Similar Project <ArrowRight />
                  </Link>
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-y surface-paper">
        <div className="container-site">
          <h2 className="text-3xl font-bold text-foreground">Related projects</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Planning something similar?" button="Request a Similar Project" />
    </>
  );
}
