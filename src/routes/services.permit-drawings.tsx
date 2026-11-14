import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight, Check } from "lucide-react";
import archImg from "@/assets/service-architectural.jpg";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/CtaBand";
import { FaqList } from "@/components/site/FaqList";
import { LicensedReview } from "@/components/site/LicensedReview";
import { PageHero } from "@/components/site/PageHero";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { getProject } from "@/lib/projects";
import { pageMeta } from "@/lib/site";

export const Route = createFileRoute("/services/permit-drawings")({
  head: () =>
    pageMeta({
      title: "Permit Drawing & Documentation Support",
      description:
        "Permit drawing preparation, engineering documentation, plan revisions and plan-review comment responses for residential and commercial building permit applications.",
      path: "/services/permit-drawings",
    }),
  component: PermitPage,
});

const offerings = [
  { t: "Permit drawing preparation", d: "Architectural and structural sheets organized the way plan reviewers expect to see them." },
  { t: "Engineering documentation", d: "Framing, foundation, connection and MEP documentation scoped to the permit's requirements." },
  { t: "Plan revisions", d: "Updates to existing drawings when the design, site or code requirements change." },
  { t: "Drawing coordination", d: "Architectural, structural and MEP sheets checked so they tell one consistent story." },
  { t: "Plan-review comment responses", d: "Revised sheets and response notes addressing reviewer comments within the agreed scope." },
  { t: "Architectural & structural drafting", d: "CAD drafting from sketches, markups or legacy drawings." },
  { t: "MEP drawing coordination", d: "Mechanical, electrical and plumbing layouts coordinated with the rest of the set." },
];

const faqs = [
  {
    q: "Can you guarantee my permit will be approved?",
    a: "No. Permit approvals are decided solely by the reviewing jurisdiction. We prepare clear, organized documents and can respond to plan-review comments within the agreed scope, but we cannot guarantee an outcome.",
  },
  {
    q: "Are you affiliated with any city or permitting portal?",
    a: "No. ADERON Design Group is an independent design firm. We are not affiliated with any government agency, municipality or permitting software provider. Clients remain responsible for their own permit applications.",
  },
  {
    q: "I've received plan-review comments. Can you help?",
    a: "Yes. Send us the comment letter and the current drawings. We'll review what's needed and quote the revisions.",
  },
  {
    q: "Will my drawings need an engineer's stamp?",
    a: "That depends on your jurisdiction and scope. Where a seal is required, it is provided only by a professional licensed in that state and engaged for the project.",
  },
];

const relatedSlugs = ["two-story-single-family-permit-set", "freestanding-steel-carport", "load-bearing-wall-modification"];

function PermitPage() {
  const related = relatedSlugs.flatMap((slug) => {
    const p = getProject(slug);
    return p ? [p] : [];
  });
  return (
    <>
      <PageHero
        eyebrow="Service P — Permit support"
        title="Permit Drawing & Documentation Support"
        intro="Many clients come to us partway through a municipal permit process — they need drawings prepared, revised or coordinated so they can move forward with their application."
        image={archImg}
        imageAlt="Architectural drawings on a desk"
        crumbs={[{ label: "Services", to: "/services" }, { label: "Permit Drawing Support" }]}
      >
        <Button asChild variant="hero" size="lg">
          <Link to="/contact">
            Request a Quote <ArrowRight />
          </Link>
        </Button>
      </PageHero>

      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="What we help with"
              title="Documents that are ready for plan review."
              intro="Building departments across the country use online portals to accept applications, drawings and revisions. Whatever portal your jurisdiction uses, the quality and organization of the drawings matter."
            />
            <p className="mt-8 flex gap-3 border-l-2 border-royal bg-paper p-4 text-sm leading-relaxed text-muted-foreground">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-royal" aria-hidden="true" />
              ADERON Design Group is independent and is not affiliated with any government agency, city or permitting
              software provider. We do not submit applications on your behalf unless agreed in writing, and we do not
              guarantee permit approval.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {offerings.map((o, i) => (
              <Reveal as="li" key={o.t} delay={i * 50} className="border border-border p-6">
                <Check className="h-5 w-5 text-royal" aria-hidden="true" />
                <h3 className="mt-4 font-bold text-foreground">{o.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{o.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y surface-ink relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 blueprint-grid-ink" />
        <div className="container-site">
          <SectionHeading
            tone="dark"
            eyebrow="Licensed review & stamping"
            title="When your permit set needs a seal."
            intro="Requirements differ by state and jurisdiction. We confirm what applies to your project before work begins."
          />
          <LicensedReview tone="dark" className="mt-10" />
        </div>
      </section>

      <section className="section-y surface-paper">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="Related work" title="Permit drawing examples" />
            <Button asChild variant="outline">
              <Link to="/projects">All projects</Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <SectionHeading eyebrow="FAQ" title="Permit documentation questions" />
          <FaqList items={faqs} />
        </div>
      </section>

      <CtaBand
        title="Working through a permit application?"
        text="Upload your current drawings or plan-review comments and tell us what you need. We'll scope the work and send a quotation."
        button="Request a Quote"
      />
    </>
  );
}
