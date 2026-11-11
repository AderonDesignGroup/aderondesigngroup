import { useRef, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, fieldCls } from "@/components/site/form-fields";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { submitFeedback } from "@/lib/inquiry.functions";
import { CLIENT_TYPES, feedbackSchema } from "@/lib/inquiry.schema";
import { pageMeta } from "@/lib/site";
import { demoTestimonials } from "@/lib/testimonials";

export const Route = createFileRoute("/testimonials")({
  head: () =>
    pageMeta({
      title: "Testimonials",
      description:
        "Client feedback for ADERON Design Group, and a form for homeowners, contractors, architects, developers and builders to share their experience.",
      path: "/testimonials",
    }),
  component: TestimonialsPage,
});

function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="What Our Clients Say."
        intro="We publish only genuine, client-approved feedback. The cards below show how reviews will appear once clients share them."
        crumbs={[{ label: "Testimonials" }]}
      >
        <Button asChild variant="hero" size="lg">
          <a href="#share">Share Your Experience</a>
        </Button>
      </PageHero>

      <section className="section-y surface-paper blueprint-grid">
        <div className="container-site">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-sm border border-royal bg-card px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-royal">
              Demonstration layout
            </span>
            <p className="text-sm text-muted-foreground">These are sample cards, not real client reviews.</p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {demoTestimonials.map((t, i) => (
              <Reveal key={i} delay={(i % 3) * 80} as="figure" className="flex h-full flex-col border border-dashed border-border bg-card p-7">
                <Quote className="h-7 w-7 text-royal/40" aria-hidden="true" />
                <blockquote className="mt-4 flex-1 text-[0.95rem] italic leading-relaxed text-muted-foreground">
                  {t.text}
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-4">
                  <p className="font-semibold text-foreground">Sample — {t.clientType}</p>
                  <p className="text-sm text-royal">{t.projectType}</p>
                </figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="share" className="section-y scroll-mt-28">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading
            eyebrow="Share your experience"
            title="Worked with us? We'd value your feedback."
            intro="Your feedback helps us improve. With your permission, we may publish it on this page with your name and client type."
          />
          <div className="border border-border p-6 shadow-card sm:p-10">
            <FeedbackForm />
          </div>
        </div>
      </section>
    </>
  );
}

function FeedbackForm() {
  const send = useServerFn(submitFeedback);
  const startedAt = useRef(Date.now());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);
    const fd = new FormData(e.currentTarget);
    const parsed = feedbackSchema.safeParse({
      fullName: String(fd.get("fullName") ?? ""),
      email: String(fd.get("email") ?? ""),
      clientType: String(fd.get("clientType") ?? ""),
      projectType: String(fd.get("projectType") ?? ""),
      message: String(fd.get("message") ?? ""),
      permissionToPublish: fd.get("permission") === "on",
      website: String(fd.get("website") ?? ""),
      elapsedMs: Date.now() - startedAt.current,
    });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] ??= i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      await send({ data: parsed.data });
      setStatus("done");
    } catch (err) {
      setStatus("idle");
      setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="py-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-success" aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-bold text-foreground">Thank you for your feedback.</h3>
        <p className="mt-2 text-muted-foreground">We read every response.</p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <Field id="fb-name" label="Name" required error={errors.fullName}>
        <input id="fb-name" name="fullName" autoComplete="name" className={fieldCls} aria-invalid={!!errors.fullName || undefined} />
      </Field>
      <Field id="fb-email" label="Email" required error={errors.email}>
        <input id="fb-email" name="email" type="email" autoComplete="email" className={fieldCls} aria-invalid={!!errors.email || undefined} />
      </Field>
      <Field id="fb-type" label="Client type" required error={errors.clientType}>
        <select id="fb-type" name="clientType" defaultValue="" className={fieldCls} aria-invalid={!!errors.clientType || undefined}>
          <option value="" disabled>
            Select
          </option>
          {CLIENT_TYPES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </Field>
      <Field id="fb-project" label="Project type" error={errors.projectType}>
        <input id="fb-project" name="projectType" className={fieldCls} />
      </Field>
      <Field id="fb-message" label="Your feedback" required error={errors.message} className="sm:col-span-2">
        <textarea id="fb-message" name="message" rows={5} maxLength={2000} className={fieldCls} aria-invalid={!!errors.message || undefined} />
      </Field>
      <label className="flex items-start gap-3 text-sm text-foreground sm:col-span-2">
        <input type="checkbox" name="permission" className="mt-0.5 h-5 w-5 shrink-0 accent-royal" />
        ADERON Design Group may publish this feedback on its website with my name and client type.
      </label>
      {serverError && (
        <p role="alert" className="border-l-2 border-destructive bg-destructive/5 p-3 text-sm text-destructive sm:col-span-2">
          {serverError}
        </p>
      )}
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" disabled={status === "sending"}>
          {status === "sending" && <Loader2 className="animate-spin" />}
          Share Your Experience
        </Button>
      </div>
    </form>
  );
}
