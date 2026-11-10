import { createFileRoute } from "@tanstack/react-router";
import siteImg from "@/assets/process-site-review.jpg";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { processSteps } from "@/lib/process";
import { pageMeta } from "@/lib/site";

export const Route = createFileRoute("/process")({
  head: () =>
    pageMeta({
      title: "Our Process",
      description:
        "How ADERON Design Group works: consultation, project assessment, design development, coordination, documentation review and project delivery.",
      path: "/process",
    }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Process"
        title="A clear path from idea to drawing set."
        intro="Six steps, each with a defined purpose — so you always know where your project stands and what comes next."
        image={siteImg}
        imageAlt="Designer and contractor reviewing drawings on site"
        crumbs={[{ label: "Our Process" }]}
      />
      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              eyebrow="Workflow"
              title="How every project moves forward."
              intro="Timelines depend on the scope, the disciplines involved and how quickly information is available. Your quotation outlines the expected schedule."
            />
          </div>
          <ol className="relative border-l border-border">
            {processSteps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 60} className="relative pb-12 pl-10 last:pb-0 sm:pl-14">
                <span className="absolute -left-5 top-0 grid h-10 w-10 place-items-center border border-royal bg-background font-mono text-sm font-medium text-royal">
                  {s.n}
                </span>
                <h2 className="text-2xl font-bold text-foreground">{s.title}</h2>
                <p className="mt-2 font-medium text-foreground">{s.text}</p>
                <p className="mt-2 leading-relaxed text-muted-foreground">{s.detail}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
