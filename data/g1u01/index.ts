// Unit G1U01 Numbers to 20: Words, Numerals & Pictures - lesson registry
// Data transcribed from curriculum/content/G1U01-numbers-to-20.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G1U01L1_GOAL, G1U01L1_ITEMS, G1U01L1_TEACHING, G1U01L1_VOCAB } from "./l1";
import { G1U01L2_GOAL, G1U01L2_ITEMS, G1U01L2_TEACHING, G1U01L2_VOCAB } from "./l2";
import { G1U01L3_GOAL, G1U01L3_ITEMS, G1U01L3_TEACHING, G1U01L3_VOCAB } from "./l3";
import { G1U01L4_GOAL, G1U01L4_ITEMS, G1U01L4_TEACHING, G1U01L4_VOCAB } from "./l4";
import { G1U01_QUIZA_ITEMS } from "./quiza";
import { G1U01_QUIZB_ITEMS } from "./quizb";

export const G1U01_META = {
  unitId: "g1u01",
  unitSlug: "g1u01",
  title: "Numbers to 20: Words, Numerals & Pictures",
  outcome: "AB-G1-1N1",
  badge: "Numbers to 20",
};

export const G1U01_LESSONS: Lesson[] = [
  { id: "g1u01-1", code: "L1", title: "Showing quantities: objects, pictures and numerals", outcome: "AB-G1-1N1" },
  { id: "g1u01-2", code: "L2", title: "Numbers in words and numerals", outcome: "AB-G1-1N1" },
  { id: "g1u01-3", code: "L3", title: "Zero: when there are none", outcome: "AB-G1-1N1" },
  { id: "g1u01-4", code: "L4", title: "Counting to 20: each number includes the ones before", outcome: "AB-G1-1N1" },
];

export interface G1U01LessonData {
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

export const G1U01_DATA: Record<string, G1U01LessonData> = {
  "g1u01-1": { goal: G1U01L1_GOAL, vocab: G1U01L1_VOCAB, teaching: G1U01L1_TEACHING, items: G1U01L1_ITEMS },
  "g1u01-2": { goal: G1U01L2_GOAL, vocab: G1U01L2_VOCAB, teaching: G1U01L2_TEACHING, items: G1U01L2_ITEMS },
  "g1u01-3": { goal: G1U01L3_GOAL, vocab: G1U01L3_VOCAB, teaching: G1U01L3_TEACHING, items: G1U01L3_ITEMS },
  "g1u01-4": { goal: G1U01L4_GOAL, vocab: G1U01L4_VOCAB, teaching: G1U01L4_TEACHING, items: G1U01L4_ITEMS },
};

export const G1U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G1U01_QUIZA_ITEMS,
  B: G1U01_QUIZB_ITEMS,
};
