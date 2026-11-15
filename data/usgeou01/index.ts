// Unit USGEOU01 Transformations and Rigid Motions - registry
// US Geometry unit. CCSS (verbatim codes): HSG-CO.A.1, HSG-CO.A.2, HSG-CO.A.3,
// HSG-CO.A.4, HSG-CO.A.5, HSG-CO.B.6 - rigid motions as functions on points,
// symmetries of standard quadrilaterals, and congruence defined by rigid motions.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USGEOU01L1_GOAL, USGEOU01L1_ITEMS, USGEOU01L1_TEACHING, USGEOU01L1_VOCAB } from "./l1";
import { USGEOU01L2_GOAL, USGEOU01L2_ITEMS, USGEOU01L2_TEACHING, USGEOU01L2_VOCAB } from "./l2";
import { USGEOU01_QUIZA_ITEMS } from "./quiza";
import { USGEOU01_QUIZB_ITEMS } from "./quizb";

export const USGEOU01_META = {
  unitId: "usgeou01",
  unitSlug: "usgeou01",
  title: "Transformations and Rigid Motions",
  outcome: "HSG-CO",
  badge: "Transformations",
};

export const USGEOU01_LESSONS: Lesson[] = [
  { id: "usgeou01-1", code: "L1", title: "Rigid motions: translations, reflections and rotations", outcome: "HSG-CO.A.1" },
  { id: "usgeou01-2", code: "L2", title: "Congruence through rigid motions", outcome: "HSG-CO.B.6" },
];

export interface USGEOU01LessonData {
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

export const USGEOU01_DATA: Record<string, USGEOU01LessonData> = {
  "usgeou01-1": { goal: USGEOU01L1_GOAL, vocab: USGEOU01L1_VOCAB, teaching: USGEOU01L1_TEACHING, items: USGEOU01L1_ITEMS },
  "usgeou01-2": { goal: USGEOU01L2_GOAL, vocab: USGEOU01L2_VOCAB, teaching: USGEOU01L2_TEACHING, items: USGEOU01L2_ITEMS },
};

export const USGEOU01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USGEOU01_QUIZA_ITEMS,
  B: USGEOU01_QUIZB_ITEMS,
};
