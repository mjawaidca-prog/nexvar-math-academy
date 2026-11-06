// Unit U07 Geometry & Coordinates - lesson registry
// Data transcribed from curriculum/content/U07-L1..L8 and U07-QUIZ-A-and-B.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { U07L1_GOAL, U07L1_ITEMS, U07L1_TEACHING, U07L1_VOCAB } from "./l1";
import { U07L2_GOAL, U07L2_ITEMS, U07L2_TEACHING, U07L2_VOCAB } from "./l2";
import { U07L3_GOAL, U07L3_ITEMS, U07L3_TEACHING, U07L3_VOCAB } from "./l3";
import { U07L4_GOAL, U07L4_ITEMS, U07L4_TEACHING, U07L4_VOCAB } from "./l4";
import { U07L5_GOAL, U07L5_ITEMS, U07L5_TEACHING, U07L5_VOCAB } from "./l5";
import { U07L6_GOAL, U07L6_ITEMS, U07L6_TEACHING, U07L6_VOCAB } from "./l6";
import { U07L7_GOAL, U07L7_ITEMS, U07L7_TEACHING, U07L7_VOCAB } from "./l7";
import { U07L8_GOAL, U07L8_ITEMS, U07L8_TEACHING, U07L8_VOCAB } from "./l8";
import { U07_QUIZA_ITEMS } from "./quiza";
import { U07_QUIZB_ITEMS } from "./quizb";

export const U07_META = {
  unitId: "u07",
  unitSlug: "u07",
  title: "Geometry & Coordinates",
  outcome: "AB-MAT6-G1/CG1",
  badge: "Geometry",
};

export const U07_LESSONS: Lesson[] = [
  { id: "u07-1", code: "L1", title: "Reflection symmetry", outcome: "AB-MAT6-G1" },
  { id: "u07-2", code: "L2", title: "Rotation symmetry", outcome: "AB-MAT6-G1" },
  { id: "u07-3", code: "L3", title: "Tessellations and symmetry in design", outcome: "AB-MAT6-G1" },
  { id: "u07-4", code: "L4", title: "Congruence: same size, same shape", outcome: "AB-MAT6-G1" },
  { id: "u07-5", code: "L5", title: "The Cartesian plane: axes, origin and ordered pairs", outcome: "AB-MAT6-CG1" },
  { id: "u07-6", code: "L6", title: "Plotting and describing points and polygons", outcome: "AB-MAT6-CG1" },
  { id: "u07-7", code: "L7", title: "Translations on the Cartesian plane", outcome: "AB-MAT6-CG1" },
  { id: "u07-8", code: "L8", title: "Reflections and rotations on the Cartesian plane", outcome: "AB-MAT6-CG1" },
];

export interface U07LessonData {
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

export const U07_DATA: Record<string, U07LessonData> = {
  "u07-1": { goal: U07L1_GOAL, vocab: U07L1_VOCAB, teaching: U07L1_TEACHING, items: U07L1_ITEMS },
  "u07-2": { goal: U07L2_GOAL, vocab: U07L2_VOCAB, teaching: U07L2_TEACHING, items: U07L2_ITEMS },
  "u07-3": { goal: U07L3_GOAL, vocab: U07L3_VOCAB, teaching: U07L3_TEACHING, items: U07L3_ITEMS },
  "u07-4": { goal: U07L4_GOAL, vocab: U07L4_VOCAB, teaching: U07L4_TEACHING, items: U07L4_ITEMS },
  "u07-5": { goal: U07L5_GOAL, vocab: U07L5_VOCAB, teaching: U07L5_TEACHING, items: U07L5_ITEMS },
  "u07-6": { goal: U07L6_GOAL, vocab: U07L6_VOCAB, teaching: U07L6_TEACHING, items: U07L6_ITEMS },
  "u07-7": { goal: U07L7_GOAL, vocab: U07L7_VOCAB, teaching: U07L7_TEACHING, items: U07L7_ITEMS },
  "u07-8": { goal: U07L8_GOAL, vocab: U07L8_VOCAB, teaching: U07L8_TEACHING, items: U07L8_ITEMS },
};

export const U07_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: U07_QUIZA_ITEMS,
  B: U07_QUIZB_ITEMS,
};
