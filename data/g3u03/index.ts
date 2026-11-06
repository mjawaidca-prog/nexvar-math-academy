// Unit G3U03 Addition & Subtraction within 1000 - lesson registry
// Data transcribed from curriculum/content/G3U03-add-subtract.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G3U03L1_GOAL, G3U03L1_ITEMS, G3U03L1_TEACHING, G3U03L1_VOCAB } from "./l1";
import { G3U03L2_GOAL, G3U03L2_ITEMS, G3U03L2_TEACHING, G3U03L2_VOCAB } from "./l2";
import { G3U03L3_GOAL, G3U03L3_ITEMS, G3U03L3_TEACHING, G3U03L3_VOCAB } from "./l3";
import { G3U03L4_GOAL, G3U03L4_ITEMS, G3U03L4_TEACHING, G3U03L4_VOCAB } from "./l4";
import { G3U03L5_GOAL, G3U03L5_ITEMS, G3U03L5_TEACHING, G3U03L5_VOCAB } from "./l5";
import { G3U03_QUIZA_ITEMS } from "./quiza";
import { G3U03_QUIZB_ITEMS } from "./quizb";

export const G3U03_META = {
  unitId: "g3u03",
  unitSlug: "g3u03",
  title: "Addition & Subtraction within 1000",
  outcome: "AB-MAT3-N2",
  badge: "Addition & Subtraction",
};

export const G3U03_LESSONS: Lesson[] = [
  { id: "g3u03-1", code: "L1", title: "From two-digit to three-digit strategies", outcome: "AB-MAT3-N2" },
  { id: "g3u03-2", code: "L2", title: "Regrouping by place value: modelling addition and subtraction", outcome: "AB-MAT3-N2" },
  { id: "g3u03-3", code: "L3", title: "The standard algorithms for addition and subtraction", outcome: "AB-MAT3-N2" },
  { id: "g3u03-4", code: "L4", title: "Estimating sums and differences", outcome: "AB-MAT3-N2" },
  { id: "g3u03-5", code: "L5", title: "Addition and subtraction problem-solving clinic", outcome: "AB-MAT3-N2" },
];

export interface G3U03LessonData {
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

export const G3U03_DATA: Record<string, G3U03LessonData> = {
  "g3u03-1": { goal: G3U03L1_GOAL, vocab: G3U03L1_VOCAB, teaching: G3U03L1_TEACHING, items: G3U03L1_ITEMS },
  "g3u03-2": { goal: G3U03L2_GOAL, vocab: G3U03L2_VOCAB, teaching: G3U03L2_TEACHING, items: G3U03L2_ITEMS },
  "g3u03-3": { goal: G3U03L3_GOAL, vocab: G3U03L3_VOCAB, teaching: G3U03L3_TEACHING, items: G3U03L3_ITEMS },
  "g3u03-4": { goal: G3U03L4_GOAL, vocab: G3U03L4_VOCAB, teaching: G3U03L4_TEACHING, items: G3U03L4_ITEMS },
  "g3u03-5": { goal: G3U03L5_GOAL, vocab: G3U03L5_VOCAB, teaching: G3U03L5_TEACHING, items: G3U03L5_ITEMS },
};

export const G3U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G3U03_QUIZA_ITEMS,
  B: G3U03_QUIZB_ITEMS,
};
