// Unit USG2U04 How Much Longer? - lesson registry
// US-only unit. CCSS 2.MD.A.4: measure to determine how much longer one object is than another, expressing the length difference in terms of a standard length unit.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG2U04L1_GOAL, USG2U04L1_ITEMS, USG2U04L1_TEACHING, USG2U04L1_VOCAB } from "./l1";
import { USG2U04L2_GOAL, USG2U04L2_ITEMS, USG2U04L2_TEACHING, USG2U04L2_VOCAB } from "./l2";
import { USG2U04_QUIZA_ITEMS } from "./quiza";
import { USG2U04_QUIZB_ITEMS } from "./quizb";

export const USG2U04_META = {
  unitId: "usg2u04",
  unitSlug: "usg2u04",
  title: "How Much Longer?",
  outcome: "US-G2-COMPARE-LENGTHS",
  badge: "How Much Longer?",
};

export const USG2U04_LESSONS: Lesson[] = [
  { id: "usg2u04-1", code: "L1", title: "Measuring two objects: how much longer?", outcome: "US-G2-COMPARE-LENGTHS" },
  { id: "usg2u04-2", code: "L2", title: "Length difference word problems and comparing three lengths", outcome: "US-G2-COMPARE-LENGTHS" },
];

export interface USG2U04LessonData {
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

export const USG2U04_DATA: Record<string, USG2U04LessonData> = {
  "usg2u04-1": { goal: USG2U04L1_GOAL, vocab: USG2U04L1_VOCAB, teaching: USG2U04L1_TEACHING, items: USG2U04L1_ITEMS },
  "usg2u04-2": { goal: USG2U04L2_GOAL, vocab: USG2U04L2_VOCAB, teaching: USG2U04L2_TEACHING, items: USG2U04L2_ITEMS },
};

export const USG2U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG2U04_QUIZA_ITEMS,
  B: USG2U04_QUIZB_ITEMS,
};
