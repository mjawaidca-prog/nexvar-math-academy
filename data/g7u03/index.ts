// Unit G7U03 Adding & Subtracting Fractions - lesson registry
// Data transcribed from curriculum/content/G7U03-L1..L5 and G7U03-QUIZ-A-and-B.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G7U03L1_GOAL, G7U03L1_ITEMS, G7U03L1_TEACHING, G7U03L1_VOCAB } from "./l1";
import { G7U03L2_GOAL, G7U03L2_ITEMS, G7U03L2_TEACHING, G7U03L2_VOCAB } from "./l2";
import { G7U03L3_GOAL, G7U03L3_ITEMS, G7U03L3_TEACHING, G7U03L3_VOCAB } from "./l3";
import { G7U03L4_GOAL, G7U03L4_ITEMS, G7U03L4_TEACHING, G7U03L4_VOCAB } from "./l4";
import { G7U03L5_GOAL, G7U03L5_ITEMS, G7U03L5_TEACHING, G7U03L5_VOCAB } from "./l5";
import { G7U03_QUIZA_ITEMS } from "./quiza";
import { G7U03_QUIZB_ITEMS } from "./quizb";

export const G7U03_META = {
  unitId: "g7u03",
  unitSlug: "g7u03",
  title: "Adding & Subtracting Fractions",
  outcome: "AB-G7-N5",
  badge: "Fraction Operations",
};

export const G7U03_LESSONS: Lesson[] = [
  { id: "g7u03-1", code: "L1", title: "Adding fractions: like and unlike denominators", outcome: "AB-G7-N5" },
  { id: "g7u03-2", code: "L2", title: "Adding mixed numbers", outcome: "AB-G7-N5" },
  { id: "g7u03-3", code: "L3", title: "Subtracting fractions: like and unlike denominators", outcome: "AB-G7-N5" },
  { id: "g7u03-4", code: "L4", title: "Subtracting mixed numbers (regrouping)", outcome: "AB-G7-N5" },
  { id: "g7u03-5", code: "L5", title: "Fraction problem solving", outcome: "AB-G7-N5" },
];

export interface G7U03LessonData {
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

export const G7U03_DATA: Record<string, G7U03LessonData> = {
  "g7u03-1": { goal: G7U03L1_GOAL, vocab: G7U03L1_VOCAB, teaching: G7U03L1_TEACHING, items: G7U03L1_ITEMS },
  "g7u03-2": { goal: G7U03L2_GOAL, vocab: G7U03L2_VOCAB, teaching: G7U03L2_TEACHING, items: G7U03L2_ITEMS },
  "g7u03-3": { goal: G7U03L3_GOAL, vocab: G7U03L3_VOCAB, teaching: G7U03L3_TEACHING, items: G7U03L3_ITEMS },
  "g7u03-4": { goal: G7U03L4_GOAL, vocab: G7U03L4_VOCAB, teaching: G7U03L4_TEACHING, items: G7U03L4_ITEMS },
  "g7u03-5": { goal: G7U03L5_GOAL, vocab: G7U03L5_VOCAB, teaching: G7U03L5_TEACHING, items: G7U03L5_ITEMS },
};

export const G7U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G7U03_QUIZA_ITEMS,
  B: G7U03_QUIZB_ITEMS,
};
