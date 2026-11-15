// Unit USALG1U03 Statistics: Two-Way Tables, Scatter Plots and Standard Deviation - registry
// US Algebra I unit. CCSS codes covered: HSS-ID.B.5, HSS-ID.B.6, HSS-ID.C.7,
// HSS-ID.C.8, HSS-ID.C.9, HSS-ID.A.4.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USALG1U03L1_GOAL, USALG1U03L1_ITEMS, USALG1U03L1_TEACHING, USALG1U03L1_VOCAB } from "./l1";
import { USALG1U03L2_GOAL, USALG1U03L2_ITEMS, USALG1U03L2_TEACHING, USALG1U03L2_VOCAB } from "./l2";
import { USALG1U03L3_GOAL, USALG1U03L3_ITEMS, USALG1U03L3_TEACHING, USALG1U03L3_VOCAB } from "./l3";
import { USALG1U03_QUIZA_ITEMS } from "./quiza";
import { USALG1U03_QUIZB_ITEMS } from "./quizb";

export const USALG1U03_META = {
  unitId: "usalg1u03",
  unitSlug: "usalg1u03",
  title: "Statistics: Two-Way Tables, Scatter Plots and Standard Deviation",
  outcome: "HSS-ID",
  badge: "Statistics & Data",
};

export const USALG1U03_LESSONS: Lesson[] = [
  { id: "usalg1u03-1", code: "L1", title: "Two-way tables and relative frequencies", outcome: "HSS-ID.B.5" },
  { id: "usalg1u03-2", code: "L2", title: "Scatter plots and linear models", outcome: "HSS-ID.B.6, HSS-ID.C.7" },
  { id: "usalg1u03-3", code: "L3", title: "Correlation, causation and standard deviation", outcome: "HSS-ID.C.8, HSS-ID.C.9, HSS-ID.A.4" },
];

export interface USALG1U03LessonData {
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

export const USALG1U03_DATA: Record<string, USALG1U03LessonData> = {
  "usalg1u03-1": { goal: USALG1U03L1_GOAL, vocab: USALG1U03L1_VOCAB, teaching: USALG1U03L1_TEACHING, items: USALG1U03L1_ITEMS },
  "usalg1u03-2": { goal: USALG1U03L2_GOAL, vocab: USALG1U03L2_VOCAB, teaching: USALG1U03L2_TEACHING, items: USALG1U03L2_ITEMS },
  "usalg1u03-3": { goal: USALG1U03L3_GOAL, vocab: USALG1U03L3_VOCAB, teaching: USALG1U03L3_TEACHING, items: USALG1U03L3_ITEMS },
};

export const USALG1U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USALG1U03_QUIZA_ITEMS,
  B: USALG1U03_QUIZB_ITEMS,
};
