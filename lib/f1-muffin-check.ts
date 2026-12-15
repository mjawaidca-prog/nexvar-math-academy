// Grade 6 F1 (Sharing Fairly) — the "7 muffins shared equally among
// 8 kids" check that sits under the worked example. The student answers
// before 7/8 is revealed; the flipped answer 8/7 gets a size prompt and
// a retry, never the answer.
//
// Answer matching reuses the shared grader (lib/grade.ts), so equivalent
// fractions are accepted (14/16 is the same share as 7/8) — the check
// does not demand simplest form. The grader question text deliberately
// avoids form demands ("as a fraction", "simplest form"), which would
// switch its fraction-equivalence rule off.

import { isCorrect } from "./grade";

export const F1_MUFFIN_FLIPPED_PROMPT =
  "Should each child get more or less than one muffin?";

export type F1MuffinResult = "correct" | "flipped" | "wrong";

const QUESTION = "How much muffin does each kid get?";

/** Classify a student's answer to "7 muffins shared equally among 8 kids". */
export function checkF1MuffinAnswer(raw: string): F1MuffinResult {
  // Keep the original leniency for a trailing unit: "7/8 of a muffin".
  const cleaned = raw
    .trim()
    .replace(/\s*of\s+a\s+muffin$/i, "")
    .replace(/\s*muffins?$/i, "")
    .trim();
  if (!cleaned) return "wrong";
  if (isCorrect({ question: QUESTION, answer: "8/7" }, cleaned)) {
    return "flipped";
  }
  if (isCorrect({ question: QUESTION, answer: "7/8" }, cleaned)) {
    return "correct";
  }
  return "wrong";
}
