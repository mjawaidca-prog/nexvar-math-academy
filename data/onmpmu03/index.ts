// Unit ONMPMU03 Analytic Geometry - lesson registry
// ON-only unit. Ontario MPM2D expectations B2.1, B2.2, B2.3, B2.4, B3.3
// (audit-assigned codes in document order; see wave brief
// w6-mpm-geometry-trig for the verbatim expectation texts).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONMPMU03L1_GOAL, ONMPMU03L1_ITEMS, ONMPMU03L1_TEACHING, ONMPMU03L1_VOCAB } from "./l1";
import { ONMPMU03L2_GOAL, ONMPMU03L2_ITEMS, ONMPMU03L2_TEACHING, ONMPMU03L2_VOCAB } from "./l2";
import { ONMPMU03L3_GOAL, ONMPMU03L3_ITEMS, ONMPMU03L3_TEACHING, ONMPMU03L3_VOCAB } from "./l3";
import { ONMPMU03L4_GOAL, ONMPMU03L4_ITEMS, ONMPMU03L4_TEACHING, ONMPMU03L4_VOCAB } from "./l4";
import { ONMPMU03L5_GOAL, ONMPMU03L5_ITEMS, ONMPMU03L5_TEACHING, ONMPMU03L5_VOCAB } from "./l5";
import { ONMPMU03_QUIZA_ITEMS } from "./quiza";
import { ONMPMU03_QUIZB_ITEMS } from "./quizb";

export const ONMPMU03_META = {
  unitId: "onmpmu03",
  unitSlug: "onmpmu03",
  title: "Analytic Geometry",
  outcome: "ON-B2.1/B2.2/B2.3/B2.4/B3.3",
  badge: "Coordinate Geometer",
};

export const ONMPMU03_LESSONS: Lesson[] = [
  { id: "onmpmu03-1", code: "L1", title: "The midpoint of a line segment", outcome: "ON-B2.1" },
  { id: "onmpmu03-2", code: "L2", title: "The length of a line segment", outcome: "ON-B2.2" },
  { id: "onmpmu03-3", code: "L3", title: "Developing the equation of a circle centred at the origin", outcome: "ON-B2.3" },
  { id: "onmpmu03-4", code: "L4", title: "Circles centred at the origin: radius, equation and sketch", outcome: "ON-B2.4" },
  { id: "onmpmu03-5", code: "L5", title: "Verifying geometric properties with analytic geometry", outcome: "ON-B3.3" },
];

export interface ONMPMU03LessonData {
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

export const ONMPMU03_DATA: Record<string, ONMPMU03LessonData> = {
  "onmpmu03-1": { goal: ONMPMU03L1_GOAL, vocab: ONMPMU03L1_VOCAB, teaching: ONMPMU03L1_TEACHING, items: ONMPMU03L1_ITEMS },
  "onmpmu03-2": { goal: ONMPMU03L2_GOAL, vocab: ONMPMU03L2_VOCAB, teaching: ONMPMU03L2_TEACHING, items: ONMPMU03L2_ITEMS },
  "onmpmu03-3": { goal: ONMPMU03L3_GOAL, vocab: ONMPMU03L3_VOCAB, teaching: ONMPMU03L3_TEACHING, items: ONMPMU03L3_ITEMS },
  "onmpmu03-4": { goal: ONMPMU03L4_GOAL, vocab: ONMPMU03L4_VOCAB, teaching: ONMPMU03L4_TEACHING, items: ONMPMU03L4_ITEMS },
  "onmpmu03-5": { goal: ONMPMU03L5_GOAL, vocab: ONMPMU03L5_VOCAB, teaching: ONMPMU03L5_TEACHING, items: ONMPMU03L5_ITEMS },
};

export const ONMPMU03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONMPMU03_QUIZA_ITEMS,
  B: ONMPMU03_QUIZB_ITEMS,
};
