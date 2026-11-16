// Unit ONG5U02 Credit, Debt, Taxes and Transfers - lesson registry
// Ontario outcome ON-F1.1/F1.6/F1.4 (verbatim texts in wave brief w8-finance).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG5U02L1_GOAL, ONG5U02L1_ITEMS, ONG5U02L1_TEACHING, ONG5U02L1_VOCAB } from "./l1";
import { ONG5U02L2_GOAL, ONG5U02L2_ITEMS, ONG5U02L2_TEACHING, ONG5U02L2_VOCAB } from "./l2";
import { ONG5U02_QUIZA_ITEMS } from "./quiza";
import { ONG5U02_QUIZB_ITEMS } from "./quizb";

export const ONG5U02_META = {
  unitId: "ong5u02",
  unitSlug: "ong5u02",
  title: "Credit, Debt, Taxes and Transfers",
  outcome: "ON-F1.1/F1.6/F1.4",
  badge: "Money Manager",
};

export const ONG5U02_LESSONS: Lesson[] = [
  { id: "ong5u02-1", code: "L1", title: "Moving money and paying taxes", outcome: "ON-F1.1" },
  { id: "ong5u02-2", code: "L2", title: "Credit and debt: borrowing money", outcome: "ON-F1.4" },
];

export interface ONG5U02LessonData {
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

export const ONG5U02_DATA: Record<string, ONG5U02LessonData> = {
  "ong5u02-1": { goal: ONG5U02L1_GOAL, vocab: ONG5U02L1_VOCAB, teaching: ONG5U02L1_TEACHING, items: ONG5U02L1_ITEMS },
  "ong5u02-2": { goal: ONG5U02L2_GOAL, vocab: ONG5U02L2_VOCAB, teaching: ONG5U02L2_TEACHING, items: ONG5U02L2_ITEMS },
};

export const ONG5U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG5U02_QUIZA_ITEMS,
  B: ONG5U02_QUIZB_ITEMS,
};
