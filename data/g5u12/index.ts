// Unit G5U12 Patterns: Arithmetic Sequences - lesson registry
// Data transcribed from curriculum/content/G5U12-arithmetic-sequences.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G5U12L1_GOAL, G5U12L1_ITEMS, G5U12L1_TEACHING, G5U12L1_VOCAB } from "./l1";
import { G5U12L2_GOAL, G5U12L2_ITEMS, G5U12L2_TEACHING, G5U12L2_VOCAB } from "./l2";
import { G5U12L3_GOAL, G5U12L3_ITEMS, G5U12L3_TEACHING, G5U12L3_VOCAB } from "./l3";
import { G5U12L4_GOAL, G5U12L4_ITEMS, G5U12L4_TEACHING, G5U12L4_VOCAB } from "./l4";
import { G5U12_QUIZA_ITEMS } from "./quiza";
import { G5U12_QUIZB_ITEMS } from "./quizb";

export const G5U12_META = {
  unitId: "g5u12",
  unitSlug: "g5u12",
  title: "Patterns: Arithmetic Sequences",
  outcome: "AB-G5-5P1",
  badge: "Pattern Rules",
};

export const G5U12_LESSONS: Lesson[] = [
  { id: "g5u12-1", code: "L1", title: "Arithmetic Sequences in Tables of Values", outcome: "AB-G5-5P1" },
  { id: "g5u12-2", code: "L2", title: "The Pattern Rule: One Operation, in Words and in Symbols", outcome: "AB-G5-5P1" },
  { id: "g5u12-3", code: "L3", title: "Graphing a Sequence: Points on a Straight Line (First Quadrant)", outcome: "AB-G5-5P1" },
  { id: "g5u12-4", code: "L4", title: "Sequences Clinic: Missing Terms and New Sequences", outcome: "AB-G5-5P1" },
];

export interface G5U12LessonData {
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

export const G5U12_DATA: Record<string, G5U12LessonData> = {
  "g5u12-1": { goal: G5U12L1_GOAL, vocab: G5U12L1_VOCAB, teaching: G5U12L1_TEACHING, items: G5U12L1_ITEMS },
  "g5u12-2": { goal: G5U12L2_GOAL, vocab: G5U12L2_VOCAB, teaching: G5U12L2_TEACHING, items: G5U12L2_ITEMS },
  "g5u12-3": { goal: G5U12L3_GOAL, vocab: G5U12L3_VOCAB, teaching: G5U12L3_TEACHING, items: G5U12L3_ITEMS },
  "g5u12-4": { goal: G5U12L4_GOAL, vocab: G5U12L4_VOCAB, teaching: G5U12L4_TEACHING, items: G5U12L4_ITEMS },
};

export const G5U12_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G5U12_QUIZA_ITEMS,
  B: G5U12_QUIZB_ITEMS,
};
