// Unit G1U06 Subtracting within 20 - lesson registry
// Data transcribed from curriculum/content/G1U06-subtracting-within-20.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G1U06L1_GOAL, G1U06L1_ITEMS, G1U06L1_TEACHING, G1U06L1_VOCAB } from "./l1";
import { G1U06L2_GOAL, G1U06L2_ITEMS, G1U06L2_TEACHING, G1U06L2_VOCAB } from "./l2";
import { G1U06L3_GOAL, G1U06L3_ITEMS, G1U06L3_TEACHING, G1U06L3_VOCAB } from "./l3";
import { G1U06L4_GOAL, G1U06L4_ITEMS, G1U06L4_TEACHING, G1U06L4_VOCAB } from "./l4";
import { G1U06L5_GOAL, G1U06L5_ITEMS, G1U06L5_TEACHING, G1U06L5_VOCAB } from "./l5";
import { G1U06_QUIZA_ITEMS } from "./quiza";
import { G1U06_QUIZB_ITEMS } from "./quizb";

export const G1U06_META = {
  unitId: "g1u06",
  unitSlug: "g1u06",
  title: "Subtracting within 20",
  outcome: "AB-G1-1N2",
  badge: "Subtraction",
};

export const G1U06_LESSONS: Lesson[] = [
  { id: "g1u06-1", code: "L1", title: "Subtracting: taking away and comparing within 20", outcome: "AB-G1-1N2" },
  { id: "g1u06-2", code: "L2", title: "Counting back to subtract", outcome: "AB-G1-1N2" },
  { id: "g1u06-3", code: "L3", title: "Thinking addition to subtract: inverse operations", outcome: "AB-G1-1N2" },
  { id: "g1u06-4", code: "L4", title: "Zeros and order: adding 0, subtracting 0, and why order matters", outcome: "AB-G1-1N2" },
  { id: "g1u06-5", code: "L5", title: "Subtraction word problems clinic", outcome: "AB-G1-1N2" },
];

export interface G1U06LessonData {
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

export const G1U06_DATA: Record<string, G1U06LessonData> = {
  "g1u06-1": { goal: G1U06L1_GOAL, vocab: G1U06L1_VOCAB, teaching: G1U06L1_TEACHING, items: G1U06L1_ITEMS },
  "g1u06-2": { goal: G1U06L2_GOAL, vocab: G1U06L2_VOCAB, teaching: G1U06L2_TEACHING, items: G1U06L2_ITEMS },
  "g1u06-3": { goal: G1U06L3_GOAL, vocab: G1U06L3_VOCAB, teaching: G1U06L3_TEACHING, items: G1U06L3_ITEMS },
  "g1u06-4": { goal: G1U06L4_GOAL, vocab: G1U06L4_VOCAB, teaching: G1U06L4_TEACHING, items: G1U06L4_ITEMS },
  "g1u06-5": { goal: G1U06L5_GOAL, vocab: G1U06L5_VOCAB, teaching: G1U06L5_TEACHING, items: G1U06L5_ITEMS },
};

export const G1U06_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G1U06_QUIZA_ITEMS,
  B: G1U06_QUIZB_ITEMS,
};
