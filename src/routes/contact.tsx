import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarClock, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InquiryForm } from "@/components/site/InquiryForm";
import { PageHero } from "@/components/site/PageHero";
import { WhatsAppIcon } from "@/components/site/icons";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ALLOWED_EXTENSIONS, MAX_UPLOAD_BYTES } from "@/lib/inquiry.schema";
import { EMAIL_HREF, SITE, WHATSAPP_HREF, pageMeta } from "@/lib/site";

const nextSteps = [
  {
    t: "You send your project details",
    d: "Submit the form with your location, client type, the service you need and a short description. Attach drawings if you have them.",
  },
  {
    t: "We review the information",
    d: "We read your description and any files to understand the scope, the disciplines involved and what your jurisdiction may require.",
  },
  {
    t: "We follow up with questions",
    d: "If anything is unclear — site conditions, existing drawings, plan-review comments — we contact you by email or phone before quoting.",
  },
  {
    t: "You receive a scoped quotation",
    d: "A written quotation lists the sheets, disciplines and deliverables included, so you know exactly what you'll receive before work begins.",
  },
];

const uploadExamples = [
  "Existing floor plans, elevations or as-built drawings",
  "Survey, site plan or plot plan",
  "Sketches, markups or reference photos",
  "Plan-review comment letters",
  "Previous permit sets or engineering letters",
];

export const Route = createFileRoute("/contact")({
  head: () =>
    pageMeta({
      title: "Contact / Request a Quote",
      description:
        "Request a quotation from ADERON Design Group. Email aderindesigngroup@gmail.com, call or WhatsApp +1 913 291 5127, or submit your project details and drawings online.",
      path: "/contact",
    }),
  component: ContactPage,
});

function ContactPage() {
  const channels = [
    { icon: Mail, label: "Email", value: SITE.email, href: EMAIL_HREF },
    { icon: Phone, label: "Phone", value: SITE.phoneDisplay, href: SITE.phoneHref },
    { icon: WhatsAppIcon, label: "WhatsApp", value: SITE.whatsappDisplay, href: WHATSAPP_HREF, external: true },
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact / Request a Quote"
        title="Tell us about your project."
        intro="Share a few details and any drawings you have. We'll review the scope and follow up with next steps and a quotation."
        crumbs={[{ label: "Contact" }]}
      />
      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <aside className="space-y-6">
            <ul className="divide-y divide-border border border-border">
              {channels.map(({ icon: Icon, label, value, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-center gap-4 p-5 transition-colors hover:bg-paper"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center bg-ink text-ink-foreground">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
                      <span className="block break-all font-semibold text-foreground">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-4 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center bg-secondary text-royal">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-muted-foreground">Service area</span>
                  <span className="block font-semibold text-foreground">Across the United States</span>
                </span>
              </li>
            </ul>

            <div className="border border-royal bg-paper p-6">
              <CalendarClock className="h-6 w-6 text-royal" aria-hidden="true" />
              <h2 className="mt-3 text-lg font-bold text-foreground">Prefer to talk it through?</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Book a free consultation call at a time that suits you. You'll get a Google Meet link by email.
              </p>
              <Button asChild variant="accent" className="mt-4">
                <Link to="/book">Book a consultation</Link>
              </Button>
            </div>

            <div className="bg-paper p-6 text-sm leading-relaxed text-muted-foreground">
              <h2 className="font-bold text-foreground">What helps us quote accurately</h2>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                <li>Project location (state and city)</li>
                <li>Existing drawings, surveys or photos</li>
                <li>What you'd like to build or change</li>
                <li>Your timeline and any plan-review comments</li>
              </ul>
              <p className="mt-4 text-xs">{SITE.licensingNote}</p>
            </div>
          </aside>

          <div className="border border-border p-6 shadow-card sm:p-10">
            <h2 className="text-2xl font-bold text-foreground">Project inquiry form</h2>
            <p className="mb-8 mt-1 text-sm text-muted-foreground">
              Fields marked <span className="text-royal">*</span> are required.
            </p>
            <InquiryForm />
          </div>
        </div>
      </section>

      <section className="section-y surface-paper">
        <div className="container-site">
          <SectionHeading
            eyebrow="What happens next"
            title="From inquiry to quotation."
            intro="Every inquiry is reviewed by our team. Here's what to expect after you submit."
          />
          <ol className="mt-12 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {nextSteps.map((step, i) => (
              <li key={step.t} className="bg-card p-6 sm:p-7">
                <span className="font-mono text-xs text-royal">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-bold text-foreground">{step.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.d}</p>
              </li>
            ))}
          </ol>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="border border-border bg-card p-6 sm:p-8">
              <h3 className="text-lg font-bold text-foreground">Documents you can upload</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {uploadExamples.map((u) => (
                  <li key={u} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-royal" aria-hidden="true" />
                    {u}
                  </li>
                ))}
              </ul>
              <p className="mt-5 font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground">
                {ALLOWED_EXTENSIONS.map((e) => e.toUpperCase()).join(" · ")} — up to {MAX_UPLOAD_BYTES / 1024 / 1024} MB
              </p>
              <p className="mt-3 text-xs text-muted-foreground">
                Files are stored privately and used only to review your project. Larger sets can be sent after we reply.
              </p>
            </div>
            <div className="border border-border bg-card p-6 sm:p-8">
              <h3 className="text-lg font-bold text-foreground">Rather discuss it first?</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Book a free 30-minute video consultation from the times shown on our calendar, or reach us directly by
                phone, WhatsApp or email.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button asChild>
                  <Link to="/book">Book a Consultation</Link>
                </Button>
                <Button asChild variant="outline">
                  <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="h-4 w-4" /> Message on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
