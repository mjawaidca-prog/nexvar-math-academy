// Unit U03 Decimal Operations - lesson registry
// Data transcribed from curriculum/content/U03-L1..L6 and U03-QUIZ-A-and-B.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { U03L1_GOAL, U03L1_ITEMS, U03L1_TEACHING, U03L1_VOCAB } from "./l1";
import { U03L2_GOAL, U03L2_ITEMS, U03L2_TEACHING, U03L2_VOCAB } from "./l2";
import { U03L3_GOAL, U03L3_ITEMS, U03L3_TEACHING, U03L3_VOCAB } from "./l3";
import { U03L4_GOAL, U03L4_ITEMS, U03L4_TEACHING, U03L4_VOCAB } from "./l4";
import { U03L5_GOAL, U03L5_ITEMS, U03L5_TEACHING, U03L5_VOCAB } from "./l5";
import { U03L6_GOAL, U03L6_ITEMS, U03L6_TEACHING, U03L6_VOCAB } from "./l6";
import { U03_QUIZA_ITEMS } from "./quiza";
import { U03_QUIZB_ITEMS } from "./quizb";

export const U03_META = {
  unitId: "u03",
  unitSlug: "u03",
  title: "Decimal Operations",
  outcome: "AB-MAT6-N4",
  badge: "Decimals",
};

export const U03_LESSONS: Lesson[] = [
  { id: "u03-1", code: "L1", title: "Multiplying natural numbers: standard algorithm", outcome: "AB-MAT6-N4" },
  { id: "u03-2", code: "L2", title: "Dividing natural numbers: standard algorithm and remainders as decimals", outcome: "AB-MAT6-N4" },
  { id: "u03-3", code: "L3", title: "Multiplying decimals", outcome: "AB-MAT6-N4" },
  { id: "u03-4", code: "L4", title: "Dividing decimals", outcome: "AB-MAT6-N4" },
  { id: "u03-5", code: "L5", title: "Estimation: checking if an answer is reasonable", outcome: "AB-MAT6-N4" },
  { id: "u03-6", code: "L6", title: "Multiply/divide problem solving (including money)", outcome: "AB-MAT6-N4" },
];

export interface U03LessonData {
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

export const U03_DATA: Record<string, U03LessonData> = {
  "u03-1": { goal: U03L1_GOAL, vocab: U03L1_VOCAB, teaching: U03L1_TEACHING, items: U03L1_ITEMS },
  "u03-2": { goal: U03L2_GOAL, vocab: U03L2_VOCAB, teaching: U03L2_TEACHING, items: U03L2_ITEMS },
  "u03-3": { goal: U03L3_GOAL, vocab: U03L3_VOCAB, teaching: U03L3_TEACHING, items: U03L3_ITEMS },
  "u03-4": { goal: U03L4_GOAL, vocab: U03L4_VOCAB, teaching: U03L4_TEACHING, items: U03L4_ITEMS },
  "u03-5": { goal: U03L5_GOAL, vocab: U03L5_VOCAB, teaching: U03L5_TEACHING, items: U03L5_ITEMS },
  "u03-6": { goal: U03L6_GOAL, vocab: U03L6_VOCAB, teaching: U03L6_TEACHING, items: U03L6_ITEMS },
};

export const U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: U03_QUIZA_ITEMS,
  B: U03_QUIZB_ITEMS,
};
