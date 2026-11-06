// Unit G1U12 Patterns & Cycles - lesson registry
// Data transcribed from curriculum/content/G1U12-patterns-cycles.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G1U12L1_GOAL, G1U12L1_ITEMS, G1U12L1_TEACHING, G1U12L1_VOCAB } from "./l1";
import { G1U12L2_GOAL, G1U12L2_ITEMS, G1U12L2_TEACHING, G1U12L2_VOCAB } from "./l2";
import { G1U12L3_GOAL, G1U12L3_ITEMS, G1U12L3_TEACHING, G1U12L3_VOCAB } from "./l3";
import { G1U12L4_GOAL, G1U12L4_ITEMS, G1U12L4_TEACHING, G1U12L4_VOCAB } from "./l4";
import { G1U12L5_GOAL, G1U12L5_ITEMS, G1U12L5_TEACHING, G1U12L5_VOCAB } from "./l5";
import { G1U12_QUIZA_ITEMS } from "./quiza";
import { G1U12_QUIZB_ITEMS } from "./quizb";

export const G1U12_META = {
  unitId: "g1u12",
  unitSlug: "g1u12",
  title: "Patterns & Cycles",
  outcome: "AB-G1-1P1",
  badge: "Patterns & Cycles",
};

export const G1U12_LESSONS: Lesson[] = [
  { id: "g1u12-1", code: "L1", title: "The pattern core: up to four elements", outcome: "AB-G1-1P1" },
  { id: "g1u12-2", code: "L2", title: "Extending a pattern: what comes next", outcome: "AB-G1-1P1" },
  { id: "g1u12-3", code: "L3", title: "The missing element", outcome: "AB-G1-1P1" },
  { id: "g1u12-4", code: "L4", title: "Same pattern, different way", outcome: "AB-G1-1P1" },
  { id: "g1u12-5", code: "L5", title: "Cycles: seasons, day and night, life cycles", outcome: "AB-G1-1P1" },
];

export interface G1U12LessonData {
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

export const G1U12_DATA: Record<string, G1U12LessonData> = {
  "g1u12-1": { goal: G1U12L1_GOAL, vocab: G1U12L1_VOCAB, teaching: G1U12L1_TEACHING, items: G1U12L1_ITEMS },
  "g1u12-2": { goal: G1U12L2_GOAL, vocab: G1U12L2_VOCAB, teaching: G1U12L2_TEACHING, items: G1U12L2_ITEMS },
  "g1u12-3": { goal: G1U12L3_GOAL, vocab: G1U12L3_VOCAB, teaching: G1U12L3_TEACHING, items: G1U12L3_ITEMS },
  "g1u12-4": { goal: G1U12L4_GOAL, vocab: G1U12L4_VOCAB, teaching: G1U12L4_TEACHING, items: G1U12L4_ITEMS },
  "g1u12-5": { goal: G1U12L5_GOAL, vocab: G1U12L5_VOCAB, teaching: G1U12L5_TEACHING, items: G1U12L5_ITEMS },
};

export const G1U12_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G1U12_QUIZA_ITEMS,
  B: G1U12_QUIZB_ITEMS,
};
