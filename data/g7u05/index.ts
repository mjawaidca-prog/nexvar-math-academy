// Unit G7U05 Patterns & Linear Relations - lesson registry
// Data transcribed from curriculum/content/G7U05-L1..L5 and G7U05-QUIZ-A-and-B.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G7U05L1_GOAL, G7U05L1_ITEMS, G7U05L1_TEACHING, G7U05L1_VOCAB } from "./l1";
import { G7U05L2_GOAL, G7U05L2_ITEMS, G7U05L2_TEACHING, G7U05L2_VOCAB } from "./l2";
import { G7U05L3_GOAL, G7U05L3_ITEMS, G7U05L3_TEACHING, G7U05L3_VOCAB } from "./l3";
import { G7U05L4_GOAL, G7U05L4_ITEMS, G7U05L4_TEACHING, G7U05L4_VOCAB } from "./l4";
import { G7U05L5_GOAL, G7U05L5_ITEMS, G7U05L5_TEACHING, G7U05L5_VOCAB } from "./l5";
import { G7U05_QUIZA_ITEMS } from "./quiza";
import { G7U05_QUIZB_ITEMS } from "./quizb";

export const G7U05_META = {
  unitId: "g7u05",
  unitSlug: "g7u05",
  title: "Patterns & Linear Relations",
  outcome: "AB-G7-PR1/PR2",
  badge: "Linear Relations",
};

export const G7U05_LESSONS: Lesson[] = [
  { id: "g7u05-1", code: "L1", title: "From patterns to linear relations", outcome: "AB-G7-PR1" },
  { id: "g7u05-2", code: "L2", title: "Equivalent linear relations", outcome: "AB-G7-PR1" },
  { id: "g7u05-3", code: "L3", title: "Tables of values from a linear relation", outcome: "AB-G7-PR2" },
  { id: "g7u05-4", code: "L4", title: "Graphing a table of values", outcome: "AB-G7-PR2" },
  { id: "g7u05-5", code: "L5", title: "Reading graphs to solve problems", outcome: "AB-G7-PR2" },
];

export interface G7U05LessonData {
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

export const G7U05_DATA: Record<string, G7U05LessonData> = {
  "g7u05-1": { goal: G7U05L1_GOAL, vocab: G7U05L1_VOCAB, teaching: G7U05L1_TEACHING, items: G7U05L1_ITEMS },
  "g7u05-2": { goal: G7U05L2_GOAL, vocab: G7U05L2_VOCAB, teaching: G7U05L2_TEACHING, items: G7U05L2_ITEMS },
  "g7u05-3": { goal: G7U05L3_GOAL, vocab: G7U05L3_VOCAB, teaching: G7U05L3_TEACHING, items: G7U05L3_ITEMS },
  "g7u05-4": { goal: G7U05L4_GOAL, vocab: G7U05L4_VOCAB, teaching: G7U05L4_TEACHING, items: G7U05L4_ITEMS },
  "g7u05-5": { goal: G7U05L5_GOAL, vocab: G7U05L5_VOCAB, teaching: G7U05L5_TEACHING, items: G7U05L5_ITEMS },
};

export const G7U05_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G7U05_QUIZA_ITEMS,
  B: G7U05_QUIZB_ITEMS,
};
