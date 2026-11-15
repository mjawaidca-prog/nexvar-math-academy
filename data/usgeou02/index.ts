// Unit USGEOU02 Geometric Proof - registry
// US Geometry unit. CCSS (verbatim codes): HSG-CO.C.9, HSG-CO.C.10, HSG-CO.C.11 -
// introductory two-column proof: theorems about lines and angles, about
// triangles, and about parallelograms, with converses for parallelograms.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USGEOU02L1_GOAL, USGEOU02L1_ITEMS, USGEOU02L1_TEACHING, USGEOU02L1_VOCAB } from "./l1";
import { USGEOU02L2_GOAL, USGEOU02L2_ITEMS, USGEOU02L2_TEACHING, USGEOU02L2_VOCAB } from "./l2";
import { USGEOU02L3_GOAL, USGEOU02L3_ITEMS, USGEOU02L3_TEACHING, USGEOU02L3_VOCAB } from "./l3";
import { USGEOU02_QUIZA_ITEMS } from "./quiza";
import { USGEOU02_QUIZB_ITEMS } from "./quizb";

export const USGEOU02_META = {
  unitId: "usgeou02",
  unitSlug: "usgeou02",
  title: "Geometric Proof",
  outcome: "HSG-CO",
  badge: "Geometric Proof",
};

export const USGEOU02_LESSONS: Lesson[] = [
  { id: "usgeou02-1", code: "L1", title: "Proving theorems about lines and angles", outcome: "HSG-CO.C.9" },
  { id: "usgeou02-2", code: "L2", title: "Proving theorems about triangles", outcome: "HSG-CO.C.10" },
  { id: "usgeou02-3", code: "L3", title: "Proving theorems about parallelograms", outcome: "HSG-CO.C.11" },
];

export interface USGEOU02LessonData {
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

export const USGEOU02_DATA: Record<string, USGEOU02LessonData> = {
  "usgeou02-1": { goal: USGEOU02L1_GOAL, vocab: USGEOU02L1_VOCAB, teaching: USGEOU02L1_TEACHING, items: USGEOU02L1_ITEMS },
  "usgeou02-2": { goal: USGEOU02L2_GOAL, vocab: USGEOU02L2_VOCAB, teaching: USGEOU02L2_TEACHING, items: USGEOU02L2_ITEMS },
  "usgeou02-3": { goal: USGEOU02L3_GOAL, vocab: USGEOU02L3_VOCAB, teaching: USGEOU02L3_TEACHING, items: USGEOU02L3_ITEMS },
};

export const USGEOU02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USGEOU02_QUIZA_ITEMS,
  B: USGEOU02_QUIZB_ITEMS,
};
