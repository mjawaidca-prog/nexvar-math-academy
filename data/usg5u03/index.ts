// Unit USG5U03 Line Plots with Fraction Data - lesson registry
// US-only unit. CCSS: 5.MD.B.2.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG5U03L1_GOAL, USG5U03L1_ITEMS, USG5U03L1_TEACHING, USG5U03L1_VOCAB } from "./l1";
import { USG5U03L2_GOAL, USG5U03L2_ITEMS, USG5U03L2_TEACHING, USG5U03L2_VOCAB } from "./l2";
import { USG5U03_QUIZA_ITEMS } from "./quiza";
import { USG5U03_QUIZB_ITEMS } from "./quizb";

export const USG5U03_META = {
  unitId: "usg5u03",
  unitSlug: "usg5u03",
  title: "Line Plots with Fraction Data",
  outcome: "US-G5-LINE-PLOTS",
  badge: "Line Plots with Fraction Data",
};

export const USG5U03_LESSONS: Lesson[] = [
  { id: "usg5u03-1", code: "L1", title: "Make a line plot of measurements in fractions of a unit (5.MD.B.2)", outcome: "US-G5-LINE-PLOTS" },
  { id: "usg5u03-2", code: "L2", title: "Use fraction operations on line-plot data (5.MD.B.2)", outcome: "US-G5-LINE-PLOTS" },
];

export interface USG5U03LessonData {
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

export const USG5U03_DATA: Record<string, USG5U03LessonData> = {
  "usg5u03-1": { goal: USG5U03L1_GOAL, vocab: USG5U03L1_VOCAB, teaching: USG5U03L1_TEACHING, items: USG5U03L1_ITEMS },
  "usg5u03-2": { goal: USG5U03L2_GOAL, vocab: USG5U03L2_VOCAB, teaching: USG5U03L2_TEACHING, items: USG5U03L2_ITEMS },
};

export const USG5U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG5U03_QUIZA_ITEMS,
  B: USG5U03_QUIZB_ITEMS,
};
