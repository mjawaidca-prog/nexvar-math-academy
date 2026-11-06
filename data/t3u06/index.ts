// Unit T3U06 Similarity of Polygons - lesson registry
// Data transcribed from curriculum/content/T3U06-similarity.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { T3U06L1_GOAL, T3U06L1_ITEMS, T3U06L1_TEACHING, T3U06L1_VOCAB } from "./l1";
import { T3U06L2_GOAL, T3U06L2_ITEMS, T3U06L2_TEACHING, T3U06L2_VOCAB } from "./l2";
import { T3U06L3_GOAL, T3U06L3_ITEMS, T3U06L3_TEACHING, T3U06L3_VOCAB } from "./l3";
import { T3U06_QUIZA_ITEMS } from "./quiza";
import { T3U06_QUIZB_ITEMS } from "./quizb";

export const T3U06_META = {
  unitId: "t3u06",
  unitSlug: "t3u06",
  title: "Similarity of Polygons",
  outcome: "AB-MAT10-3-G3",
  badge: "Similarity",
};

export const T3U06_LESSONS: Lesson[] = [
  { id: "t3u06-1", code: "L1", title: "Similar convex polygons: corresponding sides and angles", outcome: "AB-MAT10-3-G3" },
  { id: "t3u06-2", code: "L2", title: "Scale, indirect measurement, and nested right triangles", outcome: "AB-MAT10-3-G3" },
  { id: "t3u06-3", code: "L3", title: "Similarity clinic", outcome: "AB-MAT10-3-G3" },
];

export interface T3U06LessonData {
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

export const T3U06_DATA: Record<string, T3U06LessonData> = {
  "t3u06-1": { goal: T3U06L1_GOAL, vocab: T3U06L1_VOCAB, teaching: T3U06L1_TEACHING, items: T3U06L1_ITEMS },
  "t3u06-2": { goal: T3U06L2_GOAL, vocab: T3U06L2_VOCAB, teaching: T3U06L2_TEACHING, items: T3U06L2_ITEMS },
  "t3u06-3": { goal: T3U06L3_GOAL, vocab: T3U06L3_VOCAB, teaching: T3U06L3_TEACHING, items: T3U06L3_ITEMS },
};

export const T3U06_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: T3U06_QUIZA_ITEMS,
  B: T3U06_QUIZB_ITEMS,
};
