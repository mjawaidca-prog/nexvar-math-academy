// Unit G7U09 Data: Central Tendency & Circle Graphs - lesson registry
// Data transcribed from curriculum/content/G7U09-L1..L5 and G7U09-QUIZ-A-and-B.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G7U09L1_GOAL, G7U09L1_ITEMS, G7U09L1_TEACHING, G7U09L1_VOCAB } from "./l1";
import { G7U09L2_GOAL, G7U09L2_ITEMS, G7U09L2_TEACHING, G7U09L2_VOCAB } from "./l2";
import { G7U09L3_GOAL, G7U09L3_ITEMS, G7U09L3_TEACHING, G7U09L3_VOCAB } from "./l3";
import { G7U09L4_GOAL, G7U09L4_ITEMS, G7U09L4_TEACHING, G7U09L4_VOCAB } from "./l4";
import { G7U09L5_GOAL, G7U09L5_ITEMS, G7U09L5_TEACHING, G7U09L5_VOCAB } from "./l5";
import { G7U09_QUIZA_ITEMS } from "./quiza";
import { G7U09_QUIZB_ITEMS } from "./quizb";

export const G7U09_META = {
  unitId: "g7u09",
  unitSlug: "g7u09",
  title: "Data: Central Tendency & Circle Graphs",
  outcome: "AB-G7-SP1/SP2/SP3",
  badge: "Data Analysis",
};

export const G7U09_LESSONS: Lesson[] = [
  { id: "g7u09-1", code: "L1", title: "Mean, median, mode and range", outcome: "AB-G7-SP1" },
  { id: "g7u09-2", code: "L2", title: "Choosing the most appropriate measure", outcome: "AB-G7-SP1" },
  { id: "g7u09-3", code: "L3", title: "What an outlier does", outcome: "AB-G7-SP2" },
  { id: "g7u09-4", code: "L4", title: "Constructing circle graphs", outcome: "AB-G7-SP3" },
  { id: "g7u09-5", code: "L5", title: "Interpreting circle graphs", outcome: "AB-G7-SP3" },
];

export interface G7U09LessonData {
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

export const G7U09_DATA: Record<string, G7U09LessonData> = {
  "g7u09-1": { goal: G7U09L1_GOAL, vocab: G7U09L1_VOCAB, teaching: G7U09L1_TEACHING, items: G7U09L1_ITEMS },
  "g7u09-2": { goal: G7U09L2_GOAL, vocab: G7U09L2_VOCAB, teaching: G7U09L2_TEACHING, items: G7U09L2_ITEMS },
  "g7u09-3": { goal: G7U09L3_GOAL, vocab: G7U09L3_VOCAB, teaching: G7U09L3_TEACHING, items: G7U09L3_ITEMS },
  "g7u09-4": { goal: G7U09L4_GOAL, vocab: G7U09L4_VOCAB, teaching: G7U09L4_TEACHING, items: G7U09L4_ITEMS },
  "g7u09-5": { goal: G7U09L5_GOAL, vocab: G7U09L5_VOCAB, teaching: G7U09L5_TEACHING, items: G7U09L5_ITEMS },
};

export const G7U09_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G7U09_QUIZA_ITEMS,
  B: G7U09_QUIZB_ITEMS,
};
