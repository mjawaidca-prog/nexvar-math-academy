// Unit G5U13 Statistics: Frequency & Mode - lesson registry
// Data transcribed from curriculum/content/G5U13-frequency-mode.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G5U13L1_GOAL, G5U13L1_ITEMS, G5U13L1_TEACHING, G5U13L1_VOCAB } from "./l1";
import { G5U13L2_GOAL, G5U13L2_ITEMS, G5U13L2_TEACHING, G5U13L2_VOCAB } from "./l2";
import { G5U13L3_GOAL, G5U13L3_ITEMS, G5U13L3_TEACHING, G5U13L3_VOCAB } from "./l3";
import { G5U13L4_GOAL, G5U13L4_ITEMS, G5U13L4_TEACHING, G5U13L4_VOCAB } from "./l4";
import { G5U13L5_GOAL, G5U13L5_ITEMS, G5U13L5_TEACHING, G5U13L5_VOCAB } from "./l5";
import { G5U13_QUIZA_ITEMS } from "./quiza";
import { G5U13_QUIZB_ITEMS } from "./quizb";

export const G5U13_META = {
  unitId: "g5u13",
  unitSlug: "g5u13",
  title: "Statistics: Frequency & Mode",
  outcome: "AB-G5-5ST1",
  badge: "Frequency & Mode",
};

export const G5U13_LESSONS: Lesson[] = [
  { id: "g5u13-1", code: "L1", title: "Frequency: Tallying and Frequency Tables", outcome: "AB-G5-5ST1.1" },
  { id: "g5u13-2", code: "L2", title: "The Mode: None, One, or Several", outcome: "AB-G5-5ST1.1" },
  { id: "g5u13-3", code: "L3", title: "Bar Graphs and Dot Plots of Categorical Data", outcome: "AB-G5-5ST1.1/5ST1.2" },
  { id: "g5u13-4", code: "L4", title: "Stem-and-Leaf Plots", outcome: "AB-G5-5ST1.1/5ST1.2" },
  { id: "g5u13-5", code: "L5", title: "Asking Good Questions; Interpreting Data Clinic", outcome: "AB-G5-5ST1.2/5ST1.1" },
];

export interface G5U13LessonData {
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

export const G5U13_DATA: Record<string, G5U13LessonData> = {
  "g5u13-1": { goal: G5U13L1_GOAL, vocab: G5U13L1_VOCAB, teaching: G5U13L1_TEACHING, items: G5U13L1_ITEMS },
  "g5u13-2": { goal: G5U13L2_GOAL, vocab: G5U13L2_VOCAB, teaching: G5U13L2_TEACHING, items: G5U13L2_ITEMS },
  "g5u13-3": { goal: G5U13L3_GOAL, vocab: G5U13L3_VOCAB, teaching: G5U13L3_TEACHING, items: G5U13L3_ITEMS },
  "g5u13-4": { goal: G5U13L4_GOAL, vocab: G5U13L4_VOCAB, teaching: G5U13L4_TEACHING, items: G5U13L4_ITEMS },
  "g5u13-5": { goal: G5U13L5_GOAL, vocab: G5U13L5_VOCAB, teaching: G5U13L5_TEACHING, items: G5U13L5_ITEMS },
};

export const G5U13_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G5U13_QUIZA_ITEMS,
  B: G5U13_QUIZB_ITEMS,
};
