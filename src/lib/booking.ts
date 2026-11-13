export type BookingRules = {
  timeZone: string;
  days: readonly number[];
  startHour: number;
  endHour: number;
  slotMinutes: number;
  minNoticeHours: number;
  horizonDays: number;
};

/** Consultation booking rules (shared by server and browser). */
export const BOOKING: BookingRules = {
  /** Business time zone used for working hours. */
  timeZone: "America/Chicago",
  /** Working days: 1 = Monday … 5 = Friday. */
  days: [1, 2, 3, 4, 5],
  startHour: 9,
  endHour: 17,
  slotMinutes: 30,
  /** Earliest bookable slot from now. */
  minNoticeHours: 12,
  /** How far ahead visitors can book. */
  horizonDays: 21,
};

/** Offset in ms of `tz` relative to UTC at the given instant. */
function tzOffsetMs(instant: number, tz: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(instant));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
  return asUtc - Math.floor(instant / 1000) * 1000;
}

/** Converts a wall-clock time in `tz` to a UTC timestamp. */
export function zonedTimeToUtc(y: number, m: number, d: number, h: number, min: number, tz: string) {
  const guess = Date.UTC(y, m - 1, d, h, min);
  let ts = guess - tzOffsetMs(guess, tz);
  // Second pass handles DST boundaries.
  ts = guess - tzOffsetMs(ts, tz);
  return ts;
}

function zonedYmdDow(instant: number, tz: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
  }).formatToParts(new Date(instant));
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const dow = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { y: Number(get("year")), m: Number(get("month")), d: Number(get("day")), dow };
}

/** All candidate slot start times (UTC ms) within working hours, before removing busy times. */
export function candidateSlots(now: number, rules: BookingRules = BOOKING): number[] {
  const out: number[] = [];
  const earliest = now + rules.minNoticeHours * 3600_000;
  const latest = now + rules.horizonDays * 86400_000;
  for (let i = 0; i <= rules.horizonDays; i++) {
    const { y, m, d, dow } = zonedYmdDow(now + i * 86400_000, rules.timeZone);
    if (!rules.days.includes(dow)) continue;
    for (let mins = rules.startHour * 60; mins + rules.slotMinutes <= rules.endHour * 60; mins += rules.slotMinutes) {
      const ts = zonedTimeToUtc(y, m, d, Math.floor(mins / 60), mins % 60, rules.timeZone);
      if (ts >= earliest && ts <= latest && !out.includes(ts)) out.push(ts);
    }
  }
  return out.sort((a, b) => a - b);
}

export type Busy = { start: number; end: number };

/** Removes slots that overlap any busy interval. */
export function freeSlots(candidates: number[], busy: Busy[], slotMinutes = BOOKING.slotMinutes) {
  const len = slotMinutes * 60_000;
  return candidates.filter((s) => !busy.some((b) => s < b.end && s + len > b.start));
}
