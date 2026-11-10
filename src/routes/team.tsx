import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { TeamCard } from "@/components/site/TeamCard";
import { pageMeta } from "@/lib/site";
import { founder, team } from "@/lib/team";

export const Route = createFileRoute("/team")({
  head: () =>
    pageMeta({
      title: "Our Team",
      description:
        "Meet the ADERON Design Group team — founder Tommy and specialists in architectural, civil, structural, MEP, CAD/BIM and client support.",
      path: "/team",
    }),
  component: TeamPage,
});

const disciplines = [
  ["Architectural", "Plans, elevations and sections that set the design."],
  ["Civil", "Site layout, grading, drainage and utilities."],
  ["Structural", "Framing, foundations and connections that carry the load."],
  ["MEP", "Mechanical, electrical and plumbing systems that fit."],
  ["Drafting & BIM", "Standards, models and consistent sheets."],
  ["Construction", "Field feedback that keeps drawings buildable."],
];

function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Team"
        title="The People Behind Every Detail."
        intro="Great drawings come from collaboration. Our designers, coordinators and drafters work across disciplines so every sheet in your package reflects the same decisions."
        crumbs={[{ label: "Our Team" }]}
      />

      {/* Founder */}
      <section className="section-y">
        <div className="container-site grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal className="relative corner-marks">
            <img
              src={founder.photo}
              alt={`Portrait of ${founder.name}, ${founder.role}`}
              width={800}
              height={1000}
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </Reveal>
          <div>
            <span className="eyebrow text-royal">Founder</span>
            <h2 className="mt-3 text-5xl font-extrabold text-foreground sm:text-6xl">{founder.name}</h2>
            <p className="mt-3 text-xl font-semibold text-royal">{founder.role}</p>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">{founder.bio}</p>
            <p className="mt-6 flex gap-2 text-xs text-muted-foreground">
              <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
              The portrait shown is illustrative and will be replaced with Tommy's photograph.
            </p>
            <Button asChild className="mt-8">
              <Link to="/contact">
                Contact Tommy's team <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="section-y surface-paper blueprint-grid">
        <div className="container-site">
          <SectionHeading eyebrow="Professional team" title="Specialists across every discipline." />
          <p className="mt-5 flex max-w-3xl gap-3 border-l-2 border-royal bg-card p-4 text-sm leading-relaxed text-muted-foreground">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-royal" aria-hidden="true" />
            The profiles below are illustrative team profiles. Names, portraits and roles are shown for presentation
            and will be confirmed or replaced with approved team members. No professional licenses or credentials are
            implied.
          </p>
          <div className="mt-12 grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {team.map((m, i) => (
              <Reveal key={m.slug} delay={(i % 4) * 70}>
                <TeamCard member={m} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Collaboration */}
      <section className="section-y surface-ink">
        <div className="container-site">
          <SectionHeading
            tone="dark"
            eyebrow="Collaboration"
            title="One Coordinated Team. Multiple Disciplines."
            intro="Architectural design sets the framework; civil work places it on the site; structural design carries the loads; MEP makes it function; drafting keeps it consistent; and construction coordination keeps it buildable. We work them together, not one after another."
          />
          <ol className="mt-12 grid gap-px overflow-hidden border border-ink-border bg-ink-border sm:grid-cols-2 lg:grid-cols-3">
            {disciplines.map(([t, d], i) => (
              <li key={t} className="bg-ink p-7">
                <span className="font-mono text-xs text-royal-bright">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-bold text-ink-foreground">{t}</h3>
                <p className="mt-2 text-sm text-ink-muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y">
        <div className="container-site flex flex-col items-start justify-between gap-8 border border-border p-8 sm:p-12 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">Let's Talk About Your Project.</h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Tell us what you're planning — our team will review it and get back to you with next steps.
            </p>
          </div>
          <Button asChild size="lg">
            <Link to="/contact">
              Contact Our Team <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
