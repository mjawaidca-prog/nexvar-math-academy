// Unit G1U11 Comparing Length & Size - lesson registry
// Data transcribed from curriculum/content/G1U11-comparing-length-size.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G1U11L1_GOAL, G1U11L1_ITEMS, G1U11L1_TEACHING, G1U11L1_VOCAB } from "./l1";
import { G1U11L2_GOAL, G1U11L2_ITEMS, G1U11L2_TEACHING, G1U11L2_VOCAB } from "./l2";
import { G1U11L3_GOAL, G1U11L3_ITEMS, G1U11L3_TEACHING, G1U11L3_VOCAB } from "./l3";
import { G1U11L4_GOAL, G1U11L4_ITEMS, G1U11L4_TEACHING, G1U11L4_VOCAB } from "./l4";
import { G1U11L5_GOAL, G1U11L5_ITEMS, G1U11L5_TEACHING, G1U11L5_VOCAB } from "./l5";
import { G1U11_QUIZA_ITEMS } from "./quiza";
import { G1U11_QUIZB_ITEMS } from "./quizb";

export const G1U11_META = {
  unitId: "g1u11",
  unitSlug: "g1u11",
  title: "Comparing Length & Size",
  outcome: "AB-G1-1M1",
  badge: "Length & Size",
};

export const G1U11_LESSONS: Lesson[] = [
  { id: "g1u11-1", code: "L1", title: "Longer, shorter, taller: comparing length directly", outcome: "AB-G1-1M1" },
  { id: "g1u11-2", code: "L2", title: "Ordering by length; height, width and depth", outcome: "AB-G1-1M1" },
  { id: "g1u11-3", code: "L3", title: "Which covers more, which holds more: area and capacity", outcome: "AB-G1-1M1" },
  { id: "g1u11-4", code: "L4", title: "Comparing with a third object when things cannot move", outcome: "AB-G1-1M1" },
  { id: "g1u11-5", code: "L5", title: "Distance: how far between places we know", outcome: "AB-G1-1M1" },
];

export interface G1U11LessonData {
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

export const G1U11_DATA: Record<string, G1U11LessonData> = {
  "g1u11-1": { goal: G1U11L1_GOAL, vocab: G1U11L1_VOCAB, teaching: G1U11L1_TEACHING, items: G1U11L1_ITEMS },
  "g1u11-2": { goal: G1U11L2_GOAL, vocab: G1U11L2_VOCAB, teaching: G1U11L2_TEACHING, items: G1U11L2_ITEMS },
  "g1u11-3": { goal: G1U11L3_GOAL, vocab: G1U11L3_VOCAB, teaching: G1U11L3_TEACHING, items: G1U11L3_ITEMS },
  "g1u11-4": { goal: G1U11L4_GOAL, vocab: G1U11L4_VOCAB, teaching: G1U11L4_TEACHING, items: G1U11L4_ITEMS },
  "g1u11-5": { goal: G1U11L5_GOAL, vocab: G1U11L5_VOCAB, teaching: G1U11L5_TEACHING, items: G1U11L5_ITEMS },
};

export const G1U11_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G1U11_QUIZA_ITEMS,
  B: G1U11_QUIZB_ITEMS,
};
