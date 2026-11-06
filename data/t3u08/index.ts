// Unit T3U08 Lines & Angles - lesson registry
// Data transcribed from curriculum/content/T3U08-lines-angles.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { T3U08L1_GOAL, T3U08L1_ITEMS, T3U08L1_TEACHING, T3U08L1_VOCAB } from "./l1";
import { T3U08L2_GOAL, T3U08L2_ITEMS, T3U08L2_TEACHING, T3U08L2_VOCAB } from "./l2";
import { T3U08L3_GOAL, T3U08L3_ITEMS, T3U08L3_TEACHING, T3U08L3_VOCAB } from "./l3";
import { T3U08_QUIZA_ITEMS } from "./quiza";
import { T3U08_QUIZB_ITEMS } from "./quizb";

export const T3U08_META = {
  unitId: "t3u08",
  unitSlug: "t3u08",
  title: "Lines & Angles",
  outcome: "AB-MAT10-3-G5/G6",
  badge: "Lines & Angles",
};

export const T3U08_LESSONS: Lesson[] = [
  { id: "t3u08-1", code: "L1", title: "Parallel, perpendicular and transversal lines: angle pairs", outcome: "AB-MAT10-3-G5" },
  { id: "t3u08-2", code: "L2", title: "Drawing, replicating and constructing angles (including reflex)", outcome: "AB-MAT10-3-G6" },
  { id: "t3u08-3", code: "L3", title: "Lines and angles clinic", outcome: "AB-MAT10-3-G5/G6" },
];

export interface T3U08LessonData {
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

export const T3U08_DATA: Record<string, T3U08LessonData> = {
  "t3u08-1": { goal: T3U08L1_GOAL, vocab: T3U08L1_VOCAB, teaching: T3U08L1_TEACHING, items: T3U08L1_ITEMS },
  "t3u08-2": { goal: T3U08L2_GOAL, vocab: T3U08L2_VOCAB, teaching: T3U08L2_TEACHING, items: T3U08L2_ITEMS },
  "t3u08-3": { goal: T3U08L3_GOAL, vocab: T3U08L3_VOCAB, teaching: T3U08L3_TEACHING, items: T3U08L3_ITEMS },
};

export const T3U08_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: T3U08_QUIZA_ITEMS,
  B: T3U08_QUIZB_ITEMS,
};
