import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, FileCheck2 } from "lucide-react";
import structuralImg from "@/assets/service-structural.jpg";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { services } from "@/lib/services";
import { SITE, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/services/")({
  head: () =>
    pageMeta({
      title: "Engineering & Design Services",
      description:
        "Architectural design, civil engineering, structural engineering, MEP engineering and permit drawing support from ADERON Design Group.",
      path: "/services",
    }),
  component: ServicesPage,
});

const clientTypes = [
  "Homeowners",
  "General contractors",
  "Home builders",
  "Architects",
  "Engineers",
  "Property developers",
  "Real estate investors",
  "Remodeling contractors",
  "Commercial property owners",
];

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Coordinated design & engineering documentation."
        intro="Architectural, civil, structural and MEP services — available individually or as one coordinated drawing package."
        image={structuralImg}
        imageAlt="Structural steel frame under construction"
        crumbs={[{ label: "Services" }]}
      />

      <section className="section-y">
        <div className="container-site space-y-6">
          {services.map((s, i) => (
            <Reveal key={s.slug}>
              <article className="group grid overflow-hidden border border-border bg-card transition-shadow hover:shadow-lift md:grid-cols-[1fr_1.25fr]">
                <div className={`relative aspect-[16/10] overflow-hidden md:aspect-auto ${i % 2 ? "md:order-2" : ""}`}>
                  <img
                    src={s.image}
                    alt={s.imageAlt}
                    width={1280}
                    height={960}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col p-7 sm:p-10">
                  <span className="font-mono text-xs text-royal">SERVICE {s.code}</span>
                  <h2 className="mt-3 text-2xl font-bold text-foreground sm:text-3xl">{s.title}</h2>
                  <p className="mt-4 text-muted-foreground">{s.short}</p>
                  <ul className="mt-6 grid gap-x-6 gap-y-2 text-sm text-foreground sm:grid-cols-2">
                    {s.groups
                      .flatMap((g) => g.items)
                      .slice(0, 8)
                      .map((it) => (
                        <li key={it.name} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-3 shrink-0 bg-royal" aria-hidden="true" />
                          {it.name}
                        </li>
                      ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button asChild>
                      <Link to={s.path}>
                        View {s.title} <ArrowUpRight />
                      </Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link to="/contact">Request a Quote</Link>
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal>
            <article className="grid items-center gap-8 border border-royal bg-paper p-7 sm:p-10 md:grid-cols-[auto_1fr_auto]">
              <FileCheck2 className="h-10 w-10 text-royal" aria-hidden="true" />
              <div>
                <span className="font-mono text-xs text-royal">SERVICE P</span>
                <h2 className="mt-2 text-2xl font-bold text-foreground">Permit Drawing &amp; Documentation Support</h2>
                <p className="mt-2 text-muted-foreground">
                  Drawing preparation, plan revisions and plan-review comment responses for clients navigating municipal
                  permit processes.
                </p>
              </div>
              <Button asChild variant="accent">
                <Link to="/services/permit-drawings">
                  Learn more <ArrowRight />
                </Link>
              </Button>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="section-y surface-paper blueprint-grid">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Who we serve"
            title="Built for the people who build."
            intro={`${SITE.serviceArea} ${SITE.licensingNote}`}
          />
          <ul className="grid grid-cols-1 gap-px self-start overflow-hidden border border-border bg-border sm:grid-cols-3">
            {clientTypes.map((c) => (
              <li key={c} className="bg-card px-5 py-4 text-sm font-medium text-foreground">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
