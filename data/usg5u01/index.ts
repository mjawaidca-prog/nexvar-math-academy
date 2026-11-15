// Unit USG5U01 Dividing with Unit Fractions - lesson registry
// US-only unit. CCSS: 5.NF.B.7 (a/b/c).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG5U01L1_GOAL, USG5U01L1_ITEMS, USG5U01L1_TEACHING, USG5U01L1_VOCAB } from "./l1";
import { USG5U01L2_GOAL, USG5U01L2_ITEMS, USG5U01L2_TEACHING, USG5U01L2_VOCAB } from "./l2";
import { USG5U01L3_GOAL, USG5U01L3_ITEMS, USG5U01L3_TEACHING, USG5U01L3_VOCAB } from "./l3";
import { USG5U01_QUIZA_ITEMS } from "./quiza";
import { USG5U01_QUIZB_ITEMS } from "./quizb";

export const USG5U01_META = {
  unitId: "usg5u01",
  unitSlug: "usg5u01",
  title: "Dividing with Unit Fractions",
  outcome: "US-G5-UNIT-FRACTION-DIVISION",
  badge: "Dividing with Unit Fractions",
};

export const USG5U01_LESSONS: Lesson[] = [
  { id: "usg5u01-1", code: "L1", title: "Divide a unit fraction by a whole number (5.NF.B.7a)", outcome: "US-G5-UNIT-FRACTION-DIVISION" },
  { id: "usg5u01-2", code: "L2", title: "Divide a whole number by a unit fraction (5.NF.B.7b)", outcome: "US-G5-UNIT-FRACTION-DIVISION" },
  { id: "usg5u01-3", code: "L3", title: "Word problems both ways, checked by multiplication (5.NF.B.7c)", outcome: "US-G5-UNIT-FRACTION-DIVISION" },
];

export interface USG5U01LessonData {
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

export const USG5U01_DATA: Record<string, USG5U01LessonData> = {
  "usg5u01-1": { goal: USG5U01L1_GOAL, vocab: USG5U01L1_VOCAB, teaching: USG5U01L1_TEACHING, items: USG5U01L1_ITEMS },
  "usg5u01-2": { goal: USG5U01L2_GOAL, vocab: USG5U01L2_VOCAB, teaching: USG5U01L2_TEACHING, items: USG5U01L2_ITEMS },
  "usg5u01-3": { goal: USG5U01L3_GOAL, vocab: USG5U01L3_VOCAB, teaching: USG5U01L3_TEACHING, items: USG5U01L3_ITEMS },
};

export const USG5U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG5U01_QUIZA_ITEMS,
  B: USG5U01_QUIZB_ITEMS,
};
