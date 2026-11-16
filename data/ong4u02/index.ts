// Unit ONG4U02 Paying for Things - lesson registry
// Ontario outcome ON-F1.1 (verbatim texts in wave brief w8-finance).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG4U02L1_GOAL, ONG4U02L1_ITEMS, ONG4U02L1_TEACHING, ONG4U02L1_VOCAB } from "./l1";
import { ONG4U02L2_GOAL, ONG4U02L2_ITEMS, ONG4U02L2_TEACHING, ONG4U02L2_VOCAB } from "./l2";
import { ONG4U02_QUIZA_ITEMS } from "./quiza";
import { ONG4U02_QUIZB_ITEMS } from "./quizb";

export const ONG4U02_META = {
  unitId: "ong4u02",
  unitSlug: "ong4u02",
  title: "Paying for Things",
  outcome: "ON-F1.1",
  badge: "Payment Pro",
};

export const ONG4U02_LESSONS: Lesson[] = [
  { id: "ong4u02-1", code: "L1", title: "Payment methods: cash, cards, cheques and transfers", outcome: "ON-F1.1" },
  { id: "ong4u02-2", code: "L2", title: "Using payment methods in real transactions", outcome: "ON-F1.1" },
];

export interface ONG4U02LessonData {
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

export const ONG4U02_DATA: Record<string, ONG4U02LessonData> = {
  "ong4u02-1": { goal: ONG4U02L1_GOAL, vocab: ONG4U02L1_VOCAB, teaching: ONG4U02L1_TEACHING, items: ONG4U02L1_ITEMS },
  "ong4u02-2": { goal: ONG4U02L2_GOAL, vocab: ONG4U02L2_VOCAB, teaching: ONG4U02L2_TEACHING, items: ONG4U02L2_ITEMS },
};

export const ONG4U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG4U02_QUIZA_ITEMS,
  B: ONG4U02_QUIZB_ITEMS,
};
