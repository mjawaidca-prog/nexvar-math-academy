// Unit BCG9U01 Financial Literacy: Banking, Interest and Budgets - registry
// BC-only unit. BC Content (verbatim): G9 "financial literacy"
// Elaborations: banking, simple interest, savings, planned purchases;
// creating a budget/plan to host a First Peoples event.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { BCG9U01L1_GOAL, BCG9U01L1_ITEMS, BCG9U01L1_TEACHING, BCG9U01L1_VOCAB } from "./l1";
import { BCG9U01L2_GOAL, BCG9U01L2_ITEMS, BCG9U01L2_TEACHING, BCG9U01L2_VOCAB } from "./l2";
import { BCG9U01_QUIZA_ITEMS } from "./quiza";
import { BCG9U01_QUIZB_ITEMS } from "./quizb";

export const BCG9U01_META = {
  unitId: "bcg9u01",
  unitSlug: "bcg9u01",
  title: "Financial Literacy: Banking, Interest and Budgets",
  outcome: "BC-9-FINANCIAL-LITERACY",
  badge: "Financial Literacy",
};

export const BCG9U01_LESSONS: Lesson[] = [
  { id: "bcg9u01-1", code: "L1", title: "Banking and simple interest: I = P x r x t", outcome: "BC-9-FINANCIAL-LITERACY" },
  { id: "bcg9u01-2", code: "L2", title: "Budgets and planned purchases", outcome: "BC-9-FINANCIAL-LITERACY" },
];

export interface BCG9U01LessonData {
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

export const BCG9U01_DATA: Record<string, BCG9U01LessonData> = {
  "bcg9u01-1": { goal: BCG9U01L1_GOAL, vocab: BCG9U01L1_VOCAB, teaching: BCG9U01L1_TEACHING, items: BCG9U01L1_ITEMS },
  "bcg9u01-2": { goal: BCG9U01L2_GOAL, vocab: BCG9U01L2_VOCAB, teaching: BCG9U01L2_TEACHING, items: BCG9U01L2_ITEMS },
};

export const BCG9U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: BCG9U01_QUIZA_ITEMS,
  B: BCG9U01_QUIZB_ITEMS,
};
