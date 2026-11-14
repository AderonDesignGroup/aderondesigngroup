import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { BOOKING, candidateSlots, freeSlots, type Busy } from "./booking";

const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_calendar/calendar/v3";

function gatewayHeaders() {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const calendarKey = process.env["GOOGLE_CALENDAR_API_KEY"];
  if (!lovableKey) throw new Error("LOVABLE_API_KEY is not configured");
  if (!calendarKey) throw new Error("GOOGLE_CALENDAR_API_KEY is not configured");
  return {
    Authorization: `Bearer ${lovableKey}`,
    "X-Connection-Api-Key": calendarKey,
    "Content-Type": "application/json",
  };
}

async function fetchBusy(timeMin: number, timeMax: number): Promise<Busy[]> {
  const res = await fetch(`${GATEWAY_URL}/freeBusy`, {
    method: "POST",
    headers: gatewayHeaders(),
    body: JSON.stringify({
      timeMin: new Date(timeMin).toISOString(),
      timeMax: new Date(timeMax).toISOString(),
      items: [{ id: "primary" }],
    }),
  });
  if (!res.ok) {
    const body = await res.text();
    console.error(`Calendar freeBusy failed [${res.status}]: ${body}`);
    throw new Error(`Calendar availability request failed [${res.status}]`);
  }
  const data = (await res.json()) as {
    calendars?: Record<string, { busy?: { start: string; end: string }[]; errors?: unknown[] }>;
  };
  const cal = data.calendars?.["primary"];
  if (cal?.errors?.length) {
    console.error("Calendar freeBusy returned errors", JSON.stringify(cal.errors));
    throw new Error("Calendar availability unavailable");
  }
  return (cal?.busy ?? []).map((b) => ({ start: Date.parse(b.start), end: Date.parse(b.end) }));
}

async function computeFreeSlots(now: number) {
  const candidates = candidateSlots(now);
  if (candidates.length === 0) return [];
  const last = candidates[candidates.length - 1] ?? now;
  const busy = await fetchBusy(candidates[0] ?? now, last + BOOKING.slotMinutes * 60_000);
  return freeSlots(candidates, busy);
}

async function lostBookingRace(eventId: string, created: string | undefined, start: number, end: number) {
  try {
    const qs = new URLSearchParams({
      timeMin: new Date(start).toISOString(),
      timeMax: new Date(end).toISOString(),
      singleEvents: "true",
      maxResults: "50",
    });
    const res = await fetch(`${GATEWAY_URL}/calendars/primary/events?${qs}`, { headers: gatewayHeaders() });
    if (!res.ok) return false;
    const data = (await res.json()) as {
      items?: { id?: string; status?: string; transparency?: string; created?: string }[];
    };
    const ours = created ? Date.parse(created) : Date.now();
    return (data.items ?? []).some(
      (e) =>
        e.id !== eventId &&
        e.status !== "cancelled" &&
        e.transparency !== "transparent" &&
        (e.created ? Date.parse(e.created) <= ours : true),
    );
  } catch (err) {
    console.error("Booking race check failed", err);
    return false;
  }
}

export const getAvailability = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const slots = await computeFreeSlots(Date.now());
    return {
      ok: true as const,
      slots: slots.map((s) => new Date(s).toISOString()),
      timeZone: BOOKING.timeZone,
      slotMinutes: BOOKING.slotMinutes,
    };
  } catch (err) {
    console.error("getAvailability failed", err);
    return { ok: false as const, slots: [] as string[], timeZone: BOOKING.timeZone, slotMinutes: BOOKING.slotMinutes };
  }
});

const bookingSchema = z.object({
  start: z.string().datetime(),
  fullName: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  phone: z.string().trim().max(30).regex(/^[0-9+().\-\s]*$/, "Use digits and + ( ) - only").optional().or(z.literal("")),
  topic: z.string().trim().min(5, "Tell us briefly what you'd like to discuss").max(1000),
  visitorTimeZone: z.string().max(64).optional(),
  website: z.string().max(0).optional().or(z.literal("")),
});

export const bookConsultation = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => bookingSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website) throw new Error("Unable to book this time.");
    const start = Date.parse(data.start);
    const end = start + BOOKING.slotMinutes * 60_000;

    // The slot must be a valid working-hours slot that is still free right now.
    if (!candidateSlots(Date.now()).includes(start)) {
      return { ok: false as const, reason: "That time is no longer available. Please pick another slot." };
    }
    const busy = await fetchBusy(start, end);
    if (freeSlots([start], busy).length === 0) {
      return { ok: false as const, reason: "That time was just booked. Please pick another slot." };
    }

    const description = [
      `Consultation request from ${data.fullName}`,
      `Email: ${data.email}`,
      data.phone ? `Phone: ${data.phone}` : null,
      data.visitorTimeZone ? `Visitor time zone: ${data.visitorTimeZone}` : null,
      "",
      "Project / topic:",
      data.topic,
      "",
      "Booked through the ADERON Design Group website.",
    ]
      .filter((l) => l !== null)
      .join("\n");

    const res = await fetch(`${GATEWAY_URL}/calendars/primary/events?conferenceDataVersion=1&sendUpdates=all`, {
      method: "POST",
      headers: gatewayHeaders(),
      body: JSON.stringify({
        summary: `ADERON consultation — ${data.fullName}`,
        description,
        start: { dateTime: new Date(start).toISOString(), timeZone: BOOKING.timeZone },
        end: { dateTime: new Date(end).toISOString(), timeZone: BOOKING.timeZone },
        attendees: [{ email: data.email, displayName: data.fullName }],
        conferenceData: {
          createRequest: { requestId: crypto.randomUUID(), conferenceSolutionKey: { type: "hangoutsMeet" } },
        },
        reminders: { useDefault: true },
      }),
    });
    if (!res.ok) {
      const body = await res.text();
      console.error(`Calendar event insert failed [${res.status}]: ${body}`);
      throw new Error("We couldn't create the booking. Please try again or contact us directly.");
    }
    const event = (await res.json()) as {
      id?: string;
      created?: string;
      hangoutLink?: string;
      conferenceData?: { entryPoints?: { entryPointType?: string; uri?: string }[] };
    };
    // Guard against two visitors booking the same slot at the same moment:
    // if another busy event overlapping this slot was created first, withdraw ours.
    if (event.id && (await lostBookingRace(event.id, event.created, start, end))) {
      await fetch(`${GATEWAY_URL}/calendars/primary/events/${encodeURIComponent(event.id)}?sendUpdates=all`, {
        method: "DELETE",
        headers: gatewayHeaders(),
      }).catch((err) => console.error("Failed to withdraw duplicate booking", err));
      return { ok: false as const, reason: "That time was just booked. Please pick another slot." };
    }

    const meetLink =
      event.hangoutLink ?? event.conferenceData?.entryPoints?.find((e) => e.entryPointType === "video")?.uri ?? null;
    return { ok: true as const, start: new Date(start).toISOString(), end: new Date(end).toISOString(), meetLink };
  });
