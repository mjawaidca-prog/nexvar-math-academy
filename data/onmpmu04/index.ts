// Unit ONMPMU04 The Sine and Cosine Laws - lesson registry
// ON-only unit. Ontario MPM2D expectations C3.1, C3.2, C3.3, C3.4
// (audit-assigned codes in document order; see wave brief
// w6-mpm-geometry-trig for the verbatim expectation texts).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONMPMU04L1_GOAL, ONMPMU04L1_ITEMS, ONMPMU04L1_TEACHING, ONMPMU04L1_VOCAB } from "./l1";
import { ONMPMU04L2_GOAL, ONMPMU04L2_ITEMS, ONMPMU04L2_TEACHING, ONMPMU04L2_VOCAB } from "./l2";
import { ONMPMU04L3_GOAL, ONMPMU04L3_ITEMS, ONMPMU04L3_TEACHING, ONMPMU04L3_VOCAB } from "./l3";
import { ONMPMU04_QUIZA_ITEMS } from "./quiza";
import { ONMPMU04_QUIZB_ITEMS } from "./quizb";

export const ONMPMU04_META = {
  unitId: "onmpmu04",
  unitSlug: "onmpmu04",
  title: "The Sine and Cosine Laws",
  outcome: "ON-C3.1/C3.2/C3.3/C3.4",
  badge: "Triangle Solver",
};

export const ONMPMU04_LESSONS: Lesson[] = [
  { id: "onmpmu04-1", code: "L1", title: "Developing the sine law in acute triangles", outcome: "ON-C3.1" },
  { id: "onmpmu04-2", code: "L2", title: "Developing the cosine law in acute triangles", outcome: "ON-C3.2" },
  { id: "onmpmu04-3", code: "L3", title: "Solving acute triangles and applications", outcome: "ON-C3.3/C3.4" },
];

export interface ONMPMU04LessonData {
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

export const ONMPMU04_DATA: Record<string, ONMPMU04LessonData> = {
  "onmpmu04-1": { goal: ONMPMU04L1_GOAL, vocab: ONMPMU04L1_VOCAB, teaching: ONMPMU04L1_TEACHING, items: ONMPMU04L1_ITEMS },
  "onmpmu04-2": { goal: ONMPMU04L2_GOAL, vocab: ONMPMU04L2_VOCAB, teaching: ONMPMU04L2_TEACHING, items: ONMPMU04L2_ITEMS },
  "onmpmu04-3": { goal: ONMPMU04L3_GOAL, vocab: ONMPMU04L3_VOCAB, teaching: ONMPMU04L3_TEACHING, items: ONMPMU04L3_ITEMS },
};

export const ONMPMU04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONMPMU04_QUIZA_ITEMS,
  B: ONMPMU04_QUIZB_ITEMS,
};
