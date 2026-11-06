// Unit G5U01 Place Value - lesson registry
// Data transcribed from curriculum/content/G5U01-place-value.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G5U01L1_GOAL, G5U01L1_ITEMS, G5U01L1_TEACHING, G5U01L1_VOCAB } from "./l1";
import { G5U01L2_GOAL, G5U01L2_ITEMS, G5U01L2_TEACHING, G5U01L2_VOCAB } from "./l2";
import { G5U01L3_GOAL, G5U01L3_ITEMS, G5U01L3_TEACHING, G5U01L3_VOCAB } from "./l3";
import { G5U01L4_GOAL, G5U01L4_ITEMS, G5U01L4_TEACHING, G5U01L4_VOCAB } from "./l4";
import { G5U01L5_GOAL, G5U01L5_ITEMS, G5U01L5_TEACHING, G5U01L5_VOCAB } from "./l5";
import { G5U01_QUIZA_ITEMS } from "./quiza";
import { G5U01_QUIZB_ITEMS } from "./quizb";

export const G5U01_META = {
  unitId: "g5u01",
  unitSlug: "g5u01",
  title: "Place Value",
  outcome: "AB-G5-5N1",
  badge: "Place Value",
};

export const G5U01_LESSONS: Lesson[] = [
  { id: "g5u01-1", code: "L1", title: "Place value: numbers within 10 000 000; decimals to thousandths", outcome: "AB-G5-5N1" },
  { id: "g5u01-2", code: "L2", title: "The value of each digit; composing numbers many ways", outcome: "AB-G5-5N1" },
  { id: "g5u01-3", code: "L3", title: "Comparing and ordering numbers, including decimals", outcome: "AB-G5-5N1" },
  { id: "g5u01-4", code: "L4", title: "Rounding to various places, according to context", outcome: "AB-G5-5N1" },
  { id: "g5u01-5", code: "L5", title: "Money and decimal notation: clinic", outcome: "AB-G5-5N1" },
];

export interface G5U01LessonData {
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

export const G5U01_DATA: Record<string, G5U01LessonData> = {
  "g5u01-1": { goal: G5U01L1_GOAL, vocab: G5U01L1_VOCAB, teaching: G5U01L1_TEACHING, items: G5U01L1_ITEMS },
  "g5u01-2": { goal: G5U01L2_GOAL, vocab: G5U01L2_VOCAB, teaching: G5U01L2_TEACHING, items: G5U01L2_ITEMS },
  "g5u01-3": { goal: G5U01L3_GOAL, vocab: G5U01L3_VOCAB, teaching: G5U01L3_TEACHING, items: G5U01L3_ITEMS },
  "g5u01-4": { goal: G5U01L4_GOAL, vocab: G5U01L4_VOCAB, teaching: G5U01L4_TEACHING, items: G5U01L4_ITEMS },
  "g5u01-5": { goal: G5U01L5_GOAL, vocab: G5U01L5_VOCAB, teaching: G5U01L5_TEACHING, items: G5U01L5_ITEMS },
};

export const G5U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G5U01_QUIZA_ITEMS,
  B: G5U01_QUIZB_ITEMS,
};
