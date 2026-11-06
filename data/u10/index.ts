// Unit U10 Data & Relative Frequency - lesson registry
// Data transcribed from curriculum/content/U10-L1..L5 and U10-QUIZ-A-and-B.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { U10L1_GOAL, U10L1_ITEMS, U10L1_TEACHING, U10L1_VOCAB } from "./l1";
import { U10L2_GOAL, U10L2_ITEMS, U10L2_TEACHING, U10L2_VOCAB } from "./l2";
import { U10L3_GOAL, U10L3_ITEMS, U10L3_TEACHING, U10L3_VOCAB } from "./l3";
import { U10L4_GOAL, U10L4_ITEMS, U10L4_TEACHING, U10L4_VOCAB } from "./l4";
import { U10L5_GOAL, U10L5_ITEMS, U10L5_TEACHING, U10L5_VOCAB } from "./l5";
import { U10_QUIZA_ITEMS } from "./quiza";
import { U10_QUIZB_ITEMS } from "./quizb";

export const U10_META = {
  unitId: "u10",
  unitSlug: "u10",
  title: "Data & Relative Frequency",
  outcome: "AB-MAT6-S1",
  badge: "Relative Frequency",
};

export const U10_LESSONS: Lesson[] = [
  { id: "u10-1", code: "L1", title: "Frequency and relative frequency", outcome: "AB-MAT6-S1" },
  { id: "u10-2", code: "L2", title: "Expressing relative frequency: fraction, decimal, percent", outcome: "AB-MAT6-S1" },
  { id: "u10-3", code: "L3", title: "Equally likely outcomes and experiments", outcome: "AB-MAT6-S1" },
  { id: "u10-4", code: "L4", title: "Predicting likelihood from relative frequency", outcome: "AB-MAT6-S1" },
  { id: "u10-5", code: "L5", title: "Sample size: why more trials give a better estimate", outcome: "AB-MAT6-S1" },
];

export interface U10LessonData {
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

export const U10_DATA: Record<string, U10LessonData> = {
  "u10-1": { goal: U10L1_GOAL, vocab: U10L1_VOCAB, teaching: U10L1_TEACHING, items: U10L1_ITEMS },
  "u10-2": { goal: U10L2_GOAL, vocab: U10L2_VOCAB, teaching: U10L2_TEACHING, items: U10L2_ITEMS },
  "u10-3": { goal: U10L3_GOAL, vocab: U10L3_VOCAB, teaching: U10L3_TEACHING, items: U10L3_ITEMS },
  "u10-4": { goal: U10L4_GOAL, vocab: U10L4_VOCAB, teaching: U10L4_TEACHING, items: U10L4_ITEMS },
  "u10-5": { goal: U10L5_GOAL, vocab: U10L5_VOCAB, teaching: U10L5_TEACHING, items: U10L5_ITEMS },
};

export const U10_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: U10_QUIZA_ITEMS,
  B: U10_QUIZB_ITEMS,
};
