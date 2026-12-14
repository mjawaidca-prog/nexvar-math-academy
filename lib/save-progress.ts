export type ProgressPath = "/api/progress/practice" | "/api/progress/quiz";

export type SaveResult =
  | { state: "saved" }
  | { state: "failed"; reason: string };

export async function saveProgress(
  path: ProgressPath,
  attempt: { attemptId: string; studentId: string; payload: Record<string, unknown> },
): Promise<SaveResult> {
  try {
    const response = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...attempt.payload, attemptId: attempt.attemptId, studentId: attempt.studentId }),
      keepalive: true,
      signal: AbortSignal.timeout(15_000),
    });
    const data = await response.json();
    if (response.ok && data?.ok === true && data.attemptId === attempt.attemptId) {
      return { state: "saved" };
    }
    return { state: "failed", reason: typeof data?.reason === "string" ? data.reason : "unconfirmed" };
  } catch {
    return { state: "failed", reason: "unconfirmed" };
  }
}
