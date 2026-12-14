import { afterEach, describe, expect, it, vi } from "vitest";
import { saveProgress } from "@/lib/save-progress";

const path = "/api/progress/practice";
const attempt = { attemptId: "attempt", studentId: "student", payload: { correct: 8 } };

afterEach(() => vi.unstubAllGlobals());

describe("student save confirmation", () => {
  it("does not mistake an HTTP 200 business error for a save", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ ok: false, reason: "profile_locked" })));
    expect(await saveProgress(path, attempt)).toEqual({ state: "failed", reason: "profile_locked" });
  });

  it("requires a successful response identifying this attempt", async () => {
    const fetch = vi.fn()
      .mockResolvedValueOnce(Response.json({ ok: true, attemptId: "other" }))
      .mockResolvedValueOnce(Response.json({ ok: true, attemptId: "attempt" }, { status: 503 }))
      .mockResolvedValueOnce(Response.json({ ok: true, attemptId: "attempt" }));
    vi.stubGlobal("fetch", fetch);
    expect(await saveProgress(path, attempt)).toEqual({ state: "failed", reason: "unconfirmed" });
    expect(await saveProgress(path, attempt)).toEqual({ state: "failed", reason: "unconfirmed" });
    expect(await saveProgress(path, attempt)).toEqual({ state: "saved" });
  });

  it("can resend the same payload and attempt ID after an interrupted response", async () => {
    const fetch = vi.fn()
      .mockRejectedValueOnce(new Error("connection lost"))
      .mockResolvedValueOnce(Response.json({ ok: true, attemptId: "attempt" }));
    vi.stubGlobal("fetch", fetch);
    expect(await saveProgress(path, attempt)).toEqual({ state: "failed", reason: "unconfirmed" });
    expect(await saveProgress(path, attempt)).toEqual({ state: "saved" });
    expect(fetch.mock.calls[0][1].body).toBe(fetch.mock.calls[1][1].body);
  });
});
