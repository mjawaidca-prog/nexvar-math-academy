// Unit U06 Algebra: Expressions & Equations - lesson registry
// Data transcribed from curriculum/content/U06-L1..L6 and U06-QUIZ-A-and-B.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { U06L1_GOAL, U06L1_ITEMS, U06L1_TEACHING, U06L1_VOCAB } from "./l1";
import { U06L2_GOAL, U06L2_ITEMS, U06L2_TEACHING, U06L2_VOCAB } from "./l2";
import { U06L3_GOAL, U06L3_ITEMS, U06L3_TEACHING, U06L3_VOCAB } from "./l3";
import { U06L4_GOAL, U06L4_ITEMS, U06L4_TEACHING, U06L4_VOCAB } from "./l4";
import { U06L5_GOAL, U06L5_ITEMS, U06L5_TEACHING, U06L5_VOCAB } from "./l5";
import { U06L6_GOAL, U06L6_ITEMS, U06L6_TEACHING, U06L6_VOCAB } from "./l6";
import { U06_QUIZA_ITEMS } from "./quiza";
import { U06_QUIZB_ITEMS } from "./quizb";

export const U06_META = {
  unitId: "u06",
  unitSlug: "u06",
  title: "Algebra: Expressions & Equations",
  outcome: "AB-MAT6-A1",
  badge: "Algebra",
};

export const U06_LESSONS: Lesson[] = [
  { id: "u06-1", code: "L1", title: "Order of operations: parentheses first", outcome: "AB-MAT6-A1" },
  { id: "u06-2", code: "L2", title: "Order of operations: powers", outcome: "AB-MAT6-A1" },
  { id: "u06-3", code: "L3", title: "Like terms", outcome: "AB-MAT6-A1" },
  { id: "u06-4", code: "L4", title: "Rearranging expressions: commutative, associative, distributive", outcome: "AB-MAT6-A1" },
  { id: "u06-5", code: "L5", title: "Simplifying both sides of an equation", outcome: "AB-MAT6-A1" },
  { id: "u06-6", code: "L6", title: "Solving and verifying one- and two-step equations", outcome: "AB-MAT6-A1" },
];

export interface U06LessonData {
  goal: string;
  vocab: { term: string; def: string }[];
  teaching: {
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
  items: PracticeItem[];
}

export const U06_DATA: Record<string, U06LessonData> = {
  "u06-1": { goal: U06L1_GOAL, vocab: U06L1_VOCAB, teaching: U06L1_TEACHING, items: U06L1_ITEMS },
  "u06-2": { goal: U06L2_GOAL, vocab: U06L2_VOCAB, teaching: U06L2_TEACHING, items: U06L2_ITEMS },
  "u06-3": { goal: U06L3_GOAL, vocab: U06L3_VOCAB, teaching: U06L3_TEACHING, items: U06L3_ITEMS },
  "u06-4": { goal: U06L4_GOAL, vocab: U06L4_VOCAB, teaching: U06L4_TEACHING, items: U06L4_ITEMS },
  "u06-5": { goal: U06L5_GOAL, vocab: U06L5_VOCAB, teaching: U06L5_TEACHING, items: U06L5_ITEMS },
  "u06-6": { goal: U06L6_GOAL, vocab: U06L6_VOCAB, teaching: U06L6_TEACHING, items: U06L6_ITEMS },
};

export const U06_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: U06_QUIZA_ITEMS,
  B: U06_QUIZB_ITEMS,
};
