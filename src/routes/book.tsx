import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { queryOptions, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { CalendarCheck, CalendarDays, CheckCircle2, Clock, Globe2, Loader2, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, fieldCls } from "@/components/site/form-fields";
import { PageHero } from "@/components/site/PageHero";
import { BOOKING } from "@/lib/booking";
import { bookConsultation, getAvailability } from "@/lib/booking.functions";
import { EMAIL_HREF, SITE, pageMeta } from "@/lib/site";
import { cn } from "@/lib/utils";

const availabilityQuery = queryOptions({
  queryKey: ["booking-availability"],
  queryFn: () => getAvailability(),
  staleTime: 60_000,
});

export const Route = createFileRoute("/book")({
  head: () =>
    pageMeta({
      title: "Book a Consultation",
      description:
        "Book a free 30-minute video consultation with ADERON Design Group. Pick an open time and receive a Google Meet invitation by email.",
      path: "/book",
    }),
  loader: ({ context }) => context.queryClient.ensureQueryData(availabilityQuery),
  component: BookPage,
});

const US_ZONES = [
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Phoenix",
  "America/Los_Angeles",
  "America/Anchorage",
  "Pacific/Honolulu",
];

function zoneLabel(tz: string) {
  try {
    const name = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "long" })
      .formatToParts(new Date())
      .find((p) => p.type === "timeZoneName")?.value;
    const city = tz.split("/").pop()?.replace(/_/g, " ") ?? tz;
    return name ? `${name} (${city})` : city;
  } catch {
    return tz;
  }
}

function hourLabel(h: number) {
  return `${h % 12 === 0 ? 12 : h % 12}:00 ${h < 12 ? "a.m." : "p.m."}`;
}

type Errors = Partial<Record<"fullName" | "email" | "phone" | "topic", string>>;

function BookPage() {
  const { data } = useSuspenseQuery(availabilityQuery);
  const queryClient = useQueryClient();
  const book = useServerFn(bookConsultation);
  // Render in the business time zone on the server, then switch to the visitor's own zone after hydration.
  const [visitorTz, setVisitorTz] = useState<string>(data.timeZone);
  const [detectedTz, setDetectedTz] = useState<string | null>(null);
  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz) {
        setVisitorTz(tz);
        setDetectedTz(tz);
      }
    } catch {
      /* keep business time zone */
    }
  }, []);
  const zoneOptions = detectedTz && !US_ZONES.includes(detectedTz) ? [detectedTz, ...US_ZONES] : US_ZONES;

  const days = useMemo(() => {
    const fmtKey = new Intl.DateTimeFormat("en-CA", { timeZone: visitorTz, year: "numeric", month: "2-digit", day: "2-digit" });
    const map = new Map<string, string[]>();
    for (const s of data.slots) {
      const k = fmtKey.format(new Date(s));
      map.set(k, [...(map.get(k) ?? []), s]);
    }
    return [...map.entries()].map(([key, slots]) => ({ key, slots }));
  }, [data.slots, visitorTz]);

  const [dayKey, setDayKey] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending">("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [done, setDone] = useState<{ start: string; meetLink: string | null } | null>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const dayFmt = new Intl.DateTimeFormat("en-US", { timeZone: visitorTz, weekday: "short", month: "short", day: "numeric" });
  const timeFmt = new Intl.DateTimeFormat("en-US", { timeZone: visitorTz, hour: "numeric", minute: "2-digit" });
  const longFmt = new Intl.DateTimeFormat("en-US", {
    timeZone: visitorTz,
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });
  const activeDay = days.find((d) => d.key === dayKey) ?? days[0];

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!slot) return;
    setMessage(null);
    const fd = new FormData(e.currentTarget);
    const values = {
      fullName: String(fd.get("fullName") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      phone: String(fd.get("phone") ?? "").trim(),
      topic: String(fd.get("topic") ?? "").trim(),
    };
    const errs: Errors = {};
    if (values.fullName.length < 2) errs.fullName = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errs.email = "Please enter a valid email address";
    if (values.phone && !/^[0-9+().\-\s]*$/.test(values.phone)) errs.phone = "Use digits and + ( ) - only";
    if (values.topic.length < 5) errs.topic = "Tell us briefly what you'd like to discuss";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("sending");
    try {
      const res = await book({
        data: { ...values, start: slot, visitorTimeZone: visitorTz, website: String(fd.get("website") ?? "") },
      });
      if (!res.ok) {
        setMessage(res.reason);
        setSlot(null);
        await queryClient.invalidateQueries({ queryKey: availabilityQuery.queryKey });
      } else {
        setDone({ start: res.start, meetLink: res.meetLink });
      }
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setStatus("idle");
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Book a consultation"
        title="Talk through your project with us."
        intro="Choose a free 30-minute video call. You'll receive a calendar invitation with a Google Meet link by email."
        crumbs={[{ label: "Contact", to: "/contact" }, { label: "Book a consultation" }]}
      />

      <section className="section-y">
        <div className="container-site">
          {done ? (
            <div role="status" className="mx-auto max-w-xl border border-border bg-paper p-8 text-center sm:p-12">
              <CheckCircle2 className="mx-auto h-12 w-12 text-success" aria-hidden="true" />
              <h2 className="mt-5 text-2xl font-bold text-foreground">Your consultation is booked.</h2>
              <p className="mt-3 text-foreground">{longFmt.format(new Date(done.start))}</p>
              <p className="mt-1 text-xs text-muted-foreground">Shown in {zoneLabel(visitorTz)}</p>
              <p className="mt-4 text-sm text-muted-foreground">
                A Google Calendar invitation has been sent to your email address. Check your spam folder if it doesn't
                arrive within a few minutes.
              </p>
              {done.meetLink && (
                <Button asChild className="mt-6">
                  <a href={done.meetLink} target="_blank" rel="noopener noreferrer">
                    <Video /> Open Google Meet link
                  </a>
                </Button>
              )}
              <div className="mt-8 border-t border-border pt-6 text-left text-sm text-muted-foreground">
                <h3 className="font-bold text-foreground">Need to reschedule or cancel?</h3>
                <p className="mt-2">
                  Reply to the invitation email, or contact us at{" "}
                  <a href={EMAIL_HREF} className="text-royal hover:underline">
                    {SITE.email}
                  </a>{" "}
                  or{" "}
                  <a href={SITE.phoneHref} className="text-royal hover:underline">
                    {SITE.phoneDisplay}
                  </a>
                  , and we'll find a new time. You can also decline the invitation in your calendar to cancel.
                </p>
              </div>
            </div>
          ) : !data.ok ? (
            <div className="mx-auto max-w-xl border border-border bg-paper p-8 text-center">
              <CalendarDays className="mx-auto h-10 w-10 text-royal" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-bold text-foreground">Online booking is temporarily unavailable.</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Please email{" "}
                <a href={EMAIL_HREF} className="text-royal hover:underline">
                  {SITE.email}
                </a>{" "}
                or send us a project inquiry and we'll arrange a time with you.
              </p>
              <Button asChild className="mt-6">
                <Link to="/contact">Request a Quote</Link>
              </Button>
            </div>
          ) : days.length === 0 ? (
            <div className="mx-auto max-w-xl border border-border bg-paper p-8 text-center">
              <h2 className="text-xl font-bold text-foreground">No open times in the next few weeks.</h2>
              <p className="mt-2 text-sm text-muted-foreground">Send us an inquiry and we'll find a time that works.</p>
              <Button asChild className="mt-6">
                <Link to="/contact">Contact us</Link>
              </Button>
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
              <div className="min-w-0">
                <div className="mb-8 flex flex-col gap-3 border border-border bg-paper p-4 sm:flex-row sm:items-center sm:justify-between">
                  <label htmlFor="bk-tz" className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Globe2 className="h-4 w-4 text-royal" aria-hidden="true" />
                    Times shown in
                  </label>
                  <div className="min-w-0 sm:w-80">
                    <select
                      id="bk-tz"
                      value={visitorTz}
                      onChange={(e) => {
                        setVisitorTz(e.target.value);
                        setDayKey(null);
                        setSlot(null);
                      }}
                      className={fieldCls}
                    >
                      {zoneOptions.map((tz) => (
                        <option key={tz} value={tz}>
                          {zoneLabel(tz)}
                          {tz === detectedTz ? " — your device" : ""}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <h2 className="text-xl font-bold text-foreground">1. Choose a day</h2>
                <div role="listbox" aria-label="Available days" className="-mx-1 mt-4 flex snap-x gap-2 overflow-x-auto px-1 pb-2">
                  {days.map((d) => {
                    const active = d.key === activeDay?.key;
                    const first = d.slots[0] ?? "";
                    const [wd, ...rest] = dayFmt.format(new Date(first)).split(", ");
                    return (
                      <button
                        key={d.key}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => {
                          setDayKey(d.key);
                          setSlot(null);
                        }}
                        className={cn(
                          "flex min-w-[5.5rem] shrink-0 snap-start flex-col items-center rounded-sm border px-3 py-3 text-sm transition-colors",
                          active
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background text-foreground hover:border-royal",
                        )}
                      >
                        <span className={cn("text-xs uppercase tracking-wider", active ? "text-primary-foreground/75" : "text-muted-foreground")}>{wd}</span>
                        <span className="mt-1 font-semibold">{rest.join(", ")}</span>
                        <span className={cn("mt-1 text-[0.7rem]", active ? "text-primary-foreground/75" : "text-royal")}>
                          {d.slots.length} open
                        </span>
                      </button>
                    );
                  })}
                </div>

                <h2 className="mt-10 text-xl font-bold text-foreground">2. Choose a time</h2>
                <div role="listbox" aria-label="Available times" className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {activeDay?.slots.map((s) => (
                    <button
                      key={s}
                      type="button"
                      role="option"
                      aria-selected={slot === s}
                      onClick={() => {
                        setSlot(s);
                        setMessage(null);
                        requestAnimationFrame(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
                      }}
                      className={cn(
                        "h-11 rounded-sm border text-sm font-medium transition-colors",
                        slot === s
                          ? "border-royal bg-royal text-primary-foreground"
                          : "border-border bg-background text-foreground hover:border-royal hover:text-royal",
                      )}
                    >
                      {timeFmt.format(new Date(s))}
                    </button>
                  ))}
                </div>
                <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                  Consultations run {BOOKING.slotMinutes} minutes, Monday to Friday, {hourLabel(BOOKING.startHour)} –{" "}
                  {hourLabel(BOOKING.endHour)} {zoneLabel(BOOKING.timeZone)}. Times already taken on our calendar are not shown.
                </p>
                {message && (
                  <p role="alert" className="mt-5 border-l-2 border-destructive bg-destructive/5 p-3 text-sm text-destructive">
                    {message}
                  </p>
                )}
              </div>

              <div ref={formRef} className="border border-border p-6 shadow-card sm:p-8 lg:sticky lg:top-28 lg:self-start">
                <h2 className="text-xl font-bold text-foreground">3. Your details</h2>
                <div className="mt-4 flex items-start gap-3 bg-paper p-4 text-sm">
                  {slot ? (
                    <>
                      <CalendarCheck className="mt-0.5 h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
                      <span className="font-semibold text-foreground">{longFmt.format(new Date(slot))}</span>
                    </>
                  ) : (
                    <>
                      <Clock className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                      <span className="text-muted-foreground">Select a day and time to continue.</span>
                    </>
                  )}
                </div>
                <form noValidate onSubmit={onSubmit} className="mt-6 grid gap-4">
                  <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                  </div>
                  <Field id="bk-name" label="Full name" required error={errors.fullName}>
                    <input id="bk-name" name="fullName" autoComplete="name" className={fieldCls} aria-invalid={errors.fullName ? true : undefined} />
                  </Field>
                  <Field id="bk-email" label="Email" required error={errors.email} hint="Your invitation and Meet link go here.">
                    <input id="bk-email" name="email" type="email" autoComplete="email" className={fieldCls} aria-invalid={errors.email ? true : undefined} />
                  </Field>
                  <Field id="bk-phone" label="Phone" error={errors.phone}>
                    <input id="bk-phone" name="phone" type="tel" autoComplete="tel" className={fieldCls} aria-invalid={errors.phone ? true : undefined} />
                  </Field>
                  <Field id="bk-topic" label="What would you like to discuss?" required error={errors.topic}>
                    <textarea id="bk-topic" name="topic" rows={4} maxLength={1000} className={fieldCls} aria-invalid={errors.topic ? true : undefined} />
                  </Field>
                  <Button type="submit" size="lg" disabled={!slot || status === "sending"}>
                    {status === "sending" && <Loader2 className="animate-spin" />}
                    Confirm booking
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    By booking you agree to our{" "}
                    <Link to="/privacy" className="text-royal hover:underline">
                      Privacy Policy
                    </Link>
                    . Consultations are for discussing scope; no professional advice is given until an agreement is in place.
                  </p>
                  <p className="text-xs text-muted-foreground">
                    To reschedule or cancel later, reply to your invitation or email {SITE.email}.
                  </p>
                </form>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
