// Unit G8U11 Statistics: Shape & Circle Graphs - lesson registry
// Data transcribed from curriculum/content/G8U11-distribution-shape.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G8U11L1_GOAL, G8U11L1_ITEMS, G8U11L1_TEACHING, G8U11L1_VOCAB } from "./l1";
import { G8U11L2_GOAL, G8U11L2_ITEMS, G8U11L2_TEACHING, G8U11L2_VOCAB } from "./l2";
import { G8U11L3_GOAL, G8U11L3_ITEMS, G8U11L3_TEACHING, G8U11L3_VOCAB } from "./l3";
import { G8U11L4_GOAL, G8U11L4_ITEMS, G8U11L4_TEACHING, G8U11L4_VOCAB } from "./l4";
import { G8U11L5_GOAL, G8U11L5_ITEMS, G8U11L5_TEACHING, G8U11L5_VOCAB } from "./l5";
import { G8U11_QUIZA_ITEMS } from "./quiza";
import { G8U11_QUIZB_ITEMS } from "./quizb";

export const G8U11_META = {
  unitId: "g8u11",
  unitSlug: "g8u11",
  title: "Statistics: Shape & Circle Graphs",
  outcome: "AB-G8-8ST1.1/8ST1.2",
  badge: "Distribution Shape",
};

export const G8U11_LESSONS: Lesson[] = [
  { id: "g8u11-1", code: "L1", title: "Shapes of Distributions: Symmetric, Uniform, Skewed", outcome: "AB-G8-8ST1.1" },
  { id: "g8u11-2", code: "L2", title: "Mean or Median? Choosing by Shape", outcome: "AB-G8-8ST1.1" },
  { id: "g8u11-3", code: "L3", title: "Circle Graphs: Building from Percents", outcome: "AB-G8-8ST1.2" },
  { id: "g8u11-4", code: "L4", title: "Reading Circle Graphs; Comparing Representations of the Same Data", outcome: "AB-G8-8ST1.2" },
  { id: "g8u11-5", code: "L5", title: "Statistics Clinic", outcome: "AB-G8-8ST1.1/8ST1.2" },
];

export interface G8U11LessonData {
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

export const G8U11_DATA: Record<string, G8U11LessonData> = {
  "g8u11-1": { goal: G8U11L1_GOAL, vocab: G8U11L1_VOCAB, teaching: G8U11L1_TEACHING, items: G8U11L1_ITEMS },
  "g8u11-2": { goal: G8U11L2_GOAL, vocab: G8U11L2_VOCAB, teaching: G8U11L2_TEACHING, items: G8U11L2_ITEMS },
  "g8u11-3": { goal: G8U11L3_GOAL, vocab: G8U11L3_VOCAB, teaching: G8U11L3_TEACHING, items: G8U11L3_ITEMS },
  "g8u11-4": { goal: G8U11L4_GOAL, vocab: G8U11L4_VOCAB, teaching: G8U11L4_TEACHING, items: G8U11L4_ITEMS },
  "g8u11-5": { goal: G8U11L5_GOAL, vocab: G8U11L5_VOCAB, teaching: G8U11L5_TEACHING, items: G8U11L5_ITEMS },
};

export const G8U11_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G8U11_QUIZA_ITEMS,
  B: G8U11_QUIZB_ITEMS,
};
