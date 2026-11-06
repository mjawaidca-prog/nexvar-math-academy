// Unit U09 Patterns & Functions - lesson registry
// Data transcribed from curriculum/content/U09-L1..L5 and U09-QUIZ-A-and-B.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { U09L1_GOAL, U09L1_ITEMS, U09L1_TEACHING, U09L1_VOCAB } from "./l1";
import { U09L2_GOAL, U09L2_ITEMS, U09L2_TEACHING, U09L2_VOCAB } from "./l2";
import { U09L3_GOAL, U09L3_ITEMS, U09L3_TEACHING, U09L3_VOCAB } from "./l3";
import { U09L4_GOAL, U09L4_ITEMS, U09L4_TEACHING, U09L4_VOCAB } from "./l4";
import { U09L5_GOAL, U09L5_ITEMS, U09L5_TEACHING, U09L5_VOCAB } from "./l5";
import { U09_QUIZA_ITEMS } from "./quiza";
import { U09_QUIZB_ITEMS } from "./quizb";

export const U09_META = {
  unitId: "u09",
  unitSlug: "u09",
  title: "Patterns & Functions",
  outcome: "AB-MAT6-P1",
  badge: "Patterns & Functions",
};

export const U09_LESSONS: Lesson[] = [
  { id: "u09-1", code: "L1", title: "Changing quantities: independent and dependent variables", outcome: "AB-MAT6-P1" },
  { id: "u09-2", code: "L2", title: "Tables of values and the function rule", outcome: "AB-MAT6-P1" },
  { id: "u09-3", code: "L3", title: "Functions on the Cartesian plane", outcome: "AB-MAT6-P1" },
  { id: "u09-4", code: "L4", title: "Writing an equation for a function", outcome: "AB-MAT6-P1" },
  { id: "u09-5", code: "L5", title: "Solving with functions: both directions and problem solving", outcome: "AB-MAT6-P1" },
];

export interface U09LessonData {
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
    };
  };
  items: PracticeItem[];
}

export const U09_DATA: Record<string, U09LessonData> = {
  "u09-1": { goal: U09L1_GOAL, vocab: U09L1_VOCAB, teaching: U09L1_TEACHING, items: U09L1_ITEMS },
  "u09-2": { goal: U09L2_GOAL, vocab: U09L2_VOCAB, teaching: U09L2_TEACHING, items: U09L2_ITEMS },
  "u09-3": { goal: U09L3_GOAL, vocab: U09L3_VOCAB, teaching: U09L3_TEACHING, items: U09L3_ITEMS },
  "u09-4": { goal: U09L4_GOAL, vocab: U09L4_VOCAB, teaching: U09L4_TEACHING, items: U09L4_ITEMS },
  "u09-5": { goal: U09L5_GOAL, vocab: U09L5_VOCAB, teaching: U09L5_TEACHING, items: U09L5_ITEMS },
};

export const U09_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: U09_QUIZA_ITEMS,
  B: U09_QUIZB_ITEMS,
};
