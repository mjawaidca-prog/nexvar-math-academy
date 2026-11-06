// Unit T3U07 Primary Trigonometric Ratios - lesson registry
// Data transcribed from curriculum/content/T3U07-trigonometry.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { T3U07L1_GOAL, T3U07L1_ITEMS, T3U07L1_TEACHING, T3U07L1_VOCAB } from "./l1";
import { T3U07L2_GOAL, T3U07L2_ITEMS, T3U07L2_TEACHING, T3U07L2_VOCAB } from "./l2";
import { T3U07L3_GOAL, T3U07L3_ITEMS, T3U07L3_TEACHING, T3U07L3_VOCAB } from "./l3";
import { T3U07_QUIZA_ITEMS } from "./quiza";
import { T3U07_QUIZB_ITEMS } from "./quizb";

export const T3U07_META = {
  unitId: "t3u07",
  unitSlug: "t3u07",
  title: "Primary Trigonometric Ratios",
  outcome: "AB-MAT10-3-G4",
  badge: "Trigonometry",
};

export const T3U07_LESSONS: Lesson[] = [
  { id: "t3u07-1", code: "L1", title: "Ratios born from similar right triangles: patterns", outcome: "AB-MAT10-3-G4" },
  { id: "t3u07-2", code: "L2", title: "Sine, cosine, tangent: finding a side", outcome: "AB-MAT10-3-G4" },
  { id: "t3u07-3", code: "L3", title: "Finding an angle; solving job-site problems", outcome: "AB-MAT10-3-G4" },
];

export interface T3U07LessonData {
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

export const T3U07_DATA: Record<string, T3U07LessonData> = {
  "t3u07-1": { goal: T3U07L1_GOAL, vocab: T3U07L1_VOCAB, teaching: T3U07L1_TEACHING, items: T3U07L1_ITEMS },
  "t3u07-2": { goal: T3U07L2_GOAL, vocab: T3U07L2_VOCAB, teaching: T3U07L2_TEACHING, items: T3U07L2_ITEMS },
  "t3u07-3": { goal: T3U07L3_GOAL, vocab: T3U07L3_VOCAB, teaching: T3U07L3_TEACHING, items: T3U07L3_ITEMS },
};

export const T3U07_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: T3U07_QUIZA_ITEMS,
  B: T3U07_QUIZB_ITEMS,
};
