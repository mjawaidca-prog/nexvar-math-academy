import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONMFMU02L1_GOAL, ONMFMU02L1_ITEMS, ONMFMU02L1_TEACHING, ONMFMU02L1_VOCAB } from "./l1";
import { ONMFMU02L2_GOAL, ONMFMU02L2_ITEMS, ONMFMU02L2_TEACHING, ONMFMU02L2_VOCAB } from "./l2";
import { ONMFMU02_QUIZA_ITEMS } from "./quiza";
import { ONMFMU02_QUIZB_ITEMS } from "./quizb";

export const ONMFMU02_META = {
  unitId: "onmfmu02",
  unitSlug: "onmfmu02",
  title: "Solving One-Variable Equations",
  outcome: "ON-B1.1",
  badge: "Equation Solver",
};

export const ONMFMU02_LESSONS: Lesson[] = [
  { id: "onmfmu02-1", code: "L1", title: "Solving Equations with Balance Thinking", outcome: "ON-B1.1" },
  { id: "onmfmu02-2", code: "L2", title: "Fractional Coefficients and Formulas", outcome: "ON-B1.1" },
];

export interface ONMFMU02LessonData {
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

export const ONMFMU02_DATA: Record<string, ONMFMU02LessonData> = {
  "onmfmu02-1": { goal: ONMFMU02L1_GOAL, vocab: ONMFMU02L1_VOCAB, teaching: ONMFMU02L1_TEACHING, items: ONMFMU02L1_ITEMS },
  "onmfmu02-2": { goal: ONMFMU02L2_GOAL, vocab: ONMFMU02L2_VOCAB, teaching: ONMFMU02L2_TEACHING, items: ONMFMU02L2_ITEMS },
};

export const ONMFMU02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONMFMU02_QUIZA_ITEMS,
  B: ONMFMU02_QUIZB_ITEMS,
};
