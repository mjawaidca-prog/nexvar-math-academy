// Grade 6 F1 (Sharing Fairly) — the "7 muffins shared equally among
// 8 kids" check that sits under the worked example. The student answers
// before 7/8 is revealed; the flipped answer 8/7 gets a size prompt and
// a retry, never the answer.

export const F1_MUFFIN_FLIPPED_PROMPT =
  "Should each child get more or less than one muffin?";

export type F1MuffinResult = "correct" | "flipped" | "wrong";

/** Classify a student's answer to "7 muffins shared equally among 8 kids". */
export function checkF1MuffinAnswer(raw: string): F1MuffinResult {
  const normalized = raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/ofamuffin$/, "")
    .replace(/muffins?$/, "");
  if (normalized === "7/8") return "correct";
  if (normalized === "8/7") return "flipped";
  return "wrong";
}
