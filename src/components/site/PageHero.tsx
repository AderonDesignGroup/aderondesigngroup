import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt = "",
  crumbs = [],
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image?: string;
  imageAlt?: string;
  crumbs?: { label: string; to?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden surface-ink">
      {image && (
        <>
          <img
            src={image}
            alt={imageAlt}
            className="absolute inset-0 -z-20 h-full w-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 -z-10 hero-scrim" />
        </>
      )}
      {!image && <div className="absolute inset-0 -z-10 blueprint-grid-ink" />}
      <div className="container-site pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-ink-muted">
            <li>
              <Link to="/" className="hover:text-ink-foreground">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <ChevronRight className="h-3 w-3" aria-hidden="true" />
                {c.to ? (
                  <Link to={c.to} className="hover:text-ink-foreground">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-ink-foreground">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-3xl animate-reveal">
          <div className="mb-5 flex items-center gap-3">
            <span className="dim-line w-10 text-royal-bright" />
            <span className="eyebrow text-royal-bright">{eyebrow}</span>
          </div>
          <h1 className="text-4xl font-bold leading-[1.05] text-ink-foreground sm:text-5xl lg:text-6xl">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">{intro}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
