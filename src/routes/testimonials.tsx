import { useRef, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, fieldCls } from "@/components/site/form-fields";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SampleNotice, TestimonialGrid } from "@/components/site/Testimonials";
import { submitFeedback } from "@/lib/inquiry.functions";
import { CLIENT_TYPES, feedbackSchema } from "@/lib/inquiry.schema";
import { pageMeta } from "@/lib/site";
import { testimonials } from "@/lib/testimonials";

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

const experience: [string, string][] = [
  ["Clear project scope", "A written quotation that sets out the sheets, disciplines and deliverables included before any work begins."],
  ["Organized communication", "One point of contact who knows your project, with regular updates and prompt answers to your questions."],
  ["Coordinated drawing preparation", "Architectural, structural and MEP sheets checked against each other so the set tells one consistent story."],
  ["Attention to technical details", "Dimensions, notes, schedules and details reviewed for clarity, so builders and reviewers can follow the intent."],
  ["Professional document delivery", "Organized, print-ready PDF sets with consistent title blocks, sheet numbering and drawing standards."],
  ["Revision support within scope", "Plan-review comments and agreed revisions addressed promptly, within the scope set out in your quotation."],
];

function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="What Our Clients Say."
        intro="Clear scope, organized communication and coordinated drawings — the experience we aim to give every homeowner, builder, contractor, architect and developer."
        crumbs={[{ label: "Testimonials" }]}
      >
        <Button asChild variant="hero" size="lg">
          <a href="#share">Share Your Experience</a>
        </Button>
      </PageHero>

      <section className="section-y">
        <div className="container-site">
          <SectionHeading eyebrow="Client feedback" title="How clients describe working with us." />
          <SampleNotice className="mt-8" />
          <div className="mt-8">
            <TestimonialGrid items={testimonials} />
          </div>
        </div>
      </section>

      <section className="section-y surface-paper blueprint-grid">
        <div className="container-site">
          <SectionHeading
            eyebrow="What to expect"
            title="The ADERON Client Experience"
            intro="Whether you're a homeowner planning a renovation or a contractor preparing a permit submission, every project follows the same standard."
          />
          <ol className="mt-12 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {experience.map(([title, text], i) => (
              <Reveal key={title} as="li" delay={(i % 3) * 70} className="flex flex-col bg-card p-7 sm:p-8">
                <span className="font-mono text-xs text-royal">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-lg font-bold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </Reveal>
            ))}
          </ol>
          <p className="mt-8 max-w-2xl text-sm text-muted-foreground">
            Approved feedback from real clients will replace the sample testimonials above as it is received.
          </p>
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
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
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
      const errs: Partial<Record<string, string>> = {};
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
      <Field id="fb-name" label="Name" required error={errors["fullName"]}>
        <input id="fb-name" name="fullName" autoComplete="name" className={fieldCls} aria-invalid={!!errors["fullName"] || undefined} />
      </Field>
      <Field id="fb-email" label="Email" required error={errors["email"]}>
        <input id="fb-email" name="email" type="email" autoComplete="email" className={fieldCls} aria-invalid={!!errors["email"] || undefined} />
      </Field>
      <Field id="fb-type" label="Client type" required error={errors["clientType"]}>
        <select id="fb-type" name="clientType" defaultValue="" className={fieldCls} aria-invalid={!!errors["clientType"] || undefined}>
          <option value="" disabled>
            Select
          </option>
          {CLIENT_TYPES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </Field>
      <Field id="fb-project" label="Project type" error={errors["projectType"]}>
        <input id="fb-project" name="projectType" className={fieldCls} />
      </Field>
      <Field id="fb-message" label="Your feedback" required error={errors["message"]} className="sm:col-span-2">
        <textarea id="fb-message" name="message" rows={5} maxLength={2000} className={fieldCls} aria-invalid={!!errors["message"] || undefined} />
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
