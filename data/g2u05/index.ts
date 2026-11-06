// Unit G2U05 Addition & Subtraction within 100 - lesson registry
// Data transcribed from curriculum/content/G2U05-add-subtract-100.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G2U05L1_GOAL, G2U05L1_ITEMS, G2U05L1_TEACHING, G2U05L1_VOCAB } from "./l1";
import { G2U05L2_GOAL, G2U05L2_ITEMS, G2U05L2_TEACHING, G2U05L2_VOCAB } from "./l2";
import { G2U05L3_GOAL, G2U05L3_ITEMS, G2U05L3_TEACHING, G2U05L3_VOCAB } from "./l3";
import { G2U05L4_GOAL, G2U05L4_ITEMS, G2U05L4_TEACHING, G2U05L4_VOCAB } from "./l4";
import { G2U05L5_GOAL, G2U05L5_ITEMS, G2U05L5_TEACHING, G2U05L5_VOCAB } from "./l5";
import { G2U05L6_GOAL, G2U05L6_ITEMS, G2U05L6_TEACHING, G2U05L6_VOCAB } from "./l6";
import { G2U05L7_GOAL, G2U05L7_ITEMS, G2U05L7_TEACHING, G2U05L7_VOCAB } from "./l7";
import { G2U05_QUIZA_ITEMS } from "./quiza";
import { G2U05_QUIZB_ITEMS } from "./quizb";

export const G2U05_META = {
  unitId: "g2u05",
  unitSlug: "g2u05",
  title: "Addition & Subtraction within 100",
  outcome: "AB-MAT2-N2",
  badge: "Addition & Subtraction",
};

export const G2U05_LESSONS: Lesson[] = [
  { id: "g2u05-1", code: "L1", title: "Number facts: addends to 10 and related subtraction facts", outcome: "AB-MAT2-N2" },
  { id: "g2u05-2", code: "L2", title: "One sum, many ways: composing sums with two or more addends", outcome: "AB-MAT2-N2" },
  { id: "g2u05-3", code: "L3", title: "Strategies: making multiples of ten and using doubles", outcome: "AB-MAT2-N2" },
  { id: "g2u05-4", code: "L4", title: "Adding two-digit numbers", outcome: "AB-MAT2-N2" },
  { id: "g2u05-5", code: "L5", title: "Subtracting two-digit numbers", outcome: "AB-MAT2-N2" },
  { id: "g2u05-6", code: "L6", title: "Missing numbers; checking with inverse operations", outcome: "AB-MAT2-N2" },
  { id: "g2u05-7", code: "L7", title: "Adding and subtracting lengths; problem-solving clinic", outcome: "AB-MAT2-N2" },
];

export interface G2U05LessonData {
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

export const G2U05_DATA: Record<string, G2U05LessonData> = {
  "g2u05-1": { goal: G2U05L1_GOAL, vocab: G2U05L1_VOCAB, teaching: G2U05L1_TEACHING, items: G2U05L1_ITEMS },
  "g2u05-2": { goal: G2U05L2_GOAL, vocab: G2U05L2_VOCAB, teaching: G2U05L2_TEACHING, items: G2U05L2_ITEMS },
  "g2u05-3": { goal: G2U05L3_GOAL, vocab: G2U05L3_VOCAB, teaching: G2U05L3_TEACHING, items: G2U05L3_ITEMS },
  "g2u05-4": { goal: G2U05L4_GOAL, vocab: G2U05L4_VOCAB, teaching: G2U05L4_TEACHING, items: G2U05L4_ITEMS },
  "g2u05-5": { goal: G2U05L5_GOAL, vocab: G2U05L5_VOCAB, teaching: G2U05L5_TEACHING, items: G2U05L5_ITEMS },
  "g2u05-6": { goal: G2U05L6_GOAL, vocab: G2U05L6_VOCAB, teaching: G2U05L6_TEACHING, items: G2U05L6_ITEMS },
  "g2u05-7": { goal: G2U05L7_GOAL, vocab: G2U05L7_VOCAB, teaching: G2U05L7_TEACHING, items: G2U05L7_ITEMS },
};

export const G2U05_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G2U05_QUIZA_ITEMS,
  B: G2U05_QUIZB_ITEMS,
};
