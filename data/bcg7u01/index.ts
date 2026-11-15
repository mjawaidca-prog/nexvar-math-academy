// Unit BCG7U01 Financial Literacy: Tax, Tips and Discounts (BC Grade 7)
// BC Content statement: "financial literacy" (curriculum.gov.bc.ca, Grade 7)

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { BCG7U01L1_GOAL, BCG7U01L1_ITEMS, BCG7U01L1_TEACHING, BCG7U01L1_VOCAB } from "./l1";
import { BCG7U01_QUIZA_ITEMS } from "./quiza";
import { BCG7U01_QUIZB_ITEMS } from "./quizb";

export const BCG7U01_META = {
  unitId: "bcg7u01",
  unitSlug: "bcg7u01",
  title: "Financial Literacy: Tax, Tips and Discounts",
  outcome: "BC-7-FINLIT",
  badge: "Financial Literacy",
};

export const BCG7U01_LESSONS: Lesson[] = [
  { id: "bcg7u01-1", code: "L1", title: "Sales tax (GST + PST), tips, discounts and sale prices", outcome: "BC-7-FINLIT" },
];

export interface BCG7U01LessonData {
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

export const BCG7U01_DATA: Record<string, BCG7U01LessonData> = {
  "bcg7u01-1": { goal: BCG7U01L1_GOAL, vocab: BCG7U01L1_VOCAB, teaching: BCG7U01L1_TEACHING, items: BCG7U01L1_ITEMS },
};

export const BCG7U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: BCG7U01_QUIZA_ITEMS,
  B: BCG7U01_QUIZB_ITEMS,
};
