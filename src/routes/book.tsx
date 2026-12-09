import { createFileRoute } from "@tanstack/react-router";
import { InquiryForm } from "@/components/site/InquiryForm";
import { PageHero } from "@/components/site/PageHero";
import { EMAIL_HREF, SITE, WHATSAPP_HREF, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/book")({
  head: () =>
    pageMeta({
      title: "Request a Consultation",
      description:
        "Request a project consultation with ADERON Design Group. Share your project details and we'll contact you to arrange a convenient time.",
      path: "/book",
    }),
  component: BookPage,
});

function BookPage() {
  return (
    <>
      <PageHero
        eyebrow="Consultation"
        title="Request a consultation."
        intro="Tell us about your project and the best way to reach you. We'll reply to arrange a time that works for both of us."
        crumbs={[{ label: "Contact", to: "/contact" }, { label: "Request a consultation" }]}
      />
      <section className="section-y">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <aside className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <h2 className="text-xl font-bold text-foreground">How it works</h2>
            <ol className="list-decimal space-y-2 pl-5">
              <li>Send your request with a short project description.</li>
              <li>We review it and contact you by email or phone.</li>
              <li>We agree on a time and format for the conversation.</li>
            </ol>
            <p>
              Prefer to reach us directly? Email{" "}
              <a href={EMAIL_HREF} className="text-royal hover:underline">
                {SITE.email}
              </a>
              , call{" "}
              <a href={SITE.phoneHref} className="text-royal hover:underline">
                {SITE.phoneDisplay}
              </a>{" "}
              or{" "}
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="text-royal hover:underline">
                message us on WhatsApp
              </a>
              .
            </p>
            <p className="text-xs">Consultations discuss scope; no professional advice is given until an agreement is in place.</p>
          </aside>
          <div className="border border-border p-6 shadow-card sm:p-10">
            <InquiryForm defaultService="Consultation Request" />
          </div>
        </div>
      </section>
    </>
  );
}
