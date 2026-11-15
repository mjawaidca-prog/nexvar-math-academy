// Unit USG6U01 Dividing Fractions by Fractions - lesson registry
// US-only unit. CCSS: 6.NS.A.1 (L1-L3); L4 folds in 6.RP.A.3d
// (converting measurement units with ratio reasoning).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG6U01L1_GOAL, USG6U01L1_ITEMS, USG6U01L1_TEACHING, USG6U01L1_VOCAB } from "./l1";
import { USG6U01L2_GOAL, USG6U01L2_ITEMS, USG6U01L2_TEACHING, USG6U01L2_VOCAB } from "./l2";
import { USG6U01L3_GOAL, USG6U01L3_ITEMS, USG6U01L3_TEACHING, USG6U01L3_VOCAB } from "./l3";
import { USG6U01L4_GOAL, USG6U01L4_ITEMS, USG6U01L4_TEACHING, USG6U01L4_VOCAB } from "./l4";
import { USG6U01_QUIZA_ITEMS } from "./quiza";
import { USG6U01_QUIZB_ITEMS } from "./quizb";

export const USG6U01_META = {
  unitId: "usg6u01",
  unitSlug: "usg6u01",
  title: "Dividing Fractions by Fractions",
  outcome: "US-G6-FRACTION-DIVISION",
  badge: "Dividing Fractions by Fractions",
};

export const USG6U01_LESSONS: Lesson[] = [
  { id: "usg6u01-1", code: "L1", title: "How many groups fit? Interpreting fraction division", outcome: "US-G6-FRACTION-DIVISION" },
  { id: "usg6u01-2", code: "L2", title: "Computing quotients of fractions with the reciprocal", outcome: "US-G6-FRACTION-DIVISION" },
  { id: "usg6u01-3", code: "L3", title: "Mixed numbers and word problems", outcome: "US-G6-FRACTION-DIVISION" },
  { id: "usg6u01-4", code: "L4", title: "Converting measurement units with ratio reasoning", outcome: "US-G6-FRACTION-DIVISION" },
];

export interface USG6U01LessonData {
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

export const USG6U01_DATA: Record<string, USG6U01LessonData> = {
  "usg6u01-1": { goal: USG6U01L1_GOAL, vocab: USG6U01L1_VOCAB, teaching: USG6U01L1_TEACHING, items: USG6U01L1_ITEMS },
  "usg6u01-2": { goal: USG6U01L2_GOAL, vocab: USG6U01L2_VOCAB, teaching: USG6U01L2_TEACHING, items: USG6U01L2_ITEMS },
  "usg6u01-3": { goal: USG6U01L3_GOAL, vocab: USG6U01L3_VOCAB, teaching: USG6U01L3_TEACHING, items: USG6U01L3_ITEMS },
  "usg6u01-4": { goal: USG6U01L4_GOAL, vocab: USG6U01L4_VOCAB, teaching: USG6U01L4_TEACHING, items: USG6U01L4_ITEMS },
};

export const USG6U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG6U01_QUIZA_ITEMS,
  B: USG6U01_QUIZB_ITEMS,
};
