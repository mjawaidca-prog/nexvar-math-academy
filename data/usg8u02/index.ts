// Unit USG8U02 Bivariate Data - lesson registry
// US-only unit. CCSS 8.SP.A.1-A.4 (scatter plots, association, lines of best
// fit, linear-model interpretation, two-way tables) had ZERO coverage in the
// existing catalogue (band3-notes.md gap list). This unit is also the on-ramp
// to the high-school HSS-ID strand.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG8U02L1_GOAL, USG8U02L1_ITEMS, USG8U02L1_TEACHING, USG8U02L1_VOCAB } from "./l1";
import { USG8U02L2_GOAL, USG8U02L2_ITEMS, USG8U02L2_TEACHING, USG8U02L2_VOCAB } from "./l2";
import { USG8U02L3_GOAL, USG8U02L3_ITEMS, USG8U02L3_TEACHING, USG8U02L3_VOCAB } from "./l3";
import { USG8U02L4_GOAL, USG8U02L4_ITEMS, USG8U02L4_TEACHING, USG8U02L4_VOCAB } from "./l4";
import { USG8U02_QUIZA_ITEMS } from "./quiza";
import { USG8U02_QUIZB_ITEMS } from "./quizb";

export const USG8U02_META = {
  unitId: "usg8u02",
  unitSlug: "usg8u02",
  title: "Bivariate Data",
  outcome: "US-8-BIVARIATE-DATA",
  badge: "Bivariate Data",
};

export const USG8U02_LESSONS: Lesson[] = [
  { id: "usg8u02-1", code: "L1", title: "Scatter plots and association", outcome: "8.SP.A.1" },
  { id: "usg8u02-2", code: "L2", title: "Lines of best fit", outcome: "8.SP.A.2" },
  { id: "usg8u02-3", code: "L3", title: "Using a linear model: slope and intercept", outcome: "8.SP.A.3" },
  { id: "usg8u02-4", code: "L4", title: "Two-way tables and association", outcome: "8.SP.A.4" },
];

export interface USG8U02LessonData {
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

export const USG8U02_DATA: Record<string, USG8U02LessonData> = {
  "usg8u02-1": { goal: USG8U02L1_GOAL, vocab: USG8U02L1_VOCAB, teaching: USG8U02L1_TEACHING, items: USG8U02L1_ITEMS },
  "usg8u02-2": { goal: USG8U02L2_GOAL, vocab: USG8U02L2_VOCAB, teaching: USG8U02L2_TEACHING, items: USG8U02L2_ITEMS },
  "usg8u02-3": { goal: USG8U02L3_GOAL, vocab: USG8U02L3_VOCAB, teaching: USG8U02L3_TEACHING, items: USG8U02L3_ITEMS },
  "usg8u02-4": { goal: USG8U02L4_GOAL, vocab: USG8U02L4_VOCAB, teaching: USG8U02L4_TEACHING, items: USG8U02L4_ITEMS },
};

export const USG8U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG8U02_QUIZA_ITEMS,
  B: USG8U02_QUIZB_ITEMS,
};
