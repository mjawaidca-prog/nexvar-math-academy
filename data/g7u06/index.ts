// Unit G7U06 Algebra: Expressions & Equations - lesson registry
// Data transcribed from curriculum/content/G7U06-L1..L6 and G7U06-QUIZ-A-and-B.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G7U06L1_GOAL, G7U06L1_ITEMS, G7U06L1_TEACHING, G7U06L1_VOCAB } from "./l1";
import { G7U06L2_GOAL, G7U06L2_ITEMS, G7U06L2_TEACHING, G7U06L2_VOCAB } from "./l2";
import { G7U06L3_GOAL, G7U06L3_ITEMS, G7U06L3_TEACHING, G7U06L3_VOCAB } from "./l3";
import { G7U06L4_GOAL, G7U06L4_ITEMS, G7U06L4_TEACHING, G7U06L4_VOCAB } from "./l4";
import { G7U06L5_GOAL, G7U06L5_ITEMS, G7U06L5_TEACHING, G7U06L5_VOCAB } from "./l5";
import { G7U06L6_GOAL, G7U06L6_ITEMS, G7U06L6_TEACHING, G7U06L6_VOCAB } from "./l6";
import { G7U06_QUIZA_ITEMS } from "./quiza";
import { G7U06_QUIZB_ITEMS } from "./quizb";

export const G7U06_META = {
  unitId: "g7u06",
  unitSlug: "g7u06",
  title: "Algebra: Expressions & Equations",
  outcome: "AB-G7-PR3-PR7",
  badge: "Equations",
};

export const G7U06_LESSONS: Lesson[] = [
  { id: "g7u06-1", code: "L1", title: "Expression or equation?", outcome: "AB-G7-PR4" },
  { id: "g7u06-2", code: "L2", title: "Evaluating expressions", outcome: "AB-G7-PR5" },
  { id: "g7u06-3", code: "L3", title: "Preservation of equality", outcome: "AB-G7-PR3" },
  { id: "g7u06-4", code: "L4", title: "One-step equations: x + a = b (integers)", outcome: "AB-G7-PR6" },
  { id: "g7u06-5", code: "L5", title: "One-step equations: ax = b and x/a = b", outcome: "AB-G7-PR7" },
  { id: "g7u06-6", code: "L6", title: "Two-step equations: ax + b = c", outcome: "AB-G7-PR7" },
];

export interface G7U06LessonData {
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

export const G7U06_DATA: Record<string, G7U06LessonData> = {
  "g7u06-1": { goal: G7U06L1_GOAL, vocab: G7U06L1_VOCAB, teaching: G7U06L1_TEACHING, items: G7U06L1_ITEMS },
  "g7u06-2": { goal: G7U06L2_GOAL, vocab: G7U06L2_VOCAB, teaching: G7U06L2_TEACHING, items: G7U06L2_ITEMS },
  "g7u06-3": { goal: G7U06L3_GOAL, vocab: G7U06L3_VOCAB, teaching: G7U06L3_TEACHING, items: G7U06L3_ITEMS },
  "g7u06-4": { goal: G7U06L4_GOAL, vocab: G7U06L4_VOCAB, teaching: G7U06L4_TEACHING, items: G7U06L4_ITEMS },
  "g7u06-5": { goal: G7U06L5_GOAL, vocab: G7U06L5_VOCAB, teaching: G7U06L5_TEACHING, items: G7U06L5_ITEMS },
  "g7u06-6": { goal: G7U06L6_GOAL, vocab: G7U06L6_VOCAB, teaching: G7U06L6_TEACHING, items: G7U06L6_ITEMS },
};

export const G7U06_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G7U06_QUIZA_ITEMS,
  B: G7U06_QUIZB_ITEMS,
};
