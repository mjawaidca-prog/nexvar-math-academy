// Unit T3U03 Linear Measurement Problems - lesson registry
// Data transcribed from curriculum/content/T3U03-linear-measurement.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { T3U03L1_GOAL, T3U03L1_ITEMS, T3U03L1_TEACHING, T3U03L1_VOCAB } from "./l1";
import { T3U03L2_GOAL, T3U03L2_ITEMS, T3U03L2_TEACHING, T3U03L2_VOCAB } from "./l2";
import { T3U03L3_GOAL, T3U03L3_ITEMS, T3U03L3_TEACHING, T3U03L3_VOCAB } from "./l3";
import { T3U03L4_GOAL, T3U03L4_ITEMS, T3U03L4_TEACHING, T3U03L4_VOCAB } from "./l4";
import { T3U03_QUIZA_ITEMS } from "./quiza";
import { T3U03_QUIZB_ITEMS } from "./quizb";

export const T3U03_META = {
  unitId: "t3u03",
  unitSlug: "t3u03",
  title: "Linear Measurement Problems",
  outcome: "AB-MAT10-3-M3",
  badge: "Measuring Length",
};

export const T3U03_LESSONS: Lesson[] = [
  { id: "t3u03-1", code: "L1", title: "Referents and estimating linear measurements", outcome: "AB-MAT10-3-M3" },
  { id: "t3u03-2", code: "L2", title: "Measuring well: inside and outside diameters, midpoints", outcome: "AB-MAT10-3-M3" },
  { id: "t3u03-3", code: "L3", title: "Perimeter, circumference, and length + width + height problems", outcome: "AB-MAT10-3-M3/A1" },
  { id: "t3u03-4", code: "L4", title: "Measurement arithmetic clinic: decimals and fractions", outcome: "AB-MAT10-3-M3/A1" },
];

export interface T3U03LessonData {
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

export const T3U03_DATA: Record<string, T3U03LessonData> = {
  "t3u03-1": { goal: T3U03L1_GOAL, vocab: T3U03L1_VOCAB, teaching: T3U03L1_TEACHING, items: T3U03L1_ITEMS },
  "t3u03-2": { goal: T3U03L2_GOAL, vocab: T3U03L2_VOCAB, teaching: T3U03L2_TEACHING, items: T3U03L2_ITEMS },
  "t3u03-3": { goal: T3U03L3_GOAL, vocab: T3U03L3_VOCAB, teaching: T3U03L3_TEACHING, items: T3U03L3_ITEMS },
  "t3u03-4": { goal: T3U03L4_GOAL, vocab: T3U03L4_VOCAB, teaching: T3U03L4_TEACHING, items: T3U03L4_ITEMS },
};

export const T3U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: T3U03_QUIZA_ITEMS,
  B: T3U03_QUIZB_ITEMS,
};
