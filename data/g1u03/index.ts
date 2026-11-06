// Unit G1U03 Comparing Quantities & Sharing Fairly - lesson registry
// Data transcribed from curriculum/content/G1U03-comparing-sharing.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G1U03L1_GOAL, G1U03L1_ITEMS, G1U03L1_TEACHING, G1U03L1_VOCAB } from "./l1";
import { G1U03L2_GOAL, G1U03L2_ITEMS, G1U03L2_TEACHING, G1U03L2_VOCAB } from "./l2";
import { G1U03L3_GOAL, G1U03L3_ITEMS, G1U03L3_TEACHING, G1U03L3_VOCAB } from "./l3";
import { G1U03L4_GOAL, G1U03L4_ITEMS, G1U03L4_TEACHING, G1U03L4_VOCAB } from "./l4";
import { G1U03L5_GOAL, G1U03L5_ITEMS, G1U03L5_TEACHING, G1U03L5_VOCAB } from "./l5";
import { G1U03_QUIZA_ITEMS } from "./quiza";
import { G1U03_QUIZB_ITEMS } from "./quizb";

export const G1U03_META = {
  unitId: "g1u03",
  unitSlug: "g1u03",
  title: "Comparing Quantities & Sharing Fairly",
  outcome: "AB-G1-1N1",
  badge: "Comparing Quantities",
};

export const G1U03_LESSONS: Lesson[] = [
  { id: "g1u03-1", code: "L1", title: "Seeing quantities to 10 at a glance", outcome: "AB-G1-1N1" },
  { id: "g1u03-2", code: "L2", title: "One more, two more, one less, two less", outcome: "AB-G1-1N1" },
  { id: "g1u03-3", code: "L3", title: "Equal and not equal: the balance model", outcome: "AB-G1-1N1" },
  { id: "g1u03-4", code: "L4", title: "Sharing and grouping: the number stays the same", outcome: "AB-G1-1N1" },
  { id: "g1u03-5", code: "L5", title: "More, less, or equal: using = and ≠", outcome: "AB-G1-1N1" },
];

export interface G1U03LessonData {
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

export const G1U03_DATA: Record<string, G1U03LessonData> = {
  "g1u03-1": { goal: G1U03L1_GOAL, vocab: G1U03L1_VOCAB, teaching: G1U03L1_TEACHING, items: G1U03L1_ITEMS },
  "g1u03-2": { goal: G1U03L2_GOAL, vocab: G1U03L2_VOCAB, teaching: G1U03L2_TEACHING, items: G1U03L2_ITEMS },
  "g1u03-3": { goal: G1U03L3_GOAL, vocab: G1U03L3_VOCAB, teaching: G1U03L3_TEACHING, items: G1U03L3_ITEMS },
  "g1u03-4": { goal: G1U03L4_GOAL, vocab: G1U03L4_VOCAB, teaching: G1U03L4_TEACHING, items: G1U03L4_ITEMS },
  "g1u03-5": { goal: G1U03L5_GOAL, vocab: G1U03L5_VOCAB, teaching: G1U03L5_TEACHING, items: G1U03L5_ITEMS },
};

export const G1U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G1U03_QUIZA_ITEMS,
  B: G1U03_QUIZB_ITEMS,
};
