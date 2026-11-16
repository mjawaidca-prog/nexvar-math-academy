// Unit ONG5U03 Infographics, Sampling and Centre - lesson registry
// ON-only unit. Meta outcome ON-D1.4/D1.1/D1.5/D2.1.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONG5U03L1_GOAL, ONG5U03L1_ITEMS, ONG5U03L1_TEACHING, ONG5U03L1_VOCAB } from "./l1";
import { ONG5U03L2_GOAL, ONG5U03L2_ITEMS, ONG5U03L2_TEACHING, ONG5U03L2_VOCAB } from "./l2";
import { ONG5U03_QUIZA_ITEMS } from "./quiza";
import { ONG5U03_QUIZB_ITEMS } from "./quizb";

export const ONG5U03_META = {
  unitId: "ong5u03",
  unitSlug: "ong5u03",
  title: "Infographics, Sampling and Centre",
  outcome: "ON-D1.4/D1.1/D1.5/D2.1",
  badge: "Data Analyst",
};

export const ONG5U03_LESSONS: Lesson[] = [
  { id: "ong5u03-1", code: "L1", title: "Infographics with relative frequencies - and fair samples", outcome: "ON-D1.4" },
  { id: "ong5u03-2", code: "L2", title: "Mean and median with decimals - probability as a fraction", outcome: "ON-D1.5" },
];

export interface ONG5U03LessonData {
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

export const ONG5U03_DATA: Record<string, ONG5U03LessonData> = {
  "ong5u03-1": { goal: ONG5U03L1_GOAL, vocab: ONG5U03L1_VOCAB, teaching: ONG5U03L1_TEACHING, items: ONG5U03L1_ITEMS },
  "ong5u03-2": { goal: ONG5U03L2_GOAL, vocab: ONG5U03L2_VOCAB, teaching: ONG5U03L2_TEACHING, items: ONG5U03L2_ITEMS },
};

export const ONG5U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONG5U03_QUIZA_ITEMS,
  B: ONG5U03_QUIZB_ITEMS,
};
