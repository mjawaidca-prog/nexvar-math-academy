// Unit T3U11 Spatial Puzzles & Games - lesson registry
// Data transcribed from curriculum/content/T3U11-spatial-puzzles.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { T3U11L1_GOAL, T3U11L1_ITEMS, T3U11L1_TEACHING, T3U11L1_VOCAB } from "./l1";
import { T3U11L2_GOAL, T3U11L2_ITEMS, T3U11L2_TEACHING, T3U11L2_VOCAB } from "./l2";
import { T3U11_QUIZA_ITEMS } from "./quiza";
import { T3U11_QUIZB_ITEMS } from "./quizb";

export const T3U11_META = {
  unitId: "t3u11",
  unitSlug: "t3u11",
  title: "Spatial Puzzles & Games",
  outcome: "AB-MAT10-3-G1",
  badge: "Spatial Puzzles",
};

export const T3U11_LESSONS: Lesson[] = [
  { id: "t3u11-1", code: "L1", title: "Solving spatial puzzles: strategies that work (model, list, work backward)", outcome: "AB-MAT10-3-G1" },
  { id: "t3u11-2", code: "L2", title: "Find the error; create your own variation", outcome: "AB-MAT10-3-G1" },
];

export interface T3U11LessonData {
  goal: string;
  vocab: { term: string; def: string }[];
  teaching: {
    workedExample: string;
    selfExplanation: { prompt: string; choices: string[]; answer: string };
    paired: string;
    faded: string;
    visuals?: { workedExample?: VisualSpec; paired?: VisualSpec };
  };
  items: PracticeItem[];
}

export const T3U11_DATA: Record<string, T3U11LessonData> = {
  "t3u11-1": { goal: T3U11L1_GOAL, vocab: T3U11L1_VOCAB, teaching: T3U11L1_TEACHING, items: T3U11L1_ITEMS },
  "t3u11-2": { goal: T3U11L2_GOAL, vocab: T3U11L2_VOCAB, teaching: T3U11L2_TEACHING, items: T3U11L2_ITEMS },
};

export const T3U11_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: T3U11_QUIZA_ITEMS,
  B: T3U11_QUIZB_ITEMS,
};
