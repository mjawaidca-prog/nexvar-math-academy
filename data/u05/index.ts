// Unit U05 Ratios, Rates & Percent - lesson registry
// Data transcribed from curriculum/content/U05-L1..L6 and U05-QUIZ-A-and-B.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { U05L1_GOAL, U05L1_ITEMS, U05L1_TEACHING, U05L1_VOCAB } from "./l1";
import { U05L2_GOAL, U05L2_ITEMS, U05L2_TEACHING, U05L2_VOCAB } from "./l2";
import { U05L3_GOAL, U05L3_ITEMS, U05L3_TEACHING, U05L3_VOCAB } from "./l3";
import { U05L4_GOAL, U05L4_ITEMS, U05L4_TEACHING, U05L4_VOCAB } from "./l4";
import { U05L5_GOAL, U05L5_ITEMS, U05L5_TEACHING, U05L5_VOCAB } from "./l5";
import { U05L6_GOAL, U05L6_ITEMS, U05L6_TEACHING, U05L6_VOCAB } from "./l6";
import { U05_QUIZA_ITEMS } from "./quiza";
import { U05_QUIZB_ITEMS } from "./quizb";

export const U05_META = {
  unitId: "u05",
  unitSlug: "u05",
  title: "Ratios, Rates & Percent",
  outcome: "AB-MAT6-N8",
  badge: "Ratios & Percent",
};

export const U05_LESSONS: Lesson[] = [
  { id: "u05-1", code: "L1", title: "Ratios: comparing two quantities", outcome: "AB-MAT6-N8" },
  { id: "u05-2", code: "L2", title: "Equivalent ratios", outcome: "AB-MAT6-N8" },
  { id: "u05-3", code: "L3", title: "Proportions: stating equivalence", outcome: "AB-MAT6-N8" },
  { id: "u05-4", code: "L4", title: "Rates and unit rates", outcome: "AB-MAT6-N8" },
  { id: "u05-5", code: "L5", title: "Unit price and speed", outcome: "AB-MAT6-N8" },
  { id: "u05-6", code: "L6", title: "Percent of a number (within 100 percent)", outcome: "AB-MAT6-N8" },
];

export interface U05LessonData {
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

export const U05_DATA: Record<string, U05LessonData> = {
  "u05-1": { goal: U05L1_GOAL, vocab: U05L1_VOCAB, teaching: U05L1_TEACHING, items: U05L1_ITEMS },
  "u05-2": { goal: U05L2_GOAL, vocab: U05L2_VOCAB, teaching: U05L2_TEACHING, items: U05L2_ITEMS },
  "u05-3": { goal: U05L3_GOAL, vocab: U05L3_VOCAB, teaching: U05L3_TEACHING, items: U05L3_ITEMS },
  "u05-4": { goal: U05L4_GOAL, vocab: U05L4_VOCAB, teaching: U05L4_TEACHING, items: U05L4_ITEMS },
  "u05-5": { goal: U05L5_GOAL, vocab: U05L5_VOCAB, teaching: U05L5_TEACHING, items: U05L5_ITEMS },
  "u05-6": { goal: U05L6_GOAL, vocab: U05L6_VOCAB, teaching: U05L6_TEACHING, items: U05L6_ITEMS },
};

export const U05_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: U05_QUIZA_ITEMS,
  B: U05_QUIZB_ITEMS,
};
