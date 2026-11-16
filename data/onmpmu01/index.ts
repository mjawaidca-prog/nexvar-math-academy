// Unit ONMPMU01 Quadratic Relations I: Properties and Forms - lesson registry
// ON-only unit. Ontario MPM2D expectations A1.1, A1.2, A1.3, A1.4, A2.1,
// A2.2 (audit-assigned codes in document order; see wave brief
// w4-mpm-quadratics for the verbatim expectation texts).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONMPMU01L1_GOAL, ONMPMU01L1_ITEMS, ONMPMU01L1_TEACHING, ONMPMU01L1_VOCAB } from "./l1";
import { ONMPMU01L2_GOAL, ONMPMU01L2_ITEMS, ONMPMU01L2_TEACHING, ONMPMU01L2_VOCAB } from "./l2";
import { ONMPMU01L3_GOAL, ONMPMU01L3_ITEMS, ONMPMU01L3_TEACHING, ONMPMU01L3_VOCAB } from "./l3";
import { ONMPMU01L4_GOAL, ONMPMU01L4_ITEMS, ONMPMU01L4_TEACHING, ONMPMU01L4_VOCAB } from "./l4";
import { ONMPMU01L5_GOAL, ONMPMU01L5_ITEMS, ONMPMU01L5_TEACHING, ONMPMU01L5_VOCAB } from "./l5";
import { ONMPMU01_QUIZA_ITEMS } from "./quiza";
import { ONMPMU01_QUIZB_ITEMS } from "./quizb";

export const ONMPMU01_META = {
  unitId: "onmpmu01",
  unitSlug: "onmpmu01",
  title: "Quadratic Relations I: Properties and Forms",
  outcome: "ON-A1.1/A1.2/A1.3/A1.4/A2.1/A2.2",
  badge: "Parabola Pro",
};

export const ONMPMU01_LESSONS: Lesson[] = [
  { id: "onmpmu01-1", code: "L1", title: "Quadratic data: collecting, graphing and curves of best fit", outcome: "ON-A1.1" },
  { id: "onmpmu01-2", code: "L2", title: "y = ax^2 + bx + c: parabolas and second differences", outcome: "ON-A1.2" },
  { id: "onmpmu01-3", code: "L3", title: "Key features of a parabola; y = x^2 versus y = 2^x", outcome: "ON-A1.3/A1.4" },
  { id: "onmpmu01-4", code: "L4", title: "Transformations of y = x^2: a, h and k one at a time", outcome: "ON-A2.1" },
  { id: "onmpmu01-5", code: "L5", title: "Vertex form y = a(x - h)^2 + k: vertex and axis of symmetry", outcome: "ON-A2.2" },
];

export interface ONMPMU01LessonData {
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

export const ONMPMU01_DATA: Record<string, ONMPMU01LessonData> = {
  "onmpmu01-1": { goal: ONMPMU01L1_GOAL, vocab: ONMPMU01L1_VOCAB, teaching: ONMPMU01L1_TEACHING, items: ONMPMU01L1_ITEMS },
  "onmpmu01-2": { goal: ONMPMU01L2_GOAL, vocab: ONMPMU01L2_VOCAB, teaching: ONMPMU01L2_TEACHING, items: ONMPMU01L2_ITEMS },
  "onmpmu01-3": { goal: ONMPMU01L3_GOAL, vocab: ONMPMU01L3_VOCAB, teaching: ONMPMU01L3_TEACHING, items: ONMPMU01L3_ITEMS },
  "onmpmu01-4": { goal: ONMPMU01L4_GOAL, vocab: ONMPMU01L4_VOCAB, teaching: ONMPMU01L4_TEACHING, items: ONMPMU01L4_ITEMS },
  "onmpmu01-5": { goal: ONMPMU01L5_GOAL, vocab: ONMPMU01L5_VOCAB, teaching: ONMPMU01L5_TEACHING, items: ONMPMU01L5_ITEMS },
};

export const ONMPMU01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONMPMU01_QUIZA_ITEMS,
  B: ONMPMU01_QUIZB_ITEMS,
};
