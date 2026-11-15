// Unit USG4U02 Line Plots of Fractional Measurements - lesson registry
// US-only unit. CCSS: 4.MD.B.4. This unit also delivers the 3.MD.B.4
// measurement-data expectation (measurements in halves and fourths of an
// inch) - see VERIFIED.md.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG4U02L1_GOAL, USG4U02L1_ITEMS, USG4U02L1_TEACHING, USG4U02L1_VOCAB } from "./l1";
import { USG4U02L2_GOAL, USG4U02L2_ITEMS, USG4U02L2_TEACHING, USG4U02L2_VOCAB } from "./l2";
import { USG4U02_QUIZA_ITEMS } from "./quiza";
import { USG4U02_QUIZB_ITEMS } from "./quizb";

export const USG4U02_META = {
  unitId: "usg4u02",
  unitSlug: "usg4u02",
  title: "Line Plots of Fractional Measurements",
  outcome: "US-G4-LINE-PLOTS",
  badge: "Line Plots",
};

export const USG4U02_LESSONS: Lesson[] = [
  { id: "usg4u02-1", code: "L1", title: "Measuring to halves and fourths and building a line plot", outcome: "US-G4-LINE-PLOTS" },
  { id: "usg4u02-2", code: "L2", title: "Adding and subtracting with line-plot data", outcome: "US-G4-LINE-PLOTS" },
];

export interface USG4U02LessonData {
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

export const USG4U02_DATA: Record<string, USG4U02LessonData> = {
  "usg4u02-1": { goal: USG4U02L1_GOAL, vocab: USG4U02L1_VOCAB, teaching: USG4U02L1_TEACHING, items: USG4U02L1_ITEMS },
  "usg4u02-2": { goal: USG4U02L2_GOAL, vocab: USG4U02L2_VOCAB, teaching: USG4U02L2_TEACHING, items: USG4U02L2_ITEMS },
};

export const USG4U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG4U02_QUIZA_ITEMS,
  B: USG4U02_QUIZB_ITEMS,
};
