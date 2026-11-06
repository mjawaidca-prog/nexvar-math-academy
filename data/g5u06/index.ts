// Unit G5U06 Adding & Subtracting Fractions - lesson registry
// Data transcribed from curriculum/content/G5U06-fraction-add-subtract.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G5U06L1_GOAL, G5U06L1_ITEMS, G5U06L1_TEACHING, G5U06L1_VOCAB } from "./l1";
import { G5U06L2_GOAL, G5U06L2_ITEMS, G5U06L2_TEACHING, G5U06L2_VOCAB } from "./l2";
import { G5U06L3_GOAL, G5U06L3_ITEMS, G5U06L3_TEACHING, G5U06L3_VOCAB } from "./l3";
import { G5U06L4_GOAL, G5U06L4_ITEMS, G5U06L4_TEACHING, G5U06L4_VOCAB } from "./l4";
import { G5U06L5_GOAL, G5U06L5_ITEMS, G5U06L5_TEACHING, G5U06L5_VOCAB } from "./l5";
import { G5U06_QUIZA_ITEMS } from "./quiza";
import { G5U06_QUIZB_ITEMS } from "./quizb";

export const G5U06_META = {
  unitId: "g5u06",
  unitSlug: "g5u06",
  title: "Adding & Subtracting Fractions",
  outcome: "AB-G5-5N6",
  badge: "Fraction Sums",
};

export const G5U06_LESSONS: Lesson[] = [
  { id: "g5u06-1", code: "L1", title: "Adding fractions with common denominators", outcome: "AB-G5-5N6" },
  { id: "g5u06-2", code: "L2", title: "Subtracting fractions with common denominators", outcome: "AB-G5-5N6" },
  { id: "g5u06-3", code: "L3", title: "Adding mixed numbers (common denominators)", outcome: "AB-G5-5N6" },
  { id: "g5u06-4", code: "L4", title: "Subtracting mixed numbers, including regrouping (common denominators)", outcome: "AB-G5-5N6" },
  { id: "g5u06-5", code: "L5", title: "Fraction problem-solving clinic (results simplified)", outcome: "AB-G5-5N6" },
];

export interface G5U06LessonData {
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

export const G5U06_DATA: Record<string, G5U06LessonData> = {
  "g5u06-1": { goal: G5U06L1_GOAL, vocab: G5U06L1_VOCAB, teaching: G5U06L1_TEACHING, items: G5U06L1_ITEMS },
  "g5u06-2": { goal: G5U06L2_GOAL, vocab: G5U06L2_VOCAB, teaching: G5U06L2_TEACHING, items: G5U06L2_ITEMS },
  "g5u06-3": { goal: G5U06L3_GOAL, vocab: G5U06L3_VOCAB, teaching: G5U06L3_TEACHING, items: G5U06L3_ITEMS },
  "g5u06-4": { goal: G5U06L4_GOAL, vocab: G5U06L4_VOCAB, teaching: G5U06L4_TEACHING, items: G5U06L4_ITEMS },
  "g5u06-5": { goal: G5U06L5_GOAL, vocab: G5U06L5_VOCAB, teaching: G5U06L5_TEACHING, items: G5U06L5_ITEMS },
};

export const G5U06_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G5U06_QUIZA_ITEMS,
  B: G5U06_QUIZB_ITEMS,
};
