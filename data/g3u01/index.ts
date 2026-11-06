// Unit G3U01 Place Value to 100 000 - lesson registry
// Data transcribed from curriculum/content/G3U01-place-value.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G3U01L1_GOAL, G3U01L1_ITEMS, G3U01L1_TEACHING, G3U01L1_VOCAB } from "./l1";
import { G3U01L2_GOAL, G3U01L2_ITEMS, G3U01L2_TEACHING, G3U01L2_VOCAB } from "./l2";
import { G3U01L3_GOAL, G3U01L3_ITEMS, G3U01L3_TEACHING, G3U01L3_VOCAB } from "./l3";
import { G3U01L4_GOAL, G3U01L4_ITEMS, G3U01L4_TEACHING, G3U01L4_VOCAB } from "./l4";
import { G3U01L5_GOAL, G3U01L5_ITEMS, G3U01L5_TEACHING, G3U01L5_VOCAB } from "./l5";
import { G3U01_QUIZA_ITEMS } from "./quiza";
import { G3U01_QUIZB_ITEMS } from "./quizb";

export const G3U01_META = {
  unitId: "g3u01",
  unitSlug: "g3u01",
  title: "Place Value to 100 000",
  outcome: "AB-G3-3N1",
  badge: "Place Value",
};

export const G3U01_LESSONS: Lesson[] = [
  { id: "g3u01-1", code: "L1", title: "Place value: numbers to 100 000 — each place is 10 times the place to its right", outcome: "AB-G3-3N1" },
  { id: "g3u01-2", code: "L2", title: "The value of each digit in a number", outcome: "AB-G3-3N1" },
  { id: "g3u01-3", code: "L3", title: "Reading and writing numbers: words and numerals; composing numbers many ways", outcome: "AB-G3-3N1" },
  { id: "g3u01-4", code: "L4", title: "Rounding numbers to various places", outcome: "AB-G3-3N1" },
  { id: "g3u01-5", code: "L5", title: "Comparing and ordering numbers (<, >, =)", outcome: "AB-G3-3N1" },
];

export interface G3U01LessonData {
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

export const G3U01_DATA: Record<string, G3U01LessonData> = {
  "g3u01-1": { goal: G3U01L1_GOAL, vocab: G3U01L1_VOCAB, teaching: G3U01L1_TEACHING, items: G3U01L1_ITEMS },
  "g3u01-2": { goal: G3U01L2_GOAL, vocab: G3U01L2_VOCAB, teaching: G3U01L2_TEACHING, items: G3U01L2_ITEMS },
  "g3u01-3": { goal: G3U01L3_GOAL, vocab: G3U01L3_VOCAB, teaching: G3U01L3_TEACHING, items: G3U01L3_ITEMS },
  "g3u01-4": { goal: G3U01L4_GOAL, vocab: G3U01L4_VOCAB, teaching: G3U01L4_TEACHING, items: G3U01L4_ITEMS },
  "g3u01-5": { goal: G3U01L5_GOAL, vocab: G3U01L5_VOCAB, teaching: G3U01L5_TEACHING, items: G3U01L5_ITEMS },
};

export const G3U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G3U01_QUIZA_ITEMS,
  B: G3U01_QUIZB_ITEMS,
};
