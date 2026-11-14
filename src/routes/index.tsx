import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  Check,
  ClipboardCheck,
  FileStack,
  Layers,
  MessagesSquare,
  Ruler,
  Workflow,
} from "lucide-react";
import heroImg from "@/assets/hero-residence.jpg";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/CtaBand";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { TeamCard } from "@/components/site/TeamCard";
import { SampleNotice, TestimonialGrid } from "@/components/site/Testimonials";
import { UsCoverageMap } from "@/components/site/UsCoverageMap";
import { processSteps } from "@/lib/process";
import { projects } from "@/lib/projects";
import { getService } from "@/lib/services";
import { SITE, pageMeta } from "@/lib/site";
import { founder, team } from "@/lib/team";
import { testimonials } from "@/lib/testimonials";

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  email: SITE.email,
  telephone: "+1-913-291-5127",
  areaServed: { "@type": "Country", name: "United States" },
  founder: { "@type": "Person", name: SITE.founder },
  description:
    "Coordinated architectural, civil, structural and MEP design and drafting services for residential and commercial projects.",
};

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: "Architectural, Civil, Structural & MEP Design",
      description:
        "ADERON Design Group provides coordinated architectural, civil, structural and MEP design and drafting for homeowners, contractors, architects and developers across the US.",
      path: "/",
    }),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(orgJsonLd) }],
  }),
  component: Home,
});

const featuredServices = [
  { s: getService("architectural-design"), title: "Architectural Design" },
  { s: getService("structural-engineering"), title: "Civil & Structural Engineering" },
  { s: getService("mep-engineering"), title: "Mechanical, Electrical & Plumbing" },
];

const strengths = [
  { icon: Layers, title: "Coordinated design services", text: "Architectural, structural, civil and MEP documentation from one team, checked against each other." },
  { icon: FileStack, title: "Project-specific documentation", text: "Drawing sets scoped to your project and jurisdiction — never a one-size template." },
  { icon: Ruler, title: "Attention to technical detail", text: "Dimensions, connections, schedules and notes that builders and reviewers can follow." },
  { icon: MessagesSquare, title: "Clear communication", text: "A single point of contact, plain-language updates and quick answers to questions." },
  { icon: Workflow, title: "Practical design solutions", text: "Designs that respect budgets, existing conditions and how things actually get built." },
  { icon: ClipboardCheck, title: "Organized project delivery", text: "Defined scope, clear deliverables and revision support within the agreed scope." },
];

const trustLines = [
  "Coordinated Architectural, Civil, Structural & MEP Documentation",
  "Residential & Commercial Project Support",
  "Clear Scope. Organized Drawings. Practical Design.",
];

const audiences = [
  {
    code: "01",
    title: "Homeowners",
    text: "Additions, remodels, structural changes and permit documentation — explained in plain language so you know what you need and why.",
    links: [
      { label: "Architectural design", to: "/services/architectural-design" },
      { label: "Permit drawing support", to: "/services/permit-drawings" },
    ],
  },
  {
    code: "02",
    title: "Home builders",
    text: "Complete drawing packages with coordinated disciplines, constructible details, clear deliverables and revision support.",
    links: [
      { label: "Architectural design", to: "/services/architectural-design" },
      { label: "MEP engineering", to: "/services/mep-engineering" },
    ],
  },
  {
    code: "03",
    title: "Contractors",
    text: "Drawings that support planning, framing, foundations, structural modifications and on-site coordination.",
    links: [
      { label: "Structural engineering", to: "/services/structural-engineering" },
      { label: "Permit drawing support", to: "/services/permit-drawings" },
    ],
  },
  {
    code: "04",
    title: "Architects & engineers",
    text: "Technical collaboration and disciplined drafting that keeps documentation consistent and complements your own design work.",
    links: [
      { label: "Structural engineering", to: "/services/structural-engineering" },
      { label: "MEP engineering", to: "/services/mep-engineering" },
    ],
  },
  {
    code: "05",
    title: "Commercial developers",
    text: "Organized drawing sets, multidisciplinary coordination, clearly defined scopes and dependable communication.",
    links: [
      { label: "Civil engineering", to: "/services/civil-engineering" },
      { label: "All services", to: "/services" },
    ],
  },
] as const;

function Home() {
  const featured = [projects[0], projects[3], projects[1]].flatMap((p) => (p ? [p] : []));
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden surface-ink">
        <img
          src={heroImg}
          alt="Modern two-story residence with steel and glass facade at dusk"
          width={1920}
          height={1088}
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 -z-10 hero-scrim" />
        <div className="container-site flex min-h-[calc(100svh-12rem)] flex-col justify-center py-16 sm:py-20 md:min-h-[40rem] lg:min-h-[44rem]">
          <div className="max-w-3xl animate-reveal">
            <div className="mb-6 flex items-center gap-3">
              <span className="dim-line w-12 text-royal-bright animate-draw" />
              <span className="eyebrow text-royal-bright">ADERON Design Group</span>
            </div>
            <h1 className="text-[2.6rem] font-extrabold leading-[1.02] text-ink-foreground sm:text-6xl lg:text-7xl">
              Engineering Precision. Thoughtful Design.{" "}
              <span className="text-royal-bright">Solutions Built for Your Project.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              ADERON Design Group provides coordinated architectural, civil, structural, and MEP design and drafting
              services for residential and commercial projects. We help homeowners, contractors, architects, and
              developers move from project concepts to clear, practical documentation.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="hero" size="lg">
                <Link to="/contact">
                  Request a Project Quote <ArrowRight className="transition-transform group-hover/btn:translate-x-0.5" />
                </Link>
              </Button>
              <Button asChild variant="heroOutline" size="lg">
                <Link to="/services">Explore Our Services</Link>
              </Button>
            </div>
            <Link
              to="/book"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink-foreground underline-offset-4 hover:text-royal-bright hover:underline"
            >
              <CalendarClock className="h-4 w-4 text-royal-bright" aria-hidden="true" />
              Prefer to talk first? Book a Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <p className="mt-10 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              Architectural Design • Civil &amp; Structural Engineering • MEP Design
            </p>
          </div>
        </div>
        <div className="border-t border-ink-border bg-ink/80 backdrop-blur-sm">
          <ul className="container-site grid gap-x-8 gap-y-3 py-5 md:grid-cols-3">
            {trustLines.map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-sm font-medium text-ink-foreground">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-royal-bright" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-y">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Our Engineering Services"
              title="One team for the drawings your project needs."
              intro="From the first floor plan to the last connection detail, our disciplines work from the same set — so your documents agree with each other."
            />
            <Button asChild variant="outline" className="self-start lg:self-auto">
              <Link to="/services">All services</Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featuredServices.map(({ s, title }, i) => (
              <Reveal key={s.slug} delay={i * 90}>
                <Link
                  to={s.path}
                  className="group flex h-full flex-col overflow-hidden border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.imageAlt}
                      width={1280}
                      height={960}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 grid h-10 w-10 place-items-center bg-ink font-mono text-sm text-ink-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="text-xl font-bold text-foreground">{title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-royal">
                      Learn more <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE WORK WITH */}
      <section className="section-y surface-paper">
        <div className="container-site">
          <SectionHeading
            eyebrow="Who We Work With"
            title="Support shaped around the way you build."
            intro="Every client comes to us with a different starting point. Here's how we help each one."
          />
          <div className="mt-12 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
            {audiences.map((a, i) => (
              <Reveal key={a.title} delay={i * 60} className="flex flex-col bg-card p-6 sm:p-7">
                <span className="font-mono text-xs text-royal">{a.code}</span>
                <h3 className="mt-4 text-lg font-bold text-foreground">{a.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{a.text}</p>
                <ul className="mt-6 space-y-2 border-t border-border pt-4">
                  {a.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal hover:underline">
                        {l.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="section-y relative isolate overflow-hidden surface-ink">
        <div className="absolute inset-0 -z-10 blueprint-grid-ink" />
        <div className="container-site">
          <SectionHeading
            tone="dark"
            eyebrow="Why Choose ADERON?"
            title="Precise documents. Clear communication. Organized delivery."
          />
          <div className="mt-14 grid gap-px overflow-hidden border border-ink-border bg-ink-border sm:grid-cols-2 lg:grid-cols-3">
            {strengths.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 60} className="bg-ink p-7 sm:p-8">
                <Icon className="h-6 w-6 text-royal-bright" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-bold text-ink-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section-y surface-paper blueprint-grid">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Featured Projects"
              title="Selected drawings from our portfolio."
              intro="Sheets shown are cropped previews; client names, addresses and title-block details have been removed."
            />
            <Button asChild variant="outline" className="self-start lg:self-auto">
              <Link to="/projects">View all projects</Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={i * 90}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section-y">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="How We Work" title="Six steps from first call to final drawings." />
            <Button asChild variant="outline" className="self-start lg:self-auto">
              <Link to="/process">Our process</Link>
            </Button>
          </div>
          <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
            <span className="absolute left-0 right-0 top-5 hidden h-px bg-border lg:block" aria-hidden="true" />
            {processSteps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 70} className="relative">
                <span className="relative z-10 grid h-10 w-10 place-items-center border border-royal bg-background font-mono text-sm font-medium text-royal">
                  {s.n}
                </span>
                <h3 className="mt-5 text-base font-bold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* TEAM */}
      <section className="section-y surface-paper">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Meet Our Team"
              title="The people behind every detail."
              intro="Led by founder Tommy, our team brings architectural, structural, civil, MEP and drafting work together."
            />
            <Button asChild variant="outline" className="self-start lg:self-auto">
              <Link to="/team">Meet the full team</Link>
            </Button>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {[founder, team[1], team[3], team[4]].flatMap((m) => (m ? [m] : [])).map((m, i) => (
              <Reveal key={m.slug} delay={i * 70}>
                <TeamCard member={m} compact />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-y">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Client Feedback" title="What Our Clients Say." />
            <Button asChild variant="outline" className="self-start lg:self-auto">
              <Link to="/testimonials">All testimonials</Link>
            </Button>
          </div>
          <SampleNotice className="mt-8" />
          <div className="mt-8">
            <TestimonialGrid items={testimonials.slice(0, 3)} />
          </div>
        </div>
      </section>

      {/* NATIONWIDE */}
      <section className="section-y relative isolate overflow-hidden surface-ink">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHeading
              tone="dark"
              eyebrow="Nationwide"
              title="Serving Project Inquiries Nationwide."
              intro="ADERON welcomes inquiries from clients across the United States. We work remotely from your drawings, photos, surveys and site information."
            />
            <p className="mt-6 border-l-2 border-royal-bright pl-4 text-sm leading-relaxed text-ink-muted">
              {SITE.licensingNote} Where sealed documents are required, they are provided only by professionals licensed
              in that state.
            </p>
          </div>
          <Reveal>
            <UsCoverageMap className="w-full" />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
