// Unit ONMPMU02 Quadratic Relations II: Solving and Applications - lesson registry
// ON-only unit. Ontario MPM2D expectations A2.3, A2.4, A3.3, A3.4, A3.5,
// A3.6, A3.7, A4.1, A4.2 (audit-assigned codes in document order; see
// wave brief w4-mpm-quadratics for the verbatim expectation texts).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONMPMU02L1_GOAL, ONMPMU02L1_ITEMS, ONMPMU02L1_TEACHING, ONMPMU02L1_VOCAB } from "./l1";
import { ONMPMU02L2_GOAL, ONMPMU02L2_ITEMS, ONMPMU02L2_TEACHING, ONMPMU02L2_VOCAB } from "./l2";
import { ONMPMU02L3_GOAL, ONMPMU02L3_ITEMS, ONMPMU02L3_TEACHING, ONMPMU02L3_VOCAB } from "./l3";
import { ONMPMU02L4_GOAL, ONMPMU02L4_ITEMS, ONMPMU02L4_TEACHING, ONMPMU02L4_VOCAB } from "./l4";
import { ONMPMU02L5_GOAL, ONMPMU02L5_ITEMS, ONMPMU02L5_TEACHING, ONMPMU02L5_VOCAB } from "./l5";
import { ONMPMU02_QUIZA_ITEMS } from "./quiza";
import { ONMPMU02_QUIZB_ITEMS } from "./quizb";

export const ONMPMU02_META = {
  unitId: "onmpmu02",
  unitSlug: "onmpmu02",
  title: "Quadratic Relations II: Solving and Applications",
  outcome: "ON-A2.3/A2.4/A3.3/A3.4/A3.5/A3.6/A3.7/A4.1/A4.2",
  badge: "Quadratic Solver",
};

export const ONMPMU02_LESSONS: Lesson[] = [
  { id: "onmpmu02-1", code: "L1", title: "Sketching y = a(x - h)^2 + k and reading its equation", outcome: "ON-A2.3/A2.4" },
  { id: "onmpmu02-2", code: "L2", title: "Factors, zeros and real or non-real roots", outcome: "ON-A3.3/A3.4" },
  { id: "onmpmu02-3", code: "L3", title: "Completing the square", outcome: "ON-A3.5" },
  { id: "onmpmu02-4", code: "L4", title: "Sketching from standard form and the quadratic formula", outcome: "ON-A3.6/A3.7" },
  { id: "onmpmu02-5", code: "L5", title: "Zeros and maximum or minimum values in applications", outcome: "ON-A4.1/A4.2" },
];

export interface ONMPMU02LessonData {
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

export const ONMPMU02_DATA: Record<string, ONMPMU02LessonData> = {
  "onmpmu02-1": { goal: ONMPMU02L1_GOAL, vocab: ONMPMU02L1_VOCAB, teaching: ONMPMU02L1_TEACHING, items: ONMPMU02L1_ITEMS },
  "onmpmu02-2": { goal: ONMPMU02L2_GOAL, vocab: ONMPMU02L2_VOCAB, teaching: ONMPMU02L2_TEACHING, items: ONMPMU02L2_ITEMS },
  "onmpmu02-3": { goal: ONMPMU02L3_GOAL, vocab: ONMPMU02L3_VOCAB, teaching: ONMPMU02L3_TEACHING, items: ONMPMU02L3_ITEMS },
  "onmpmu02-4": { goal: ONMPMU02L4_GOAL, vocab: ONMPMU02L4_VOCAB, teaching: ONMPMU02L4_TEACHING, items: ONMPMU02L4_ITEMS },
  "onmpmu02-5": { goal: ONMPMU02L5_GOAL, vocab: ONMPMU02L5_VOCAB, teaching: ONMPMU02L5_TEACHING, items: ONMPMU02L5_ITEMS },
};

export const ONMPMU02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONMPMU02_QUIZA_ITEMS,
  B: ONMPMU02_QUIZB_ITEMS,
};
