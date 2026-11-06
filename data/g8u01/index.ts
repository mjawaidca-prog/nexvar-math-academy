// Unit G8U01 Rational Numbers: All Operations - lesson registry
// Data transcribed from curriculum/content/G8U01-rational-operations.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G8U01L1_GOAL, G8U01L1_ITEMS, G8U01L1_TEACHING, G8U01L1_VOCAB } from "./l1";
import { G8U01L2_GOAL, G8U01L2_ITEMS, G8U01L2_TEACHING, G8U01L2_VOCAB } from "./l2";
import { G8U01L3_GOAL, G8U01L3_ITEMS, G8U01L3_TEACHING, G8U01L3_VOCAB } from "./l3";
import { G8U01L4_GOAL, G8U01L4_ITEMS, G8U01L4_TEACHING, G8U01L4_VOCAB } from "./l4";
import { G8U01L5_GOAL, G8U01L5_ITEMS, G8U01L5_TEACHING, G8U01L5_VOCAB } from "./l5";
import { G8U01L6_GOAL, G8U01L6_ITEMS, G8U01L6_TEACHING, G8U01L6_VOCAB } from "./l6";
import { G8U01L7_GOAL, G8U01L7_ITEMS, G8U01L7_TEACHING, G8U01L7_VOCAB } from "./l7";
import { G8U01_QUIZA_ITEMS } from "./quiza";
import { G8U01_QUIZB_ITEMS } from "./quizb";

export const G8U01_META = {
  unitId: "g8u01",
  unitSlug: "g8u01",
  title: "Rational Numbers: All Operations",
  outcome: "AB-G8-8N1.1",
  badge: "Rational Numbers",
};

export const G8U01_LESSONS: Lesson[] = [
  { id: "g8u01-1", code: "L1", title: "Rational Numbers on the Number Line (including Repeating Decimals)", outcome: "AB-G8-8N1.1" },
  { id: "g8u01-2", code: "L2", title: "Adding and Subtracting Rational Numbers", outcome: "AB-G8-8N1.1" },
  { id: "g8u01-3", code: "L3", title: "Multiplying Integers and Rational Numbers", outcome: "AB-G8-8N1.1" },
  { id: "g8u01-4", code: "L4", title: "Dividing Integers and Rational Numbers", outcome: "AB-G8-8N1.1" },
  { id: "g8u01-5", code: "L5", title: "Multiplying and Dividing Fractions as Rational Numbers", outcome: "AB-G8-8N1.1" },
  { id: "g8u01-6", code: "L6", title: "Order of Operations with Rational Numbers; Estimation", outcome: "AB-G8-8N1.1" },
  { id: "g8u01-7", code: "L7", title: "Rational Numbers in the Real World (including Percent Applications)", outcome: "AB-G8-8N1.1" },
];

export interface G8U01LessonData {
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

export const G8U01_DATA: Record<string, G8U01LessonData> = {
  "g8u01-1": { goal: G8U01L1_GOAL, vocab: G8U01L1_VOCAB, teaching: G8U01L1_TEACHING, items: G8U01L1_ITEMS },
  "g8u01-2": { goal: G8U01L2_GOAL, vocab: G8U01L2_VOCAB, teaching: G8U01L2_TEACHING, items: G8U01L2_ITEMS },
  "g8u01-3": { goal: G8U01L3_GOAL, vocab: G8U01L3_VOCAB, teaching: G8U01L3_TEACHING, items: G8U01L3_ITEMS },
  "g8u01-4": { goal: G8U01L4_GOAL, vocab: G8U01L4_VOCAB, teaching: G8U01L4_TEACHING, items: G8U01L4_ITEMS },
  "g8u01-5": { goal: G8U01L5_GOAL, vocab: G8U01L5_VOCAB, teaching: G8U01L5_TEACHING, items: G8U01L5_ITEMS },
  "g8u01-6": { goal: G8U01L6_GOAL, vocab: G8U01L6_VOCAB, teaching: G8U01L6_TEACHING, items: G8U01L6_ITEMS },
  "g8u01-7": { goal: G8U01L7_GOAL, vocab: G8U01L7_VOCAB, teaching: G8U01L7_TEACHING, items: G8U01L7_ITEMS },
};

export const G8U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G8U01_QUIZA_ITEMS,
  B: G8U01_QUIZB_ITEMS,
};
