// Unit ON9U02 Scatter Plots, Correlation and Regression - lesson registry
// ON-only unit. ON outcome D1.3 (Grade 9 / MTH1W Data).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ON9U02L1_GOAL, ON9U02L1_ITEMS, ON9U02L1_TEACHING, ON9U02L1_VOCAB } from "./l1";
import { ON9U02L2_GOAL, ON9U02L2_ITEMS, ON9U02L2_TEACHING, ON9U02L2_VOCAB } from "./l2";
import { ON9U02_QUIZA_ITEMS } from "./quiza";
import { ON9U02_QUIZB_ITEMS } from "./quizb";

export const ON9U02_META = {
  unitId: "on9u02",
  unitSlug: "on9u02",
  title: "Scatter Plots, Correlation and Regression",
  outcome: "ON-D1.3",
  badge: "Data Modeller",
};

export const ON9U02_LESSONS: Lesson[] = [
  { id: "on9u02-1", code: "L1", title: "Scatter plots and correlation: strength, direction and outliers", outcome: "ON-D1.3" },
  { id: "on9u02-2", code: "L2", title: "Lines of best fit: predicting with a linear model", outcome: "ON-D1.3" },
];

export interface ON9U02LessonData {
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

export const ON9U02_DATA: Record<string, ON9U02LessonData> = {
  "on9u02-1": { goal: ON9U02L1_GOAL, vocab: ON9U02L1_VOCAB, teaching: ON9U02L1_TEACHING, items: ON9U02L1_ITEMS },
  "on9u02-2": { goal: ON9U02L2_GOAL, vocab: ON9U02L2_VOCAB, teaching: ON9U02L2_TEACHING, items: ON9U02L2_ITEMS },
};

export const ON9U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ON9U02_QUIZA_ITEMS,
  B: ON9U02_QUIZB_ITEMS,
};
