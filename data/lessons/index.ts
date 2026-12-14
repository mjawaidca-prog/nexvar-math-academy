// Registry for the complete U04 Fractions unit — every lesson f1..f11 in one place.
// F1 reuses the data in ../u04.ts; f2..f11 come from their per-lesson files.
import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { U04_LESSONS, F1_GOAL, F1_VOCAB, F1_ITEMS } from "../u04";
import { F2_GOAL, F2_VOCAB, F2_TEACHING, F2_ITEMS } from "./f2";
import { F3_GOAL, F3_VOCAB, F3_TEACHING, F3_ITEMS } from "./f3";
import { F4_GOAL, F4_VOCAB, F4_TEACHING, F4_ITEMS } from "./f4";
import { F5_GOAL, F5_VOCAB, F5_TEACHING, F5_ITEMS } from "./f5";
import { F6_GOAL, F6_VOCAB, F6_TEACHING, F6_ITEMS } from "./f6";
import { F7_GOAL, F7_VOCAB, F7_TEACHING, F7_ITEMS } from "./f7";
import { F8_GOAL, F8_VOCAB, F8_TEACHING, F8_ITEMS } from "./f8";
import { F9_GOAL, F9_VOCAB, F9_TEACHING, F9_ITEMS } from "./f9";
import { F10_GOAL, F10_VOCAB, F10_TEACHING, F10_ITEMS } from "./f10";
import { F11_GOAL, F11_VOCAB, F11_TEACHING, F11_ITEMS } from "./f11";

export interface Teaching {
  workedExample: string;
  selfExplanation: { prompt: string; choices: string[]; answer: string };
  paired: string;
  faded: string;
  visuals?: {
    workedExample?: VisualSpec;
    paired?: VisualSpec;
    faded?: VisualSpec;
  };
  /**
   * Optional SECOND teaching cycle (Wave 1: G3 U07/U08 lessons whose items
   * 6–10 teach a second skill). Same shape as the cycle above; rendered by
   * TeachingCycle after the first cycle's faded card, before practice.
   */
  teaching2?: {
    workedExample: string;
    selfExplanation: { prompt: string; choices: string[]; answer: string };
    paired: string;
    faded: string;
    visuals?: {
      workedExample?: VisualSpec;
      paired?: VisualSpec;
      faded?: VisualSpec;
    };
  };
}

export interface VocabTerm {
  term: string;
  def: string;
}

export interface LessonContent {
  lesson: Lesson;
  goal: string;
  vocab: VocabTerm[];
  teaching: Teaching;
  items: PracticeItem[];
}

// F1 teaching cycle — Chunk A of F1 v2 (the /learn/u04/f1 page renders the
// same worked example in its tabs; this is the registry form of it).
const F1_TEACHING: Teaching = {
  workedExample:
    "5 granola bars shared equally among 8 students. Step 1: What is shared? 5 bars → the amount shared is the numerator. Step 2: How many share? 8 students → the number sharing is the denominator. Step 3: Write it: 5 ÷ 8 = 5/8 of a bar each. Model both ways: bars cut into eighths (each student collects 5 eighths), and 5/8 placed on a 0–2 number line marked in eighths — one number, two pictures.",
  selfExplanation: {
    prompt: "Why is 8 the denominator in 5/8?",
    choices: ["8 bars are shared", "8 students are sharing", "8 pieces were left over"],
    answer: "8 students are sharing",
  },
  paired: "Paired problem (worked example still visible): 3 bars shared equally among 8 students. → 3 ÷ 8 = 3/8 of a bar each.",
  faded:
    "7 muffins shared equally among 8 kids. How much muffin does each kid get? Write it as a fraction before you check, then finish this sentence: each kid gets ___ of a muffin, because 7 is the amount shared and 8 is ___.",
};

function build(id: string, goal: string, vocab: VocabTerm[], teaching: Teaching, items: PracticeItem[]): LessonContent {
  const lesson = U04_LESSONS.find((l) => l.id === id);
  if (!lesson) throw new Error(`Unknown U04 lesson id: ${id}`);
  return { lesson, goal, vocab, teaching, items };
}

export const LESSON_CONTENT: Record<string, LessonContent> = {
  f1: build("f1", F1_GOAL, F1_VOCAB, F1_TEACHING, F1_ITEMS),
  f2: build("f2", F2_GOAL, F2_VOCAB, F2_TEACHING, F2_ITEMS),
  f3: build("f3", F3_GOAL, F3_VOCAB, F3_TEACHING, F3_ITEMS),
  f4: build("f4", F4_GOAL, F4_VOCAB, F4_TEACHING, F4_ITEMS),
  f5: build("f5", F5_GOAL, F5_VOCAB, F5_TEACHING, F5_ITEMS),
  f6: build("f6", F6_GOAL, F6_VOCAB, F6_TEACHING, F6_ITEMS),
  f7: build("f7", F7_GOAL, F7_VOCAB, F7_TEACHING, F7_ITEMS),
  f8: build("f8", F8_GOAL, F8_VOCAB, F8_TEACHING, F8_ITEMS),
  f9: build("f9", F9_GOAL, F9_VOCAB, F9_TEACHING, F9_ITEMS),
  f10: build("f10", F10_GOAL, F10_VOCAB, F10_TEACHING, F10_ITEMS),
  f11: build("f11", F11_GOAL, F11_VOCAB, F11_TEACHING, F11_ITEMS),
};

export const ALL_LESSON_IDS: string[] = U04_LESSONS.map((l) => l.id);

export function getLesson(id: string): LessonContent | undefined {
  return LESSON_CONTENT[id];
}

/** Item numbers flagged as mastery gates for a lesson's practice set. */
export function gateItemsOf(items: PracticeItem[]): number[] {
  return items.filter((i) => i.gate).map((i) => i.n);
}
