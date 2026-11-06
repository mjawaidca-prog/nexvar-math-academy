// Unit C10U08 Systems of Linear Equations - lesson registry
// Data transcribed from curriculum/content/C10U08-systems.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { C10U08L1_GOAL, C10U08L1_ITEMS, C10U08L1_TEACHING, C10U08L1_VOCAB } from "./l1";
import { C10U08L2_GOAL, C10U08L2_ITEMS, C10U08L2_TEACHING, C10U08L2_VOCAB } from "./l2";
import { C10U08L3_GOAL, C10U08L3_ITEMS, C10U08L3_TEACHING, C10U08L3_VOCAB } from "./l3";
import { C10U08L4_GOAL, C10U08L4_ITEMS, C10U08L4_TEACHING, C10U08L4_VOCAB } from "./l4";
import { C10U08L5_GOAL, C10U08L5_ITEMS, C10U08L5_TEACHING, C10U08L5_VOCAB } from "./l5";
import { C10U08L6_GOAL, C10U08L6_ITEMS, C10U08L6_TEACHING, C10U08L6_VOCAB } from "./l6";
import { C10U08_QUIZA_ITEMS } from "./quiza";
import { C10U08_QUIZB_ITEMS } from "./quizb";

export const C10U08_META = {
  unitId: "c10u08",
  unitSlug: "c10u08",
  title: "Systems of Linear Equations",
  outcome: "RF9",
  badge: "Systems",
};

export const C10U08_LESSONS: Lesson[] = [
  { id: "c10u08-1", code: "L1", title: "Systems and Their Graphical Solutions", outcome: "RF9" },
  { id: "c10u08-2", code: "L2", title: "Zero, One, or Infinitely Many Solutions (Graphical View)", outcome: "RF9" },
  { id: "c10u08-3", code: "L3", title: "Solving Algebraically: Substitution", outcome: "RF9" },
  { id: "c10u08-4", code: "L4", title: "Solving Algebraically: Elimination (Addition)", outcome: "RF9" },
  { id: "c10u08-5", code: "L5", title: "Systems in Context: Which Method, and What the Solution Means", outcome: "RF9" },
  { id: "c10u08-6", code: "L6", title: "Systems Clinic: 0/1/∞ Verified Algebraically", outcome: "RF9" },
];

export interface C10U08LessonData {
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

export const C10U08_DATA: Record<string, C10U08LessonData> = {
  "c10u08-1": { goal: C10U08L1_GOAL, vocab: C10U08L1_VOCAB, teaching: C10U08L1_TEACHING, items: C10U08L1_ITEMS },
  "c10u08-2": { goal: C10U08L2_GOAL, vocab: C10U08L2_VOCAB, teaching: C10U08L2_TEACHING, items: C10U08L2_ITEMS },
  "c10u08-3": { goal: C10U08L3_GOAL, vocab: C10U08L3_VOCAB, teaching: C10U08L3_TEACHING, items: C10U08L3_ITEMS },
  "c10u08-4": { goal: C10U08L4_GOAL, vocab: C10U08L4_VOCAB, teaching: C10U08L4_TEACHING, items: C10U08L4_ITEMS },
  "c10u08-5": { goal: C10U08L5_GOAL, vocab: C10U08L5_VOCAB, teaching: C10U08L5_TEACHING, items: C10U08L5_ITEMS },
  "c10u08-6": { goal: C10U08L6_GOAL, vocab: C10U08L6_VOCAB, teaching: C10U08L6_TEACHING, items: C10U08L6_ITEMS },
};

export const C10U08_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: C10U08_QUIZA_ITEMS,
  B: C10U08_QUIZB_ITEMS,
};
