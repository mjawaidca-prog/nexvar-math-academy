// Unit USGEOU03 Circles - registry
// US Geometry unit. CCSS (verbatim codes): HSG-C.A.1, HSG-C.A.2, HSG-C.A.3,
// HSG-C.B.5, HSG-GPE.A.1 - the Circles domain plus the circle-equation
// standard from Expressing Geometric Properties with Equations.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USGEOU03L1_GOAL, USGEOU03L1_ITEMS, USGEOU03L1_TEACHING, USGEOU03L1_VOCAB } from "./l1";
import { USGEOU03L2_GOAL, USGEOU03L2_ITEMS, USGEOU03L2_TEACHING, USGEOU03L2_VOCAB } from "./l2";
import { USGEOU03L3_GOAL, USGEOU03L3_ITEMS, USGEOU03L3_TEACHING, USGEOU03L3_VOCAB } from "./l3";
import { USGEOU03_QUIZA_ITEMS } from "./quiza";
import { USGEOU03_QUIZB_ITEMS } from "./quizb";

export const USGEOU03_META = {
  unitId: "usgeou03",
  unitSlug: "usgeou03",
  title: "Circles",
  outcome: "HSG-C",
  badge: "Circles",
};

export const USGEOU03_LESSONS: Lesson[] = [
  { id: "usgeou03-1", code: "L1", title: "Circle theorems: similarity and angles", outcome: "HSG-C.A.1, HSG-C.A.2" },
  { id: "usgeou03-2", code: "L2", title: "Inscribed and circumscribed circles of a triangle", outcome: "HSG-C.A.3" },
  { id: "usgeou03-3", code: "L3", title: "Arc length, sector area and the equation of a circle", outcome: "HSG-C.B.5, HSG-GPE.A.1" },
];

export interface USGEOU03LessonData {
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

export const USGEOU03_DATA: Record<string, USGEOU03LessonData> = {
  "usgeou03-1": { goal: USGEOU03L1_GOAL, vocab: USGEOU03L1_VOCAB, teaching: USGEOU03L1_TEACHING, items: USGEOU03L1_ITEMS },
  "usgeou03-2": { goal: USGEOU03L2_GOAL, vocab: USGEOU03L2_VOCAB, teaching: USGEOU03L2_TEACHING, items: USGEOU03L2_ITEMS },
  "usgeou03-3": { goal: USGEOU03L3_GOAL, vocab: USGEOU03L3_VOCAB, teaching: USGEOU03L3_TEACHING, items: USGEOU03L3_ITEMS },
};

export const USGEOU03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USGEOU03_QUIZA_ITEMS,
  B: USGEOU03_QUIZB_ITEMS,
};
