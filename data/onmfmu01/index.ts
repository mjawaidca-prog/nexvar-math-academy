import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ONMFMU01L1_GOAL, ONMFMU01L1_ITEMS, ONMFMU01L1_TEACHING, ONMFMU01L1_VOCAB } from "./l1";
import { ONMFMU01L2_GOAL, ONMFMU01L2_ITEMS, ONMFMU01L2_TEACHING, ONMFMU01L2_VOCAB } from "./l2";
import { ONMFMU01L3_GOAL, ONMFMU01L3_ITEMS, ONMFMU01L3_TEACHING, ONMFMU01L3_VOCAB } from "./l3";
import { ONMFMU01L4_GOAL, ONMFMU01L4_ITEMS, ONMFMU01L4_TEACHING, ONMFMU01L4_VOCAB } from "./l4";
import { ONMFMU01L5_GOAL, ONMFMU01L5_ITEMS, ONMFMU01L5_TEACHING, ONMFMU01L5_VOCAB } from "./l5";
import { ONMFMU01L6_GOAL, ONMFMU01L6_ITEMS, ONMFMU01L6_TEACHING, ONMFMU01L6_VOCAB } from "./l6";
import { ONMFMU01_QUIZA_ITEMS } from "./quiza";
import { ONMFMU01_QUIZB_ITEMS } from "./quizb";

export const ONMFMU01_META = {
  unitId: "onmfmu01",
  unitSlug: "onmfmu01",
  title: "Quadratic Relations",
  outcome: "ON-C2.1/C2.2/C2.3/C2.4/C3.1/C3.2",
  badge: "Parabola Explorer",
};

export const ONMFMU01_LESSONS: Lesson[] = [
  { id: "onmfmu01-1", code: "L1", title: "Collecting and Graphing Quadratic Data", outcome: "ON-C2.1" },
  { id: "onmfmu01-2", code: "L2", title: "The Parabola y = ax^2 + c", outcome: "ON-C2.2" },
  { id: "onmfmu01-3", code: "L3", title: "Key Features of a Parabola", outcome: "ON-C2.3" },
  { id: "onmfmu01-4", code: "L4", title: "Two Forms, One Graph", outcome: "ON-C2.4" },
  { id: "onmfmu01-5", code: "L5", title: "Solving Problems from a Quadratic Graph", outcome: "ON-C3.1" },
  { id: "onmfmu01-6", code: "L6", title: "Interpreting Experimental Quadratic Data", outcome: "ON-C3.2" },
];

export interface ONMFMU01LessonData {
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

export const ONMFMU01_DATA: Record<string, ONMFMU01LessonData> = {
  "onmfmu01-1": { goal: ONMFMU01L1_GOAL, vocab: ONMFMU01L1_VOCAB, teaching: ONMFMU01L1_TEACHING, items: ONMFMU01L1_ITEMS },
  "onmfmu01-2": { goal: ONMFMU01L2_GOAL, vocab: ONMFMU01L2_VOCAB, teaching: ONMFMU01L2_TEACHING, items: ONMFMU01L2_ITEMS },
  "onmfmu01-3": { goal: ONMFMU01L3_GOAL, vocab: ONMFMU01L3_VOCAB, teaching: ONMFMU01L3_TEACHING, items: ONMFMU01L3_ITEMS },
  "onmfmu01-4": { goal: ONMFMU01L4_GOAL, vocab: ONMFMU01L4_VOCAB, teaching: ONMFMU01L4_TEACHING, items: ONMFMU01L4_ITEMS },
  "onmfmu01-5": { goal: ONMFMU01L5_GOAL, vocab: ONMFMU01L5_VOCAB, teaching: ONMFMU01L5_TEACHING, items: ONMFMU01L5_ITEMS },
  "onmfmu01-6": { goal: ONMFMU01L6_GOAL, vocab: ONMFMU01L6_VOCAB, teaching: ONMFMU01L6_TEACHING, items: ONMFMU01L6_ITEMS },
};

export const ONMFMU01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ONMFMU01_QUIZA_ITEMS,
  B: ONMFMU01_QUIZB_ITEMS,
};
