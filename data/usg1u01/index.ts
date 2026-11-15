// Unit USG1U01 Telling Time to the Hour and Half Hour - lesson registry
// US-only unit. CCSS 1.MD.B.3: tell and write time in hours and half-hours using analog and digital clocks.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG1U01L1_GOAL, USG1U01L1_ITEMS, USG1U01L1_TEACHING, USG1U01L1_VOCAB } from "./l1";
import { USG1U01L2_GOAL, USG1U01L2_ITEMS, USG1U01L2_TEACHING, USG1U01L2_VOCAB } from "./l2";
import { USG1U01_QUIZA_ITEMS } from "./quiza";
import { USG1U01_QUIZB_ITEMS } from "./quizb";

export const USG1U01_META = {
  unitId: "usg1u01",
  unitSlug: "usg1u01",
  title: "Telling Time to the Hour and Half Hour",
  outcome: "US-G1-TIME",
  badge: "Time to the Hour",
};

export const USG1U01_LESSONS: Lesson[] = [
  { id: "usg1u01-1", code: "L1", title: "Telling time to the hour on analog and digital clocks", outcome: "US-G1-TIME" },
  { id: "usg1u01-2", code: "L2", title: "Telling time to the half hour", outcome: "US-G1-TIME" },
];

export interface USG1U01LessonData {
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

export const USG1U01_DATA: Record<string, USG1U01LessonData> = {
  "usg1u01-1": { goal: USG1U01L1_GOAL, vocab: USG1U01L1_VOCAB, teaching: USG1U01L1_TEACHING, items: USG1U01L1_ITEMS },
  "usg1u01-2": { goal: USG1U01L2_GOAL, vocab: USG1U01L2_VOCAB, teaching: USG1U01L2_TEACHING, items: USG1U01L2_ITEMS },
};

export const USG1U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG1U01_QUIZA_ITEMS,
  B: USG1U01_QUIZB_ITEMS,
};
