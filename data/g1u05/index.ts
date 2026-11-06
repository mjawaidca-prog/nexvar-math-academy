// Unit G1U05 Adding within 20 - lesson registry
// Data transcribed from curriculum/content/G1U05-adding-within-20.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G1U05L1_GOAL, G1U05L1_ITEMS, G1U05L1_TEACHING, G1U05L1_VOCAB } from "./l1";
import { G1U05L2_GOAL, G1U05L2_ITEMS, G1U05L2_TEACHING, G1U05L2_VOCAB } from "./l2";
import { G1U05L3_GOAL, G1U05L3_ITEMS, G1U05L3_TEACHING, G1U05L3_VOCAB } from "./l3";
import { G1U05L4_GOAL, G1U05L4_ITEMS, G1U05L4_TEACHING, G1U05L4_VOCAB } from "./l4";
import { G1U05L5_GOAL, G1U05L5_ITEMS, G1U05L5_TEACHING, G1U05L5_VOCAB } from "./l5";
import { G1U05_QUIZA_ITEMS } from "./quiza";
import { G1U05_QUIZB_ITEMS } from "./quizb";

export const G1U05_META = {
  unitId: "g1u05",
  unitSlug: "g1u05",
  title: "Adding within 20",
  outcome: "AB-G1-1N2",
  badge: "Addition",
};

export const G1U05_LESSONS: Lesson[] = [
  { id: "g1u05-1", code: "L1", title: "Adding: joining and growing within 20", outcome: "AB-G1-1N2" },
  { id: "g1u05-2", code: "L2", title: "Counting on to add", outcome: "AB-G1-1N2" },
  { id: "g1u05-3", code: "L3", title: "Breaking apart numbers to add", outcome: "AB-G1-1N2" },
  { id: "g1u05-4", code: "L4", title: "Adding with the balance", outcome: "AB-G1-1N2" },
  { id: "g1u05-5", code: "L5", title: "Addition word problems clinic", outcome: "AB-G1-1N2" },
];

export interface G1U05LessonData {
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

export const G1U05_DATA: Record<string, G1U05LessonData> = {
  "g1u05-1": { goal: G1U05L1_GOAL, vocab: G1U05L1_VOCAB, teaching: G1U05L1_TEACHING, items: G1U05L1_ITEMS },
  "g1u05-2": { goal: G1U05L2_GOAL, vocab: G1U05L2_VOCAB, teaching: G1U05L2_TEACHING, items: G1U05L2_ITEMS },
  "g1u05-3": { goal: G1U05L3_GOAL, vocab: G1U05L3_VOCAB, teaching: G1U05L3_TEACHING, items: G1U05L3_ITEMS },
  "g1u05-4": { goal: G1U05L4_GOAL, vocab: G1U05L4_VOCAB, teaching: G1U05L4_TEACHING, items: G1U05L4_ITEMS },
  "g1u05-5": { goal: G1U05L5_GOAL, vocab: G1U05L5_VOCAB, teaching: G1U05L5_TEACHING, items: G1U05L5_ITEMS },
};

export const G1U05_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G1U05_QUIZA_ITEMS,
  B: G1U05_QUIZB_ITEMS,
};
