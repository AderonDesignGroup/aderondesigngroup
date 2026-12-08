import { describe, expect, it } from "vitest";
import { BOOKING, candidateSlots, freeSlots, zonedTimeToUtc } from "@/lib/booking";
import { availableFilters, projects } from "@/lib/projects";
import { isAllowedUpload, MAX_UPLOAD_BYTES } from "@/lib/inquiry.schema";
import { SITE, WHATSAPP_HREF } from "@/lib/site";

describe("contact details", () => {
  it("WhatsApp link uses +1 913 291 5127", () => {
    expect(WHATSAPP_HREF.startsWith("https://wa.me/19132915127")).toBe(true);
  });
  it("email is aderondesigngroup@gmail.com", () => {
    expect(SITE.email).toBe("aderondesigngroup@gmail.com");
  });
});

describe("uploads", () => {
  it("accepts a 20 MB PDF", () => {
    expect(isAllowedUpload("plans.pdf", MAX_UPLOAD_BYTES)).toBe(true);
  });
  it("rejects files over 20 MB", () => {
    expect(isAllowedUpload("plans.pdf", MAX_UPLOAD_BYTES + 1)).toBe(false);
  });
  it("rejects executables", () => {
    expect(isAllowedUpload("setup.exe", 1000)).toBe(false);
  });
});

describe("portfolio filters", () => {
  it("only shows filters that have matching projects", () => {
    const filters = availableFilters();
    expect(filters).not.toContain("Civil");
    expect(filters).not.toContain("Mechanical");
    expect(filters).toContain("Electrical");
    expect(filters).toContain("Multidisciplinary");
    expect(filters).toContain("Calculations & Reports");
  });
  it("has eight public projects", () => {
    expect(projects).toHaveLength(8);
  });
  it("never displays more sheets than the original package contains", () => {
    for (const p of projects) expect(p.drawings.length).toBeLessThanOrEqual(p.packageSheets);
  });
  it("keeps restricted packages unpublished", () => {
    const text = JSON.stringify(projects).toLowerCase();
    for (const banned of ["oaks mall", "custom door", "miami"]) expect(text).not.toContain(banned);
  });
});

describe("booking slots", () => {
  // Monday 2 March 2026, 08:00 Central (14:00 UTC)
  const monday8amCentral = Date.UTC(2026, 2, 2, 14, 0);

  it("offers 30-minute slots from 9:00 to 16:30 Central on weekdays", () => {
    const slots = candidateSlots(monday8amCentral - 24 * 3600_000 * 2, { ...BOOKING, horizonDays: 5 });
    const tueStart = zonedTimeToUtc(2026, 3, 3, 9, 0, "America/Chicago");
    const tueLast = zonedTimeToUtc(2026, 3, 3, 16, 30, "America/Chicago");
    const tueEnd = zonedTimeToUtc(2026, 3, 3, 17, 0, "America/Chicago");
    expect(slots).toContain(tueStart);
    expect(slots).toContain(tueLast);
    expect(slots).not.toContain(tueEnd);
  });

  it("never offers weekend slots", () => {
    const saturday = zonedTimeToUtc(2026, 3, 7, 10, 0, "America/Chicago");
    const slots = candidateSlots(Date.UTC(2026, 2, 5, 0, 0), { ...BOOKING, horizonDays: 5 });
    expect(slots).not.toContain(saturday);
  });

  it("requires 12 hours notice", () => {
    const slots = candidateSlots(monday8amCentral);
    const mondayNoon = zonedTimeToUtc(2026, 3, 2, 12, 0, "America/Chicago");
    expect(slots).not.toContain(mondayNoon);
  });

  it("removes slots that overlap a busy event", () => {
    const s = zonedTimeToUtc(2026, 3, 3, 10, 0, "America/Chicago");
    const busy = [{ start: s + 15 * 60_000, end: s + 45 * 60_000 }];
    expect(freeSlots([s, s + 60 * 60_000], busy)).toEqual([s + 60 * 60_000]);
  });

  it("handles daylight saving: 9:00 Central is 15:00 UTC in winter and 14:00 UTC in summer", () => {
    expect(new Date(zonedTimeToUtc(2026, 1, 15, 9, 0, "America/Chicago")).getUTCHours()).toBe(15);
    expect(new Date(zonedTimeToUtc(2026, 7, 15, 9, 0, "America/Chicago")).getUTCHours()).toBe(14);
  });
});
