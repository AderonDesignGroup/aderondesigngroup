import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { EMAIL_HREF, SITE, WHATSAPP_HREF } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./icons";
import { companyLinks, serviceLinks } from "./nav";

function Dropdown({
  label,
  items,
  footer,
  active,
}: {
  label: string;
  items: readonly { to: string; label: string; code?: string }[];
  footer?: { to: string; label: string };
  active: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex h-11 items-center gap-1 px-3 text-sm font-medium transition-colors hover:text-royal",
          active ? "text-royal" : "text-foreground",
        )}
      >
        {label}
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} aria-hidden="true" />
      </button>
      <div
        className={cn(
          "absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-2 transition-all duration-150",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <ul className="overflow-hidden rounded-sm border border-border bg-popover p-1.5 shadow-lift">
          {items.map((i) => (
            <li key={i.to}>
              <Link
                to={i.to}
                className="flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-secondary hover:text-royal"
                activeProps={{ className: "bg-secondary text-royal" }}
              >
                {i.code && (
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-sm border border-border font-mono text-[0.7rem] text-royal">
                    {i.code}
                  </span>
                )}
                {i.label}
              </Link>
            </li>
          ))}
          {footer && (
            <li className="mt-1 border-t border-border pt-1">
              <Link
                to={footer.to}
                className="block rounded-sm px-3 py-2.5 text-sm font-semibold text-royal hover:bg-secondary"
              >
                {footer.label} →
              </Link>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkCls = "flex h-11 items-center px-3 text-sm font-medium text-foreground transition-colors hover:text-royal";
  const activeCls = { className: "text-royal" };

  return (
    <header className="sticky top-0 z-40">
      <div className="hidden surface-ink md:block">
        <div className="container-site flex h-9 items-center justify-between text-xs">
          <span className="text-ink-muted">{SITE.serviceArea}</span>
          <div className="flex items-center gap-5">
            <a href={EMAIL_HREF} className="flex items-center gap-1.5 text-ink-muted hover:text-ink-foreground">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" /> {SITE.email}
            </a>
            <a href={SITE.phoneHref} className="flex items-center gap-1.5 text-ink-muted hover:text-ink-foreground">
              <Phone className="h-3.5 w-3.5" aria-hidden="true" /> {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
      <div
        className={cn(
          "border-b bg-background/95 backdrop-blur transition-shadow",
          scrolled ? "border-border shadow-card" : "border-transparent",
        )}
      >
        <div className="container-site flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
          <Link to="/" aria-label="ADERON Design Group — home" className="shrink-0">
            <Logo className="h-12 lg:h-14" />
          </Link>

          <nav aria-label="Main" className="hidden items-center lg:flex">
            <Link to="/" className={linkCls} activeProps={activeCls} activeOptions={{ exact: true }}>
              Home
            </Link>
            <Dropdown
              label="Services"
              items={serviceLinks}
              footer={{ to: "/services", label: "All services" }}
              active={pathname.startsWith("/services")}
            />
            <Link to="/projects" className={linkCls} activeProps={activeCls}>
              Projects
            </Link>
            <Dropdown
              label="Company"
              items={companyLinks}
              active={companyLinks.some((l) => pathname.startsWith(l.to))}
            />
            <Link to="/contact" className={linkCls} activeProps={activeCls}>
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild className="hidden sm:inline-flex">
              <Link to="/contact">Request a Quote</Link>
            </Button>
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}

function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => setOpen(false), [pathname]);

  const item = "flex min-h-11 items-center border-b border-border py-2 text-base font-medium text-foreground";
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="flex w-[88vw] max-w-sm flex-col gap-0 overflow-y-auto p-0 [&>button]:hidden">
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <Logo className="h-11" />
          <SheetClose asChild>
            <Button variant="ghost" size="icon" aria-label="Close menu">
              <X className="h-5 w-5" />
            </Button>
          </SheetClose>
        </div>
        <nav aria-label="Mobile" className="flex-1 px-5 py-4">
          <Link to="/" className={item} activeOptions={{ exact: true }} activeProps={{ className: "text-royal" }}>
            Home
          </Link>
          <p className="eyebrow mt-5 text-muted-foreground">Services</p>
          <Link to="/services" className={item} activeOptions={{ exact: true }} activeProps={{ className: "text-royal" }}>
            All services
          </Link>
          {serviceLinks.map((l) => (
            <Link key={l.to} to={l.to} className={item} activeProps={{ className: "text-royal" }}>
              {l.label}
            </Link>
          ))}
          <p className="eyebrow mt-5 text-muted-foreground">Company</p>
          <Link to="/projects" className={item} activeProps={{ className: "text-royal" }}>
            Projects
          </Link>
          {companyLinks.map((l) => (
            <Link key={l.to} to={l.to} className={item} activeProps={{ className: "text-royal" }}>
              {l.label}
            </Link>
          ))}
          <Link to="/contact" className={item} activeProps={{ className: "text-royal" }}>
            Contact
          </Link>
        </nav>
        <div className="grid gap-2 border-t border-border p-5">
          <Button asChild size="lg">
            <Link to="/contact">Request a Quote</Link>
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <Button asChild variant="outline">
              <a href={SITE.phoneHref}>
                <Phone /> Call
              </a>
            </Button>
            <Button asChild variant="whatsapp">
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
