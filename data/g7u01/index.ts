// Unit G7U01 Number Sense: Divisibility & Rational Numbers - lesson registry
// Data transcribed from curriculum/content/G7U01-L1..L8 and G7U01-QUIZ-A-and-B.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G7U01L1_GOAL, G7U01L1_ITEMS, G7U01L1_TEACHING, G7U01L1_VOCAB } from "./l1";
import { G7U01L2_GOAL, G7U01L2_ITEMS, G7U01L2_TEACHING, G7U01L2_VOCAB } from "./l2";
import { G7U01L3_GOAL, G7U01L3_ITEMS, G7U01L3_TEACHING, G7U01L3_VOCAB } from "./l3";
import { G7U01L4_GOAL, G7U01L4_ITEMS, G7U01L4_TEACHING, G7U01L4_VOCAB } from "./l4";
import { G7U01L5_GOAL, G7U01L5_ITEMS, G7U01L5_TEACHING, G7U01L5_VOCAB } from "./l5";
import { G7U01L6_GOAL, G7U01L6_ITEMS, G7U01L6_TEACHING, G7U01L6_VOCAB } from "./l6";
import { G7U01L7_GOAL, G7U01L7_ITEMS, G7U01L7_TEACHING, G7U01L7_VOCAB } from "./l7";
import { G7U01L8_GOAL, G7U01L8_ITEMS, G7U01L8_TEACHING, G7U01L8_VOCAB } from "./l8";
import { G7U01_QUIZA_ITEMS } from "./quiza";
import { G7U01_QUIZB_ITEMS } from "./quizb";

export const G7U01_META = {
  unitId: "g7u01",
  unitSlug: "g7u01",
  title: "Number Sense: Divisibility & Rational Numbers",
  outcome: "AB-G7-N1/N4/N7",
  badge: "Number Sense",
};

export const G7U01_LESSONS: Lesson[] = [
  { id: "g7u01-1", code: "L1", title: "Divisibility by 2, 5 and 10", outcome: "AB-G7-N1" },
  { id: "g7u01-2", code: "L2", title: "Divisibility by 3 and 9", outcome: "AB-G7-N1" },
  { id: "g7u01-3", code: "L3", title: "Divisibility by 4, 6 and 8", outcome: "AB-G7-N1" },
  { id: "g7u01-4", code: "L4", title: "Why division by 0 is impossible", outcome: "AB-G7-N1" },
  { id: "g7u01-5", code: "L5", title: "Terminating decimals and fractions", outcome: "AB-G7-N4" },
  { id: "g7u01-6", code: "L6", title: "Repeating decimals and fractions", outcome: "AB-G7-N4" },
  { id: "g7u01-7", code: "L7", title: "Ordering fractions, decimals and whole numbers", outcome: "AB-G7-N7" },
  { id: "g7u01-8", code: "L8", title: "Ordering clinic: mixed comparisons", outcome: "AB-G7-N7" },
];

export interface G7U01LessonData {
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

export const G7U01_DATA: Record<string, G7U01LessonData> = {
  "g7u01-1": { goal: G7U01L1_GOAL, vocab: G7U01L1_VOCAB, teaching: G7U01L1_TEACHING, items: G7U01L1_ITEMS },
  "g7u01-2": { goal: G7U01L2_GOAL, vocab: G7U01L2_VOCAB, teaching: G7U01L2_TEACHING, items: G7U01L2_ITEMS },
  "g7u01-3": { goal: G7U01L3_GOAL, vocab: G7U01L3_VOCAB, teaching: G7U01L3_TEACHING, items: G7U01L3_ITEMS },
  "g7u01-4": { goal: G7U01L4_GOAL, vocab: G7U01L4_VOCAB, teaching: G7U01L4_TEACHING, items: G7U01L4_ITEMS },
  "g7u01-5": { goal: G7U01L5_GOAL, vocab: G7U01L5_VOCAB, teaching: G7U01L5_TEACHING, items: G7U01L5_ITEMS },
  "g7u01-6": { goal: G7U01L6_GOAL, vocab: G7U01L6_VOCAB, teaching: G7U01L6_TEACHING, items: G7U01L6_ITEMS },
  "g7u01-7": { goal: G7U01L7_GOAL, vocab: G7U01L7_VOCAB, teaching: G7U01L7_TEACHING, items: G7U01L7_ITEMS },
  "g7u01-8": { goal: G7U01L8_GOAL, vocab: G7U01L8_VOCAB, teaching: G7U01L8_TEACHING, items: G7U01L8_ITEMS },
};

export const G7U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G7U01_QUIZA_ITEMS,
  B: G7U01_QUIZB_ITEMS,
};
