// Unit U08 Measurement: Area & Volume - lesson registry
// Data transcribed from curriculum/content/U08-L1..L7 and U08-QUIZ-A-and-B.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { U08L1_GOAL, U08L1_ITEMS, U08L1_TEACHING, U08L1_VOCAB } from "./l1";
import { U08L2_GOAL, U08L2_ITEMS, U08L2_TEACHING, U08L2_VOCAB } from "./l2";
import { U08L3_GOAL, U08L3_ITEMS, U08L3_TEACHING, U08L3_VOCAB } from "./l3";
import { U08L4_GOAL, U08L4_ITEMS, U08L4_TEACHING, U08L4_VOCAB } from "./l4";
import { U08L5_GOAL, U08L5_ITEMS, U08L5_TEACHING, U08L5_VOCAB } from "./l5";
import { U08L6_GOAL, U08L6_ITEMS, U08L6_TEACHING, U08L6_VOCAB } from "./l6";
import { U08L7_GOAL, U08L7_ITEMS, U08L7_TEACHING, U08L7_VOCAB } from "./l7";
import { U08_QUIZA_ITEMS } from "./quiza";
import { U08_QUIZB_ITEMS } from "./quizb";

export const U08_META = {
  unitId: "u08",
  unitSlug: "u08",
  title: "Measurement: Area & Volume",
  outcome: "AB-MAT6-M1/M2",
  badge: "Measurement",
};

export const U08_LESSONS: Lesson[] = [
  { id: "u08-1", code: "L1", title: "Area of a parallelogram: base times height", outcome: "AB-MAT6-M1" },
  { id: "u08-2", code: "L2", title: "Finding a missing base or height", outcome: "AB-MAT6-M1" },
  { id: "u08-3", code: "L3", title: "Area of a triangle: half the parallelogram", outcome: "AB-MAT6-M1" },
  { id: "u08-4", code: "L4", title: "Composite area", outcome: "AB-MAT6-M1" },
  { id: "u08-5", code: "L5", title: "What is volume: units and cubic centimetres", outcome: "AB-MAT6-M2" },
  { id: "u08-6", code: "L6", title: "Volume of a right rectangular prism", outcome: "AB-MAT6-M2" },
  { id: "u08-7", code: "L7", title: "Volume problem solving", outcome: "AB-MAT6-M2" },
];

export interface U08LessonData {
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
    };
  };
  items: PracticeItem[];
}

export const U08_DATA: Record<string, U08LessonData> = {
  "u08-1": { goal: U08L1_GOAL, vocab: U08L1_VOCAB, teaching: U08L1_TEACHING, items: U08L1_ITEMS },
  "u08-2": { goal: U08L2_GOAL, vocab: U08L2_VOCAB, teaching: U08L2_TEACHING, items: U08L2_ITEMS },
  "u08-3": { goal: U08L3_GOAL, vocab: U08L3_VOCAB, teaching: U08L3_TEACHING, items: U08L3_ITEMS },
  "u08-4": { goal: U08L4_GOAL, vocab: U08L4_VOCAB, teaching: U08L4_TEACHING, items: U08L4_ITEMS },
  "u08-5": { goal: U08L5_GOAL, vocab: U08L5_VOCAB, teaching: U08L5_TEACHING, items: U08L5_ITEMS },
  "u08-6": { goal: U08L6_GOAL, vocab: U08L6_VOCAB, teaching: U08L6_TEACHING, items: U08L6_ITEMS },
  "u08-7": { goal: U08L7_GOAL, vocab: U08L7_VOCAB, teaching: U08L7_TEACHING, items: U08L7_ITEMS },
};

export const U08_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: U08_QUIZA_ITEMS,
  B: U08_QUIZB_ITEMS,
};
