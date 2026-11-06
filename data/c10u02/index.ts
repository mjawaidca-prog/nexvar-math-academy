// Unit C10U02 Surface Area & Volume - lesson registry
// Data transcribed from curriculum/content/C10U02-surface-area-volume.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { C10U02L1_GOAL, C10U02L1_ITEMS, C10U02L1_TEACHING, C10U02L1_VOCAB } from "./l1";
import { C10U02L2_GOAL, C10U02L2_ITEMS, C10U02L2_TEACHING, C10U02L2_VOCAB } from "./l2";
import { C10U02L3_GOAL, C10U02L3_ITEMS, C10U02L3_TEACHING, C10U02L3_VOCAB } from "./l3";
import { C10U02L4_GOAL, C10U02L4_ITEMS, C10U02L4_TEACHING, C10U02L4_VOCAB } from "./l4";
import { C10U02L5_GOAL, C10U02L5_ITEMS, C10U02L5_TEACHING, C10U02L5_VOCAB } from "./l5";
import { C10U02L6_GOAL, C10U02L6_ITEMS, C10U02L6_TEACHING, C10U02L6_VOCAB } from "./l6";
import { C10U02L7_GOAL, C10U02L7_ITEMS, C10U02L7_TEACHING, C10U02L7_VOCAB } from "./l7";
import { C10U02L8_GOAL, C10U02L8_ITEMS, C10U02L8_TEACHING, C10U02L8_VOCAB } from "./l8";
import { C10U02_QUIZA_ITEMS } from "./quiza";
import { C10U02_QUIZB_ITEMS } from "./quizb";

export const C10U02_META = {
  unitId: "c10u02",
  unitSlug: "c10u02",
  title: "Surface Area & Volume",
  outcome: "AB-MAT10C-M2",
  badge: "Surface & Volume",
};

export const C10U02_LESSONS: Lesson[] = [
  { id: "c10u02-1", code: "L1", title: "Surface Area of Right Prisms", outcome: "AB-MAT10C-M2" },
  { id: "c10u02-2", code: "L2", title: "Surface Area of Right Pyramids", outcome: "AB-MAT10C-M2" },
  { id: "c10u02-3", code: "L3", title: "Surface Area of Right Cylinders", outcome: "AB-MAT10C-M2" },
  { id: "c10u02-4", code: "L4", title: "Surface Area of Right Cones", outcome: "AB-MAT10C-M2" },
  { id: "c10u02-5", code: "L5", title: "Surface Area of Spheres and Composite Objects", outcome: "AB-MAT10C-M2" },
  { id: "c10u02-6", code: "L6", title: "Volume of Right Prisms and Pyramids", outcome: "AB-MAT10C-M2" },
  { id: "c10u02-7", code: "L7", title: "Volume of Right Cylinders, Cones and Spheres", outcome: "AB-MAT10C-M2" },
  { id: "c10u02-8", code: "L8", title: "Surface Area and Volume Clinic", outcome: "AB-MAT10C-M2" },
];

export interface C10U02LessonData {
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

export const C10U02_DATA: Record<string, C10U02LessonData> = {
  "c10u02-1": { goal: C10U02L1_GOAL, vocab: C10U02L1_VOCAB, teaching: C10U02L1_TEACHING, items: C10U02L1_ITEMS },
  "c10u02-2": { goal: C10U02L2_GOAL, vocab: C10U02L2_VOCAB, teaching: C10U02L2_TEACHING, items: C10U02L2_ITEMS },
  "c10u02-3": { goal: C10U02L3_GOAL, vocab: C10U02L3_VOCAB, teaching: C10U02L3_TEACHING, items: C10U02L3_ITEMS },
  "c10u02-4": { goal: C10U02L4_GOAL, vocab: C10U02L4_VOCAB, teaching: C10U02L4_TEACHING, items: C10U02L4_ITEMS },
  "c10u02-5": { goal: C10U02L5_GOAL, vocab: C10U02L5_VOCAB, teaching: C10U02L5_TEACHING, items: C10U02L5_ITEMS },
  "c10u02-6": { goal: C10U02L6_GOAL, vocab: C10U02L6_VOCAB, teaching: C10U02L6_TEACHING, items: C10U02L6_ITEMS },
  "c10u02-7": { goal: C10U02L7_GOAL, vocab: C10U02L7_VOCAB, teaching: C10U02L7_TEACHING, items: C10U02L7_ITEMS },
  "c10u02-8": { goal: C10U02L8_GOAL, vocab: C10U02L8_VOCAB, teaching: C10U02L8_TEACHING, items: C10U02L8_ITEMS },
};

export const C10U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: C10U02_QUIZA_ITEMS,
  B: C10U02_QUIZB_ITEMS,
};
