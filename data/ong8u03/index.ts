// Unit ONG8U03 Credit Cards and Compound Interest - lesson registry
// Ontario outcome ON-F1.6/F1.5/F1.4 (verbatim texts in wave brief w8-finance).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG8U03L1_GOAL, ONG8U03L1_ITEMS, ONG8U03L1_TEACHING, ONG8U03L1_VOCAB } from "./l1";
import { ONG8U03L2_GOAL, ONG8U03L2_ITEMS, ONG8U03L2_TEACHING, ONG8U03L2_VOCAB } from "./l2";
import { ONG8U03_QUIZA_ITEMS } from "./quiza";
import { ONG8U03_QUIZB_ITEMS } from "./quizb";

export const ONG8U03_META = {
  unitId: "ong8u03",
  unitSlug: "ong8u03",
  title: "Credit Cards and Compound Interest",
  outcome: "ON-F1.6/F1.5/F1.4",
  badge: "Interest Expert",
};

export const ONG8U03_LESSONS: Lesson[] = [
  { id: "ong8u03-1", code: "L1", title: "Credit cards, sales and loyalty programs", outcome: "ON-F1.6" },
  { id: "ong8u03-2", code: "L2", title: "Compound interest: growth on growth", outcome: "ON-F1.4" },
];

export interface ONG8U03LessonData {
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

export const ONG8U03_DATA: Record<string, ONG8U03LessonData> = {
  "ong8u03-1": { goal: ONG8U03L1_GOAL, vocab: ONG8U03L1_VOCAB, teaching: ONG8U03L1_TEACHING, items: ONG8U03L1_ITEMS },
  "ong8u03-2": { goal: ONG8U03L2_GOAL, vocab: ONG8U03L2_VOCAB, teaching: ONG8U03L2_TEACHING, items: ONG8U03L2_ITEMS },
};

export const ONG8U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG8U03_QUIZA_ITEMS,
  B: ONG8U03_QUIZB_ITEMS,
};
