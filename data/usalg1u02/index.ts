// Unit USALG1U02 Quadratic Functions - registry
// Algebra I (Common Core). CCSS: HSF-IF.C.7a, HSA-SSE.B.3b, HSF-IF.C.8a,
// HSA-REI.B.4a, HSA-REI.B.4b.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USALG1U02L1_GOAL, USALG1U02L1_ITEMS, USALG1U02L1_TEACHING, USALG1U02L1_VOCAB } from "./l1";
import { USALG1U02L2_GOAL, USALG1U02L2_ITEMS, USALG1U02L2_TEACHING, USALG1U02L2_VOCAB } from "./l2";
import { USALG1U02L3_GOAL, USALG1U02L3_ITEMS, USALG1U02L3_TEACHING, USALG1U02L3_VOCAB } from "./l3";
import { USALG1U02_QUIZA_ITEMS } from "./quiza";
import { USALG1U02_QUIZB_ITEMS } from "./quizb";

export const USALG1U02_META = {
  unitId: "usalg1u02",
  unitSlug: "usalg1u02",
  title: "Quadratic Functions",
  outcome: "HSF-IF",
  badge: "Quadratic Functions",
};

export const USALG1U02_LESSONS: Lesson[] = [
  { id: "usalg1u02-1", code: "L1", title: "Graphing quadratic functions", outcome: "HSF-IF.C.7a" },
  { id: "usalg1u02-2", code: "L2", title: "Completing the square and vertex form", outcome: "HSA-SSE.B.3b, HSF-IF.C.8a" },
  { id: "usalg1u02-3", code: "L3", title: "The quadratic formula", outcome: "HSA-REI.B.4a, HSA-REI.B.4b" },
];

export interface USALG1U02LessonData {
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

export const USALG1U02_DATA: Record<string, USALG1U02LessonData> = {
  "usalg1u02-1": { goal: USALG1U02L1_GOAL, vocab: USALG1U02L1_VOCAB, teaching: USALG1U02L1_TEACHING, items: USALG1U02L1_ITEMS },
  "usalg1u02-2": { goal: USALG1U02L2_GOAL, vocab: USALG1U02L2_VOCAB, teaching: USALG1U02L2_TEACHING, items: USALG1U02L2_ITEMS },
  "usalg1u02-3": { goal: USALG1U02L3_GOAL, vocab: USALG1U02L3_VOCAB, teaching: USALG1U02L3_TEACHING, items: USALG1U02L3_ITEMS },
};

export const USALG1U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USALG1U02_QUIZA_ITEMS,
  B: USALG1U02_QUIZB_ITEMS,
};
