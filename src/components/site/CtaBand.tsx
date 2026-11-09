import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EMAIL_HREF, SITE, WHATSAPP_HREF } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export function CtaBand({
  title = "Let's Bring Your Next Project Into Focus.",
  text = "Share your drawings, sketches or project idea. We'll review the scope and follow up with next steps and a quotation.",
  button = "Discuss Your Project",
}: {
  title?: string;
  text?: string;
  button?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden surface-ink">
      <div className="absolute inset-0 -z-10 blueprint-grid-ink" />
      <div className="container-site section-y grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <span className="eyebrow text-royal-bright">Start a project</span>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-ink-foreground sm:text-4xl lg:text-5xl">{title}</h2>
          <p className="mt-5 max-w-xl text-ink-muted">{text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="hero" size="lg">
              <Link to="/contact">
                {button} <ArrowRight className="transition-transform group-hover/btn:translate-x-0.5" />
              </Link>
            </Button>
            <Button asChild variant="heroOutline" size="lg">
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
            </Button>
          </div>
        </div>
        <ul className="grid gap-px overflow-hidden rounded-sm border border-ink-border bg-ink-border text-sm">
          <li className="bg-ink p-5">
            <a href={EMAIL_HREF} className="flex items-center gap-3 text-ink-foreground hover:text-royal-bright">
              <Mail className="h-4 w-4 shrink-0 text-royal-bright" aria-hidden="true" />
              <span className="min-w-0 break-all">{SITE.email}</span>
            </a>
          </li>
          <li className="bg-ink p-5">
            <a href={SITE.phoneHref} className="flex items-center gap-3 text-ink-foreground hover:text-royal-bright">
              <Phone className="h-4 w-4 shrink-0 text-royal-bright" aria-hidden="true" />
              {SITE.phoneDisplay}
            </a>
          </li>
          <li className="bg-ink p-5 text-ink-muted">{SITE.serviceArea}</li>
        </ul>
      </div>
    </section>
  );
}
