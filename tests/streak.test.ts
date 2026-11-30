import { describe, expect, it } from "vitest";
import { nextStreak, utcDateKey, utcDateOnly } from "@/lib/progress";

describe("utcDateKey / utcDateOnly", () => {
  it("keys a date by its UTC calendar day", () => {
    expect(utcDateKey(new Date("2026-11-29T23:59:59Z"))).toBe("2026-11-29");
    expect(utcDateKey(new Date("2026-11-29T00:00:01Z"))).toBe("2026-11-29");
    expect(utcDateKey(new Date("2026-12-01T00:00:00Z"))).toBe("2026-12-01");
  });

  it("utcDateOnly is the UTC midnight of the key and round-trips", () => {
    const d = utcDateOnly("2026-11-29");
    expect(d.toISOString()).toBe("2026-11-29T00:00:00.000Z");
    expect(utcDateKey(d)).toBe("2026-11-29");
  });
});

describe("nextStreak", () => {
  const now = new Date("2026-11-29T15:00:00Z");

  it("same day: the streak is unchanged", () => {
    const last = utcDateOnly("2026-11-29");
    expect(nextStreak({ streak: 5, streakLast: last }, now)).toEqual({
      streak: 5,
      streakLast: last,
    });
  });

  it("yesterday: the streak increments and the day moves to today", () => {
    const r = nextStreak({ streak: 5, streakLast: utcDateOnly("2026-11-28") }, now);
    expect(r.streak).toBe(6);
    expect(r.streakLast?.toISOString()).toBe("2026-11-29T00:00:00.000Z");
  });

  it("a gap of two or more days restarts the streak at 1", () => {
    const r = nextStreak({ streak: 9, streakLast: utcDateOnly("2026-11-25") }, now);
    expect(r.streak).toBe(1);
    expect(r.streakLast?.toISOString()).toBe("2026-11-29T00:00:00.000Z");
  });

  it("no previous day restarts at 1", () => {
    const r = nextStreak({ streak: 0, streakLast: null }, now);
    expect(r.streak).toBe(1);
    expect(r.streakLast?.toISOString()).toBe("2026-11-29T00:00:00.000Z");
  });

  it("yesterday across a month boundary still increments", () => {
    const dec1 = new Date("2026-12-01T00:30:00Z");
    const r = nextStreak({ streak: 3, streakLast: utcDateOnly("2026-11-30") }, dec1);
    expect(r.streak).toBe(4);
    expect(r.streakLast?.toISOString()).toBe("2026-12-01T00:00:00.000Z");
  });
});
