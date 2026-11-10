import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, Eye, Target } from "lucide-react";
import collabImg from "@/assets/about-collaboration.jpg";
import siteImg from "@/assets/process-site-review.jpg";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { TeamCard } from "@/components/site/TeamCard";
import { UsCoverageMap } from "@/components/site/UsCoverageMap";
import { SITE, pageMeta } from "@/lib/site";
import { founder, team } from "@/lib/team";

export const Route = createFileRoute("/about")({
  head: () =>
    pageMeta({
      title: "About Us",
      description:
        "ADERON Design Group is a multidisciplinary design firm focused on architectural, civil, structural and MEP documentation and practical, coordinated design solutions.",
      path: "/about",
    }),
  component: AboutPage,
});

const pillars = [
  { icon: Target, t: "Mission", d: "To give every client clear, coordinated and practical design documentation — and a process that's easy to follow from first conversation to final drawings." },
  { icon: Eye, t: "Vision", d: "To be the design partner homeowners, contractors and developers call first because our drawings are dependable and our communication is straightforward." },
  { icon: Compass, t: "Design philosophy", d: "Good design is buildable design. We balance the client's goals with existing conditions, budgets, code requirements and the realities of construction." },
];

const serve = ["Homeowners", "General contractors", "Home builders", "Architects", "Engineers", "Property developers", "Real estate investors", "Remodeling contractors", "Commercial property owners"];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About ADERON"
        title="Thoughtful design, documented with precision."
        intro="ADERON Design Group brings architectural, civil, structural and MEP documentation together under one coordinated team."
        image={collabImg}
        imageAlt="Design team reviewing construction drawings around a table"
        crumbs={[{ label: "About Us" }]}
      />

      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Who we are" title="A multidisciplinary design firm built around coordination." />
          </Reveal>
          <Reveal delay={100} className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              ADERON Design Group prepares architectural, civil, structural and MEP drawings for residential and
              commercial projects. Our work ranges from load-bearing wall removals and decks to steel carports, solar
              parking canopies and multi-story residential buildings.
            </p>
            <p>
              What sets our approach apart is coordination. When the architecture, the structure and the building
              systems are documented by people working from the same set, the drawings agree with each other — and
              fewer problems surface in plan review or in the field.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-y surface-paper blueprint-grid">
        <div className="container-site grid gap-6 md:grid-cols-3">
          {pillars.map(({ icon: Icon, t, d }, i) => (
            <Reveal key={t} delay={i * 90} className="border border-border bg-card p-8 shadow-card">
              <Icon className="h-7 w-7 text-royal" aria-hidden="true" />
              <h2 className="mt-5 text-2xl font-bold text-foreground">{t}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-y">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="corner-marks overflow-hidden">
            <img src={siteImg} alt="Designer and contractor reviewing drawings at a residential framing site" width={1600} height={1008} loading="lazy" className="w-full object-cover" />
          </Reveal>
          <div>
            <SectionHeading eyebrow="Quality-focused approach" title="How we coordinate work." />
            <ul className="mt-8 space-y-6">
              {[
                ["Scope first", "Every project starts with a written scope listing the disciplines and sheets included."],
                ["One shared set", "Architectural, structural, civil and MEP work is developed from a single coordinated drawing set."],
                ["Internal review", "Sheets are checked for consistency, completeness and clarity before they're released."],
                ["Revision support", "We respond to client and plan-review comments within the agreed scope."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-5">
                  <span className="font-mono text-sm text-royal">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-bold text-foreground">{t}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-y surface-paper">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <SectionHeading eyebrow="Who we serve" title="Clients across the building industry." />
          <ul className="flex flex-wrap gap-2 self-start">
            {serve.map((s) => (
              <li key={s} className="border border-border bg-card px-4 py-2 text-sm font-medium text-foreground">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Founder */}
      <section className="section-y">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal className="relative">
            <img src={founder.photo} alt={`Portrait of ${founder.name}, ${founder.role}`} width={800} height={1000} loading="lazy" className="aspect-[4/5] w-full max-w-md object-cover object-top" />
            <span className="absolute bottom-3 left-3 bg-background/95 px-2 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground">
              Illustrative portrait — to be replaced with Tommy's photo
            </span>
          </Reveal>
          <div>
            <SectionHeading eyebrow="Founder" title="Tommy" />
            <p className="mt-2 text-lg font-semibold text-royal">{founder.role}</p>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">{founder.bio}</p>
            <Button asChild variant="outline" className="mt-8">
              <Link to="/team">
                Meet the team <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section-y surface-paper">
        <div className="container-site">
          <SectionHeading eyebrow="Team preview" title="Specialists in every discipline." />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {team.slice(1, 5).map((m) => (
              <TeamCard key={m.slug} member={m} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="section-y surface-ink">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading
            tone="dark"
            eyebrow="Nationwide"
            title="Serving Project Inquiries Nationwide."
            intro={`${SITE.serviceArea} ${SITE.licensingNote}`}
          />
          <UsCoverageMap className="w-full" />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
