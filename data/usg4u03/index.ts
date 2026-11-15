// Unit USG4U03 Angles That Join and Split - lesson registry
// US-only unit. CCSS: 4.MD.C.7.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG4U03L1_GOAL, USG4U03L1_ITEMS, USG4U03L1_TEACHING, USG4U03L1_VOCAB } from "./l1";
import { USG4U03L2_GOAL, USG4U03L2_ITEMS, USG4U03L2_TEACHING, USG4U03L2_VOCAB } from "./l2";
import { USG4U03_QUIZA_ITEMS } from "./quiza";
import { USG4U03_QUIZB_ITEMS } from "./quizb";

export const USG4U03_META = {
  unitId: "usg4u03",
  unitSlug: "usg4u03",
  title: "Angles That Join and Split",
  outcome: "US-G4-ANGLE-SUMS",
  badge: "Angle Sums",
};

export const USG4U03_LESSONS: Lesson[] = [
  { id: "usg4u03-1", code: "L1", title: "Angle measures add: parts make the whole", outcome: "US-G4-ANGLE-SUMS" },
  { id: "usg4u03-2", code: "L2", title: "Finding unknown angles with equations", outcome: "US-G4-ANGLE-SUMS" },
];

export interface USG4U03LessonData {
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

export const USG4U03_DATA: Record<string, USG4U03LessonData> = {
  "usg4u03-1": { goal: USG4U03L1_GOAL, vocab: USG4U03L1_VOCAB, teaching: USG4U03L1_TEACHING, items: USG4U03L1_ITEMS },
  "usg4u03-2": { goal: USG4U03L2_GOAL, vocab: USG4U03L2_VOCAB, teaching: USG4U03L2_TEACHING, items: USG4U03L2_ITEMS },
};

export const USG4U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG4U03_QUIZA_ITEMS,
  B: USG4U03_QUIZB_ITEMS,
};
