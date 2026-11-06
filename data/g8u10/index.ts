// Unit G8U10 Linear Functions: Equations & Graphs - lesson registry
// Data transcribed from curriculum/content/G8U10-linear-functions.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G8U10L1_GOAL, G8U10L1_ITEMS, G8U10L1_TEACHING, G8U10L1_VOCAB } from "./l1";
import { G8U10L2_GOAL, G8U10L2_ITEMS, G8U10L2_TEACHING, G8U10L2_VOCAB } from "./l2";
import { G8U10L3_GOAL, G8U10L3_ITEMS, G8U10L3_TEACHING, G8U10L3_VOCAB } from "./l3";
import { G8U10L4_GOAL, G8U10L4_ITEMS, G8U10L4_TEACHING, G8U10L4_VOCAB } from "./l4";
import { G8U10L5_GOAL, G8U10L5_ITEMS, G8U10L5_TEACHING, G8U10L5_VOCAB } from "./l5";
import { G8U10_QUIZA_ITEMS } from "./quiza";
import { G8U10_QUIZB_ITEMS } from "./quizb";

export const G8U10_META = {
  unitId: "g8u10",
  unitSlug: "g8u10",
  title: "Linear Functions: Equations & Graphs",
  outcome: "AB-G8-8F1",
  badge: "Linear Functions",
};

export const G8U10_LESSONS: Lesson[] = [
  { id: "g8u10-1", code: "L1", title: "Linear functions and their graphs", outcome: "AB-G8-8F1" },
  { id: "g8u10-2", code: "L2", title: "Slope from two points", outcome: "AB-G8-8F1" },
  { id: "g8u10-3", code: "L3", title: "Slope-intercept form y = mx + b; the two intercepts", outcome: "AB-G8-8F1" },
  { id: "g8u10-4", code: "L4", title: "Parallel and perpendicular slopes; why a linear function has exactly one x-intercept", outcome: "AB-G8-8F1" },
  { id: "g8u10-5", code: "L5", title: "Linear functions clinic", outcome: "AB-G8-8F1" },
];

export interface G8U10LessonData {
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

export const G8U10_DATA: Record<string, G8U10LessonData> = {
  "g8u10-1": { goal: G8U10L1_GOAL, vocab: G8U10L1_VOCAB, teaching: G8U10L1_TEACHING, items: G8U10L1_ITEMS },
  "g8u10-2": { goal: G8U10L2_GOAL, vocab: G8U10L2_VOCAB, teaching: G8U10L2_TEACHING, items: G8U10L2_ITEMS },
  "g8u10-3": { goal: G8U10L3_GOAL, vocab: G8U10L3_VOCAB, teaching: G8U10L3_TEACHING, items: G8U10L3_ITEMS },
  "g8u10-4": { goal: G8U10L4_GOAL, vocab: G8U10L4_VOCAB, teaching: G8U10L4_TEACHING, items: G8U10L4_ITEMS },
  "g8u10-5": { goal: G8U10L5_GOAL, vocab: G8U10L5_VOCAB, teaching: G8U10L5_TEACHING, items: G8U10L5_ITEMS },
};

export const G8U10_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G8U10_QUIZA_ITEMS,
  B: G8U10_QUIZB_ITEMS,
};
