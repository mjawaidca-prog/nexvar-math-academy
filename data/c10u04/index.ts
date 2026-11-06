// Unit C10U04 Factors, Roots & Irrational Numbers - lesson registry
// Data transcribed from curriculum/content/C10U04-factors-roots.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { C10U04L1_GOAL, C10U04L1_ITEMS, C10U04L1_TEACHING, C10U04L1_VOCAB } from "./l1";
import { C10U04L2_GOAL, C10U04L2_ITEMS, C10U04L2_TEACHING, C10U04L2_VOCAB } from "./l2";
import { C10U04L3_GOAL, C10U04L3_ITEMS, C10U04L3_TEACHING, C10U04L3_VOCAB } from "./l3";
import { C10U04L4_GOAL, C10U04L4_ITEMS, C10U04L4_TEACHING, C10U04L4_VOCAB } from "./l4";
import { C10U04L5_GOAL, C10U04L5_ITEMS, C10U04L5_TEACHING, C10U04L5_VOCAB } from "./l5";
import { C10U04L6_GOAL, C10U04L6_ITEMS, C10U04L6_TEACHING, C10U04L6_VOCAB } from "./l6";
import { C10U04L7_GOAL, C10U04L7_ITEMS, C10U04L7_TEACHING, C10U04L7_VOCAB } from "./l7";
import { C10U04_QUIZA_ITEMS } from "./quiza";
import { C10U04_QUIZB_ITEMS } from "./quizb";

export const C10U04_META = {
  unitId: "c10u04",
  unitSlug: "c10u04",
  title: "Factors, Roots & Irrational Numbers",
  outcome: "AB-MAT10C-AN1 + AN2",
  badge: "Factors & Roots",
};

export const C10U04_LESSONS: Lesson[] = [
  { id: "c10u04-1", code: "L1", title: "Prime factorization", outcome: "AB-MAT10C-AN1" },
  { id: "c10u04-2", code: "L2", title: "Greatest common factor and lowest common multiple", outcome: "AB-MAT10C-AN1" },
  { id: "c10u04-3", code: "L3", title: "Perfect squares, perfect cubes, and their roots", outcome: "AB-MAT10C-AN1" },
  { id: "c10u04-4", code: "L4", title: "Irrational numbers on the number line", outcome: "AB-MAT10C-AN2" },
  { id: "c10u04-5", code: "L5", title: "Classifying and ordering real numbers", outcome: "AB-MAT10C-AN2" },
  { id: "c10u04-6", code: "L6", title: "Estimating square and cube roots", outcome: "AB-MAT10C-AN2" },
  { id: "c10u04-7", code: "L7", title: "Factors and roots clinic", outcome: "AB-MAT10C-AN1 + AN2" },
];

export interface C10U04LessonData {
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

export const C10U04_DATA: Record<string, C10U04LessonData> = {
  "c10u04-1": { goal: C10U04L1_GOAL, vocab: C10U04L1_VOCAB, teaching: C10U04L1_TEACHING, items: C10U04L1_ITEMS },
  "c10u04-2": { goal: C10U04L2_GOAL, vocab: C10U04L2_VOCAB, teaching: C10U04L2_TEACHING, items: C10U04L2_ITEMS },
  "c10u04-3": { goal: C10U04L3_GOAL, vocab: C10U04L3_VOCAB, teaching: C10U04L3_TEACHING, items: C10U04L3_ITEMS },
  "c10u04-4": { goal: C10U04L4_GOAL, vocab: C10U04L4_VOCAB, teaching: C10U04L4_TEACHING, items: C10U04L4_ITEMS },
  "c10u04-5": { goal: C10U04L5_GOAL, vocab: C10U04L5_VOCAB, teaching: C10U04L5_TEACHING, items: C10U04L5_ITEMS },
  "c10u04-6": { goal: C10U04L6_GOAL, vocab: C10U04L6_VOCAB, teaching: C10U04L6_TEACHING, items: C10U04L6_ITEMS },
  "c10u04-7": { goal: C10U04L7_GOAL, vocab: C10U04L7_VOCAB, teaching: C10U04L7_TEACHING, items: C10U04L7_ITEMS },
};

export const C10U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: C10U04_QUIZA_ITEMS,
  B: C10U04_QUIZB_ITEMS,
};
