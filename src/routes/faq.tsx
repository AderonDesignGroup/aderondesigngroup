import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/CtaBand";
import { FaqList } from "@/components/site/FaqList";
import { PageHero } from "@/components/site/PageHero";
import { SITE, pageMeta } from "@/lib/site";

export const faqs = [
  {
    q: "What engineering and architectural services are available?",
    a: "Architectural design, civil engineering documentation, structural engineering, MEP (mechanical, electrical and plumbing) engineering, engineering drafting, permit drawing documentation and residential and commercial design coordination.",
  },
  {
    q: "Can homeowners request drawings?",
    a: "Yes. Many of our clients are homeowners planning a remodel, addition, wall removal, deck, pergola or carport. We'll explain what drawings your project typically needs.",
  },
  {
    q: "Can contractors submit existing plans for review?",
    a: "Yes. Contractors can upload existing plans, markups or plan-review comments. We'll review them and quote the revisions or additional documentation required.",
  },
  {
    q: "What information is needed for a quotation?",
    a: "A short project description, the property's state and city, the type of work, any existing drawings, photos or surveys, and your timeline. The more you can share, the more accurate the quotation.",
  },
  {
    q: "Do you work with projects in different US states?",
    a: `Yes — we welcome inquiries from across the United States. ${SITE.licensingNote}`,
  },
  {
    q: "Can you assist with permit-related documentation?",
    a: "Yes. We prepare and revise drawings for permit submittals and respond to plan-review comments within the agreed scope. Permit approval decisions are made solely by the reviewing jurisdiction, and we do not guarantee approval.",
  },
  {
    q: "Can existing drawings be revised?",
    a: "Yes. We can update existing drawings for design changes, site changes or reviewer comments, subject to the quality and format of the source files.",
  },
  {
    q: "How are project timelines determined?",
    a: "Timelines depend on scope, the number of disciplines, project complexity and how quickly information is available. Your quotation outlines the expected schedule.",
  },
  {
    q: "How are engineering stamps handled?",
    a: "Professional engineering services and stamping depend on applicable state laws and local rules. Where a seal or stamp is required, it is provided only by a professional licensed in that state and engaged for the project. We'll confirm requirements before work begins.",
  },
  {
    q: "Can clients upload drawings and PDFs?",
    a: "Yes. The project inquiry form accepts PDF, image and CAD files up to 20 MB. Uploads are stored privately and are only accessed to review your project.",
  },
];

export const Route = createFileRoute("/faq")({
  head: () =>
    pageMeta({
      title: "Frequently Asked Questions",
      description:
        "Answers about ADERON Design Group's services, quotations, nationwide projects, permit documentation, engineering stamps and drawing uploads.",
      path: "/faq",
    }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        intro="Straight answers about how we work, what we need from you, and how licensing and permits are handled."
        crumbs={[{ label: "FAQ" }]}
      />
      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <p className="text-muted-foreground">Didn't find what you need?</p>
            <Button asChild className="mt-4">
              <Link to="/contact">Ask us directly</Link>
            </Button>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
