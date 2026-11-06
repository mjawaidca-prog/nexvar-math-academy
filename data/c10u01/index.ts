// Unit C10U01 Measurement Systems & Conversions - lesson registry
// Data transcribed from curriculum/content/C10U01-measurement-systems.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { C10U01L1_GOAL, C10U01L1_ITEMS, C10U01L1_TEACHING, C10U01L1_VOCAB } from "./l1";
import { C10U01L2_GOAL, C10U01L2_ITEMS, C10U01L2_TEACHING, C10U01L2_VOCAB } from "./l2";
import { C10U01L3_GOAL, C10U01L3_ITEMS, C10U01L3_TEACHING, C10U01L3_VOCAB } from "./l3";
import { C10U01L4_GOAL, C10U01L4_ITEMS, C10U01L4_TEACHING, C10U01L4_VOCAB } from "./l4";
import { C10U01L5_GOAL, C10U01L5_ITEMS, C10U01L5_TEACHING, C10U01L5_VOCAB } from "./l5";
import { C10U01L6_GOAL, C10U01L6_ITEMS, C10U01L6_TEACHING, C10U01L6_VOCAB } from "./l6";
import { C10U01L7_GOAL, C10U01L7_ITEMS, C10U01L7_TEACHING, C10U01L7_VOCAB } from "./l7";
import { C10U01_QUIZA_ITEMS } from "./quiza";
import { C10U01_QUIZB_ITEMS } from "./quizb";

export const C10U01_META = {
  unitId: "c10u01",
  unitSlug: "c10u01",
  title: "Measurement Systems & Conversions",
  outcome: "AB-MAT10C-M1",
  badge: "Measurement Systems",
};

export const C10U01_LESSONS: Lesson[] = [
  { id: "c10u01-1", code: "L1", title: "The SI System: Linear Measurement and Referents", outcome: "AB-MAT10C-M1" },
  { id: "c10u01-2", code: "L2", title: "The Imperial System: Linear Measurement in Fractions of an Inch", outcome: "AB-MAT10C-M1" },
  { id: "c10u01-3", code: "L3", title: "Converting Within and Between Systems (Factors Provided)", outcome: "AB-MAT10C-M1" },
  { id: "c10u01-4", code: "L4", title: "Perimeter Problems in Both Systems", outcome: "AB-MAT10C-M1" },
  { id: "c10u01-5", code: "L5", title: "Circumference and Composite Perimeters", outcome: "AB-MAT10C-M1" },
  { id: "c10u01-6", code: "L6", title: "Estimating Measurements; Choosing Units and Referents", outcome: "AB-MAT10C-M1" },
  { id: "c10u01-7", code: "L7", title: "Measurement Clinic", outcome: "AB-MAT10C-M1" },
];

export interface C10U01LessonData {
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

export const C10U01_DATA: Record<string, C10U01LessonData> = {
  "c10u01-1": { goal: C10U01L1_GOAL, vocab: C10U01L1_VOCAB, teaching: C10U01L1_TEACHING, items: C10U01L1_ITEMS },
  "c10u01-2": { goal: C10U01L2_GOAL, vocab: C10U01L2_VOCAB, teaching: C10U01L2_TEACHING, items: C10U01L2_ITEMS },
  "c10u01-3": { goal: C10U01L3_GOAL, vocab: C10U01L3_VOCAB, teaching: C10U01L3_TEACHING, items: C10U01L3_ITEMS },
  "c10u01-4": { goal: C10U01L4_GOAL, vocab: C10U01L4_VOCAB, teaching: C10U01L4_TEACHING, items: C10U01L4_ITEMS },
  "c10u01-5": { goal: C10U01L5_GOAL, vocab: C10U01L5_VOCAB, teaching: C10U01L5_TEACHING, items: C10U01L5_ITEMS },
  "c10u01-6": { goal: C10U01L6_GOAL, vocab: C10U01L6_VOCAB, teaching: C10U01L6_TEACHING, items: C10U01L6_ITEMS },
  "c10u01-7": { goal: C10U01L7_GOAL, vocab: C10U01L7_VOCAB, teaching: C10U01L7_TEACHING, items: C10U01L7_ITEMS },
};

export const C10U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: C10U01_QUIZA_ITEMS,
  B: C10U01_QUIZB_ITEMS,
};
