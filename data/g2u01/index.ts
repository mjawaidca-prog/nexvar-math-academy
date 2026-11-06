// Unit G2U01 Numbers to 1000: Place Value - lesson registry
// Data transcribed from curriculum/content/G2U01-place-value-1000.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G2U01L1_GOAL, G2U01L1_ITEMS, G2U01L1_TEACHING, G2U01L1_VOCAB } from "./l1";
import { G2U01L2_GOAL, G2U01L2_ITEMS, G2U01L2_TEACHING, G2U01L2_VOCAB } from "./l2";
import { G2U01L3_GOAL, G2U01L3_ITEMS, G2U01L3_TEACHING, G2U01L3_VOCAB } from "./l3";
import { G2U01L4_GOAL, G2U01L4_ITEMS, G2U01L4_TEACHING, G2U01L4_VOCAB } from "./l4";
import { G2U01L5_GOAL, G2U01L5_ITEMS, G2U01L5_TEACHING, G2U01L5_VOCAB } from "./l5";
import { G2U01_QUIZA_ITEMS } from "./quiza";
import { G2U01_QUIZB_ITEMS } from "./quizb";

export const G2U01_META = {
  unitId: "g2u01",
  unitSlug: "g2u01",
  title: "Numbers to 1000: Place Value",
  outcome: "AB-MAT2-N1",
  badge: "Place Value",
};

export const G2U01_LESSONS: Lesson[] = [
  { id: "g2u01-1", code: "L1", title: "Reading and writing numbers to 1000", outcome: "AB-MAT2-N1" },
  { id: "g2u01-2", code: "L2", title: "Place value: hundreds, tens, and ones", outcome: "AB-MAT2-N1" },
  { id: "g2u01-3", code: "L3", title: "Zero the placeholder; building numbers from parts", outcome: "AB-MAT2-N1" },
  { id: "g2u01-4", code: "L4", title: "Numbers on the number line", outcome: "AB-MAT2-N1" },
  { id: "g2u01-5", code: "L5", title: "Counting within 1000 by 1s: forward and backward", outcome: "AB-MAT2-N1" },
];

export interface G2U01LessonData {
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

export const G2U01_DATA: Record<string, G2U01LessonData> = {
  "g2u01-1": { goal: G2U01L1_GOAL, vocab: G2U01L1_VOCAB, teaching: G2U01L1_TEACHING, items: G2U01L1_ITEMS },
  "g2u01-2": { goal: G2U01L2_GOAL, vocab: G2U01L2_VOCAB, teaching: G2U01L2_TEACHING, items: G2U01L2_ITEMS },
  "g2u01-3": { goal: G2U01L3_GOAL, vocab: G2U01L3_VOCAB, teaching: G2U01L3_TEACHING, items: G2U01L3_ITEMS },
  "g2u01-4": { goal: G2U01L4_GOAL, vocab: G2U01L4_VOCAB, teaching: G2U01L4_TEACHING, items: G2U01L4_ITEMS },
  "g2u01-5": { goal: G2U01L5_GOAL, vocab: G2U01L5_VOCAB, teaching: G2U01L5_TEACHING, items: G2U01L5_ITEMS },
};

export const G2U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G2U01_QUIZA_ITEMS,
  B: G2U01_QUIZB_ITEMS,
};
