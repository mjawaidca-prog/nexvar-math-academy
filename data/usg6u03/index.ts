// Unit USG6U03 Inequalities and Absolute Value - lesson registry
// US-only unit. CCSS: 6.EE.B.8 (L1-L2); L3 folds in 6.NS.C.7d
// (distinguishing absolute-value comparisons from order).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG6U03L1_GOAL, USG6U03L1_ITEMS, USG6U03L1_TEACHING, USG6U03L1_VOCAB } from "./l1";
import { USG6U03L2_GOAL, USG6U03L2_ITEMS, USG6U03L2_TEACHING, USG6U03L2_VOCAB } from "./l2";
import { USG6U03L3_GOAL, USG6U03L3_ITEMS, USG6U03L3_TEACHING, USG6U03L3_VOCAB } from "./l3";
import { USG6U03_QUIZA_ITEMS } from "./quiza";
import { USG6U03_QUIZB_ITEMS } from "./quizb";

export const USG6U03_META = {
  unitId: "usg6u03",
  unitSlug: "usg6u03",
  title: "Inequalities and Absolute Value",
  outcome: "US-G6-INEQUALITIES",
  badge: "Inequalities and Absolute Value",
};

export const USG6U03_LESSONS: Lesson[] = [
  { id: "usg6u03-1", code: "L1", title: "Writing inequalities for real-world constraints", outcome: "US-G6-INEQUALITIES" },
  { id: "usg6u03-2", code: "L2", title: "Graphing solutions on number lines and testing values", outcome: "US-G6-INEQUALITIES" },
  { id: "usg6u03-3", code: "L3", title: "Absolute value versus order: debts and cold temperatures", outcome: "US-G6-INEQUALITIES" },
];

export interface USG6U03LessonData {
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

export const USG6U03_DATA: Record<string, USG6U03LessonData> = {
  "usg6u03-1": { goal: USG6U03L1_GOAL, vocab: USG6U03L1_VOCAB, teaching: USG6U03L1_TEACHING, items: USG6U03L1_ITEMS },
  "usg6u03-2": { goal: USG6U03L2_GOAL, vocab: USG6U03L2_VOCAB, teaching: USG6U03L2_TEACHING, items: USG6U03L2_ITEMS },
  "usg6u03-3": { goal: USG6U03L3_GOAL, vocab: USG6U03L3_VOCAB, teaching: USG6U03L3_TEACHING, items: USG6U03L3_ITEMS },
};

export const USG6U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG6U03_QUIZA_ITEMS,
  B: USG6U03_QUIZB_ITEMS,
};
