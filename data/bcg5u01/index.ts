// Unit BCG5U01 Financial Literacy: Plans and Budgets (BC Grade 5)
// BC Content statement: "financial literacy" (curriculum.gov.bc.ca, Grade 5)

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { BCG5U01L1_GOAL, BCG5U01L1_ITEMS, BCG5U01L1_TEACHING, BCG5U01L1_VOCAB } from "./l1";
import { BCG5U01_QUIZA_ITEMS } from "./quiza";
import { BCG5U01_QUIZB_ITEMS } from "./quizb";

export const BCG5U01_META = {
  unitId: "bcg5u01",
  unitSlug: "bcg5u01",
  title: "Financial Literacy: Plans and Budgets",
  outcome: "BC-5-FINLIT",
  badge: "Financial Literacy",
};

export const BCG5U01_LESSONS: Lesson[] = [
  { id: "bcg5u01-1", code: "L1", title: "Simple financial plans and budgets: income, expenses, and saving toward a goal", outcome: "BC-5-FINLIT" },
];

export interface BCG5U01LessonData {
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

export const BCG5U01_DATA: Record<string, BCG5U01LessonData> = {
  "bcg5u01-1": { goal: BCG5U01L1_GOAL, vocab: BCG5U01L1_VOCAB, teaching: BCG5U01L1_TEACHING, items: BCG5U01L1_ITEMS },
};

export const BCG5U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: BCG5U01_QUIZA_ITEMS,
  B: BCG5U01_QUIZB_ITEMS,
};
