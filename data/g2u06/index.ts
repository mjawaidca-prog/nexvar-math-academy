// Unit G2U06 Unit Fractions - lesson registry
// Data transcribed from curriculum/content/G2U06-unit-fractions.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G2U06L1_GOAL, G2U06L1_ITEMS, G2U06L1_TEACHING, G2U06L1_VOCAB } from "./l1";
import { G2U06L2_GOAL, G2U06L2_ITEMS, G2U06L2_TEACHING, G2U06L2_VOCAB } from "./l2";
import { G2U06L3_GOAL, G2U06L3_ITEMS, G2U06L3_TEACHING, G2U06L3_VOCAB } from "./l3";
import { G2U06L4_GOAL, G2U06L4_ITEMS, G2U06L4_TEACHING, G2U06L4_VOCAB } from "./l4";
import { G2U06_QUIZA_ITEMS } from "./quiza";
import { G2U06_QUIZB_ITEMS } from "./quizb";

export const G2U06_META = {
  unitId: "g2u06",
  unitSlug: "g2u06",
  title: "Unit Fractions",
  outcome: "AB-MAT2-2N3",
  badge: "Unit Fractions",
};

export const G2U06_LESSONS: Lesson[] = [
  { id: "g2u06-1", code: "L1", title: "Equal parts: partitioning a whole", outcome: "AB-MAT2-2N3" },
  { id: "g2u06-2", code: "L2", title: "Naming unit fractions: halves, thirds, fourths, to tenths", outcome: "AB-MAT2-2N3" },
  { id: "g2u06-3", code: "L3", title: "Comparing unit fractions", outcome: "AB-MAT2-2N3" },
  { id: "g2u06-4", code: "L4", title: "One whole from unit fractions; unit fractions of a set", outcome: "AB-MAT2-2N3" },
];

export interface G2U06LessonData {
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

export const G2U06_DATA: Record<string, G2U06LessonData> = {
  "g2u06-1": { goal: G2U06L1_GOAL, vocab: G2U06L1_VOCAB, teaching: G2U06L1_TEACHING, items: G2U06L1_ITEMS },
  "g2u06-2": { goal: G2U06L2_GOAL, vocab: G2U06L2_VOCAB, teaching: G2U06L2_TEACHING, items: G2U06L2_ITEMS },
  "g2u06-3": { goal: G2U06L3_GOAL, vocab: G2U06L3_VOCAB, teaching: G2U06L3_TEACHING, items: G2U06L3_ITEMS },
  "g2u06-4": { goal: G2U06L4_GOAL, vocab: G2U06L4_VOCAB, teaching: G2U06L4_TEACHING, items: G2U06L4_ITEMS },
};

export const G2U06_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G2U06_QUIZA_ITEMS,
  B: G2U06_QUIZB_ITEMS,
};
