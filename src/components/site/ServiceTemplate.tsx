import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/projects";
import type { Service } from "@/lib/services";
import { CtaBand } from "./CtaBand";
import { FaqList } from "./FaqList";
import { LicensedReview } from "./LicensedReview";
import { PageHero } from "./PageHero";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function ServiceTemplate({ service }: { service: Service }) {
  const related = service.related
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <PageHero
        eyebrow={`Service ${service.code} — ${service.title}`}
        title={service.title}
        intro={service.short}
        image={service.image}
        imageAlt={service.imageAlt}
        crumbs={[{ label: "Services", to: "/services" }, { label: service.title }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="hero" size="lg">
            <Link to="/contact">
              Request a Quote <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="heroOutline" size="lg">
            <Link to="/projects">See our projects</Link>
          </Button>
        </div>
      </PageHero>

      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Overview" title={`How we approach ${service.title.toLowerCase()}`} />
            <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {service.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {service.note && (
              <p className="mt-8 flex gap-3 border-l-2 border-royal bg-paper p-4 text-sm leading-relaxed text-muted-foreground">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-royal" aria-hidden="true" />
                {service.note}
              </p>
            )}
          </Reveal>
          <Reveal delay={120}>
            <div className="border border-border bg-paper p-6 sm:p-8">
              <h3 className="eyebrow text-royal">Typical project types</h3>
              <ul className="mt-5 grid gap-3">
                {service.projectTypes.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-[0.95rem] text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-royal" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y surface-paper blueprint-grid">
        <div className="container-site">
          <SectionHeading eyebrow="What's included" title="Services in detail" />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {service.groups.map((g, gi) => (
              <Reveal key={g.title} delay={gi * 80} className="border border-border bg-card p-6 shadow-card sm:p-7">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <h3 className="text-lg font-bold text-foreground">{g.title}</h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    {service.code}-{String(gi + 1).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-5 space-y-5">
                  {g.items.map((i) => (
                    <li key={i.name}>
                      <p className="font-semibold text-foreground">{i.name}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{i.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Example deliverables"
              title="What a typical drawing set contains"
              intro="Every package is scoped to the project. These are sheets commonly included — your quotation lists exactly what you'll receive."
            />
          </div>
          <ol className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
            {service.deliverables.map((d, i) => (
              <li key={d} className="flex items-center gap-4 bg-card p-5">
                <span className="font-mono text-xs text-royal">
                  {service.code}
                  {String(i).padStart(1, "0")}
                </span>
                <span className="text-sm font-medium text-foreground">{d}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y surface-ink relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 blueprint-grid-ink" />
        <div className="container-site">
          <SectionHeading
            tone="dark"
            eyebrow="Licensed review & stamping"
            title="When your drawings need a seal."
            intro="Requirements differ by state and jurisdiction. We confirm what applies to your project before work begins."
          />
          <LicensedReview tone="dark" className="mt-10" />
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-y surface-paper">
          <div className="container-site">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading eyebrow="Related work" title="Projects from our portfolio" />
              <Button asChild variant="outline">
                <Link to="/projects">All projects</Link>
              </Button>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.slice(0, 3).map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <SectionHeading eyebrow="FAQ" title={`${service.title} questions`} />
          <FaqList items={service.faqs} />
        </div>
      </section>

      <CtaBand
        title={`Need ${service.title.toLowerCase()} drawings?`}
        text="Tell us about your project and upload any existing drawings. We'll review the scope and send next steps and a quotation."
        button="Request a Quote"
      />
    </>
  );
}
