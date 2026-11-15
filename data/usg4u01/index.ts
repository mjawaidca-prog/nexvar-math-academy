// Unit USG4U01 Multiplicative Comparisons - lesson registry
// US-only unit. CCSS: 4.OA.A.1.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG4U01L1_GOAL, USG4U01L1_ITEMS, USG4U01L1_TEACHING, USG4U01L1_VOCAB } from "./l1";
import { USG4U01L2_GOAL, USG4U01L2_ITEMS, USG4U01L2_TEACHING, USG4U01L2_VOCAB } from "./l2";
import { USG4U01_QUIZA_ITEMS } from "./quiza";
import { USG4U01_QUIZB_ITEMS } from "./quizb";

export const USG4U01_META = {
  unitId: "usg4u01",
  unitSlug: "usg4u01",
  title: "Multiplicative Comparisons",
  outcome: "US-G4-COMPARISONS",
  badge: "Multiplicative Comparisons",
};

export const USG4U01_LESSONS: Lesson[] = [
  { id: "usg4u01-1", code: "L1", title: "Equations as comparisons: times as many", outcome: "US-G4-COMPARISONS" },
  { id: "usg4u01-2", code: "L2", title: "Multiplicative comparison word problems", outcome: "US-G4-COMPARISONS" },
];

export interface USG4U01LessonData {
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

export const USG4U01_DATA: Record<string, USG4U01LessonData> = {
  "usg4u01-1": { goal: USG4U01L1_GOAL, vocab: USG4U01L1_VOCAB, teaching: USG4U01L1_TEACHING, items: USG4U01L1_ITEMS },
  "usg4u01-2": { goal: USG4U01L2_GOAL, vocab: USG4U01L2_VOCAB, teaching: USG4U01L2_TEACHING, items: USG4U01L2_ITEMS },
};

export const USG4U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG4U01_QUIZA_ITEMS,
  B: USG4U01_QUIZB_ITEMS,
};
