// Unit C10U03 Trigonometry of Right Triangles - lesson registry
// Data transcribed from curriculum/content/C10U03-trigonometry.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { C10U03L1_GOAL, C10U03L1_ITEMS, C10U03L1_TEACHING, C10U03L1_VOCAB } from "./l1";
import { C10U03L2_GOAL, C10U03L2_ITEMS, C10U03L2_TEACHING, C10U03L2_VOCAB } from "./l2";
import { C10U03L3_GOAL, C10U03L3_ITEMS, C10U03L3_TEACHING, C10U03L3_VOCAB } from "./l3";
import { C10U03L4_GOAL, C10U03L4_ITEMS, C10U03L4_TEACHING, C10U03L4_VOCAB } from "./l4";
import { C10U03L5_GOAL, C10U03L5_ITEMS, C10U03L5_TEACHING, C10U03L5_VOCAB } from "./l5";
import { C10U03L6_GOAL, C10U03L6_ITEMS, C10U03L6_TEACHING, C10U03L6_VOCAB } from "./l6";
import { C10U03L7_GOAL, C10U03L7_ITEMS, C10U03L7_TEACHING, C10U03L7_VOCAB } from "./l7";
import { C10U03_QUIZA_ITEMS } from "./quiza";
import { C10U03_QUIZB_ITEMS } from "./quizb";

export const C10U03_META = {
  unitId: "c10u03",
  unitSlug: "c10u03",
  title: "Trigonometry of Right Triangles",
  outcome: "AB-MAT10C Measurement SO 4",
  badge: "Trigonometry",
};

export const C10U03_LESSONS: Lesson[] = [
  { id: "c10u03-1", code: "L1", title: "Primary ratios from similar right triangles", outcome: "AB-MAT10C-M4" },
  { id: "c10u03-2", code: "L2", title: "Sine, cosine, tangent: finding a side", outcome: "AB-MAT10C-M4" },
  { id: "c10u03-3", code: "L3", title: "Finding an angle: inverse ratios", outcome: "AB-MAT10C-M4" },
  { id: "c10u03-4", code: "L4", title: "Solving a complete right triangle", outcome: "AB-MAT10C-M4" },
  { id: "c10u03-5", code: "L5", title: "Angles of elevation and depression", outcome: "AB-MAT10C-M4" },
  { id: "c10u03-6", code: "L6", title: "Multi-step trigonometry problems", outcome: "AB-MAT10C-M4" },
  { id: "c10u03-7", code: "L7", title: "Trigonometry clinic", outcome: "AB-MAT10C-M4" },
];

export interface C10U03LessonData {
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

export const C10U03_DATA: Record<string, C10U03LessonData> = {
  "c10u03-1": { goal: C10U03L1_GOAL, vocab: C10U03L1_VOCAB, teaching: C10U03L1_TEACHING, items: C10U03L1_ITEMS },
  "c10u03-2": { goal: C10U03L2_GOAL, vocab: C10U03L2_VOCAB, teaching: C10U03L2_TEACHING, items: C10U03L2_ITEMS },
  "c10u03-3": { goal: C10U03L3_GOAL, vocab: C10U03L3_VOCAB, teaching: C10U03L3_TEACHING, items: C10U03L3_ITEMS },
  "c10u03-4": { goal: C10U03L4_GOAL, vocab: C10U03L4_VOCAB, teaching: C10U03L4_TEACHING, items: C10U03L4_ITEMS },
  "c10u03-5": { goal: C10U03L5_GOAL, vocab: C10U03L5_VOCAB, teaching: C10U03L5_TEACHING, items: C10U03L5_ITEMS },
  "c10u03-6": { goal: C10U03L6_GOAL, vocab: C10U03L6_VOCAB, teaching: C10U03L6_TEACHING, items: C10U03L6_ITEMS },
  "c10u03-7": { goal: C10U03L7_GOAL, vocab: C10U03L7_VOCAB, teaching: C10U03L7_TEACHING, items: C10U03L7_ITEMS },
};

export const C10U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: C10U03_QUIZA_ITEMS,
  B: C10U03_QUIZB_ITEMS,
};
