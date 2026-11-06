// Unit T3U05 The Pythagorean Theorem - lesson registry
// Data transcribed from curriculum/content/T3U05-pythagoras.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { T3U05L1_GOAL, T3U05L1_ITEMS, T3U05L1_TEACHING, T3U05L1_VOCAB } from "./l1";
import { T3U05L2_GOAL, T3U05L2_ITEMS, T3U05L2_TEACHING, T3U05L2_VOCAB } from "./l2";
import { T3U05L3_GOAL, T3U05L3_ITEMS, T3U05L3_TEACHING, T3U05L3_VOCAB } from "./l3";
import { T3U05_QUIZA_ITEMS } from "./quiza";
import { T3U05_QUIZB_ITEMS } from "./quizb";

export const T3U05_META = {
  unitId: "t3u05",
  unitSlug: "t3u05",
  title: "The Pythagorean Theorem",
  outcome: "AB-MAT10-3-G2",
  badge: "Pythagoras",
};

export const T3U05_LESSONS: Lesson[] = [
  { id: "t3u05-1", code: "L1", title: "Verifying the theorem; why right triangles only", outcome: "AB-MAT10-3-G2" },
  { id: "t3u05-2", code: "L2", title: "Finding a missing side (A1: isolating a leg threaded)", outcome: "AB-MAT10-3-G2" },
  { id: "t3u05-3", code: "L3", title: "Pythagoras on the job: clinic", outcome: "AB-MAT10-3-G2" },
];

export interface T3U05LessonData {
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

export const T3U05_DATA: Record<string, T3U05LessonData> = {
  "t3u05-1": { goal: T3U05L1_GOAL, vocab: T3U05L1_VOCAB, teaching: T3U05L1_TEACHING, items: T3U05L1_ITEMS },
  "t3u05-2": { goal: T3U05L2_GOAL, vocab: T3U05L2_VOCAB, teaching: T3U05L2_TEACHING, items: T3U05L2_ITEMS },
  "t3u05-3": { goal: T3U05L3_GOAL, vocab: T3U05L3_VOCAB, teaching: T3U05L3_TEACHING, items: T3U05L3_ITEMS },
};

export const T3U05_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: T3U05_QUIZA_ITEMS,
  B: T3U05_QUIZB_ITEMS,
};
