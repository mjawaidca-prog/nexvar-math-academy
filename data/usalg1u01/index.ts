// Unit USALG1U01 Exponential Functions - registry
// Algebra I (Common Core). CCSS: HSF-LE.A.1, HSA-SSE.B.3c, HSF-LE.A.2,
// HSF-IF.C.7e, HSF-LE.A.3.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USALG1U01L1_GOAL, USALG1U01L1_ITEMS, USALG1U01L1_TEACHING, USALG1U01L1_VOCAB } from "./l1";
import { USALG1U01L2_GOAL, USALG1U01L2_ITEMS, USALG1U01L2_TEACHING, USALG1U01L2_VOCAB } from "./l2";
import { USALG1U01L3_GOAL, USALG1U01L3_ITEMS, USALG1U01L3_TEACHING, USALG1U01L3_VOCAB } from "./l3";
import { USALG1U01_QUIZA_ITEMS } from "./quiza";
import { USALG1U01_QUIZB_ITEMS } from "./quizb";

export const USALG1U01_META = {
  unitId: "usalg1u01",
  unitSlug: "usalg1u01",
  title: "Exponential Functions",
  outcome: "HSF-LE",
  badge: "Exponential Functions",
};

export const USALG1U01_LESSONS: Lesson[] = [
  { id: "usalg1u01-1", code: "L1", title: "Linear or exponential? Growth patterns", outcome: "HSF-LE.A.1" },
  { id: "usalg1u01-2", code: "L2", title: "Exponential functions and percent change", outcome: "HSA-SSE.B.3c, HSF-LE.A.2" },
  { id: "usalg1u01-3", code: "L3", title: "Graphing exponential functions: growth that wins", outcome: "HSF-IF.C.7e, HSF-LE.A.3" },
];

export interface USALG1U01LessonData {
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

export const USALG1U01_DATA: Record<string, USALG1U01LessonData> = {
  "usalg1u01-1": { goal: USALG1U01L1_GOAL, vocab: USALG1U01L1_VOCAB, teaching: USALG1U01L1_TEACHING, items: USALG1U01L1_ITEMS },
  "usalg1u01-2": { goal: USALG1U01L2_GOAL, vocab: USALG1U01L2_VOCAB, teaching: USALG1U01L2_TEACHING, items: USALG1U01L2_ITEMS },
  "usalg1u01-3": { goal: USALG1U01L3_GOAL, vocab: USALG1U01L3_VOCAB, teaching: USALG1U01L3_TEACHING, items: USALG1U01L3_ITEMS },
};

export const USALG1U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USALG1U01_QUIZA_ITEMS,
  B: USALG1U01_QUIZB_ITEMS,
};
