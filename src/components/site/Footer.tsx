import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { EMAIL_HREF, SITE, WHATSAPP_HREF } from "@/lib/site";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./icons";
import { companyLinks, serviceLinks } from "./nav";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="surface-ink">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          <Link to="/" aria-label="ADERON Design Group — home" className="inline-block rounded-sm bg-background px-4 py-3">
            <Logo className="h-14" />
          </Link>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ink-muted">
            Coordinated architectural, civil, structural and MEP design and drafting for residential and commercial
            projects.
          </p>
        </div>
        <div>
          <h2 className="eyebrow text-royal-bright">Services</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {serviceLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-ink-muted transition-colors hover:text-ink-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow text-royal-bright">Company</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <Link to="/projects" className="text-ink-muted transition-colors hover:text-ink-foreground">
                Projects
              </Link>
            </li>
            {companyLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-ink-muted transition-colors hover:text-ink-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/contact" className="text-ink-muted transition-colors hover:text-ink-foreground">
                Contact / Request a Quote
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow text-royal-bright">Contact</h2>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a href={EMAIL_HREF} className="flex items-start gap-3 text-ink-foreground hover:text-royal-bright">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-royal-bright" aria-hidden="true" />
                <span className="min-w-0 break-all">{SITE.email}</span>
              </a>
            </li>
            <li>
              <a href={SITE.phoneHref} className="flex items-center gap-3 text-ink-foreground hover:text-royal-bright">
                <Phone className="h-4 w-4 shrink-0 text-royal-bright" aria-hidden="true" />
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-ink-foreground hover:text-royal-bright"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-royal-bright" />
                WhatsApp {SITE.whatsappDisplay}
              </a>
            </li>
            <li className="flex items-start gap-3 text-ink-muted">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal-bright" aria-hidden="true" />
              {SITE.serviceArea}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-border">
        <div className="container-site flex flex-col gap-3 pb-24 pt-6 text-xs text-ink-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {SITE.name}. {SITE.licensingNote}
          </p>
          <div className="flex shrink-0 gap-5">
            <Link to="/privacy" className="hover:text-ink-foreground">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-ink-foreground">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
