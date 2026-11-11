import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarClock, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InquiryForm } from "@/components/site/InquiryForm";
import { PageHero } from "@/components/site/PageHero";
import { WhatsAppIcon } from "@/components/site/icons";
import { EMAIL_HREF, SITE, WHATSAPP_HREF, pageMeta } from "@/lib/site";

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
    </>
  );
}
