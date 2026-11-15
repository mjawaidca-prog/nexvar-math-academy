// Unit BCG6U01 Financial Literacy: Smart Money Decisions - lesson registry
// BC-only unit. BC Content (verbatim): G6 "financial literacy"
// Elaborations: informed decision making on saving and purchasing; "How many
// weeks of allowance will it take to buy a bicycle?"

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { BCG6U01L1_GOAL, BCG6U01L1_ITEMS, BCG6U01L1_TEACHING, BCG6U01L1_VOCAB } from "./l1";
import { BCG6U01_QUIZA_ITEMS } from "./quiza";
import { BCG6U01_QUIZB_ITEMS } from "./quizb";

export const BCG6U01_META = {
  unitId: "bcg6u01",
  unitSlug: "bcg6u01",
  title: "Financial Literacy: Smart Money Decisions",
  outcome: "BC-6-FINANCIAL-LITERACY",
  badge: "Financial Literacy",
};

export const BCG6U01_LESSONS: Lesson[] = [
  { id: "bcg6u01-1", code: "L1", title: "Saving goals, simple budgets, and informed purchasing decisions", outcome: "BC-6-FINANCIAL-LITERACY" },
];

export interface BCG6U01LessonData {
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

export const BCG6U01_DATA: Record<string, BCG6U01LessonData> = {
  "bcg6u01-1": { goal: BCG6U01L1_GOAL, vocab: BCG6U01L1_VOCAB, teaching: BCG6U01L1_TEACHING, items: BCG6U01L1_ITEMS },
};

export const BCG6U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: BCG6U01_QUIZA_ITEMS,
  B: BCG6U01_QUIZB_ITEMS,
};
