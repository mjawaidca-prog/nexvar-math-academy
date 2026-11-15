// Unit USG2U01 Telling Time to Five Minutes - lesson registry
// US-only unit. CCSS 2.MD.C.7: tell and write time from analog and digital clocks to the nearest five minutes, using a.m. and p.m.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG2U01L1_GOAL, USG2U01L1_ITEMS, USG2U01L1_TEACHING, USG2U01L1_VOCAB } from "./l1";
import { USG2U01L2_GOAL, USG2U01L2_ITEMS, USG2U01L2_TEACHING, USG2U01L2_VOCAB } from "./l2";
import { USG2U01_QUIZA_ITEMS } from "./quiza";
import { USG2U01_QUIZB_ITEMS } from "./quizb";

export const USG2U01_META = {
  unitId: "usg2u01",
  unitSlug: "usg2u01",
  title: "Telling Time to Five Minutes",
  outcome: "US-G2-TIME",
  badge: "Time to Five Minutes",
};

export const USG2U01_LESSONS: Lesson[] = [
  { id: "usg2u01-1", code: "L1", title: "Telling time to the nearest five minutes", outcome: "US-G2-TIME" },
  { id: "usg2u01-2", code: "L2", title: "a.m. and p.m.: which half of the day?", outcome: "US-G2-TIME" },
];

export interface USG2U01LessonData {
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

export const USG2U01_DATA: Record<string, USG2U01LessonData> = {
  "usg2u01-1": { goal: USG2U01L1_GOAL, vocab: USG2U01L1_VOCAB, teaching: USG2U01L1_TEACHING, items: USG2U01L1_ITEMS },
  "usg2u01-2": { goal: USG2U01L2_GOAL, vocab: USG2U01L2_VOCAB, teaching: USG2U01L2_TEACHING, items: USG2U01L2_ITEMS },
};

export const USG2U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG2U01_QUIZA_ITEMS,
  B: USG2U01_QUIZB_ITEMS,
};
