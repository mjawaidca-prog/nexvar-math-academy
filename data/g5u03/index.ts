// Unit G5U03 Divisibility - lesson registry
// Data transcribed from curriculum/content/G5U03-divisibility.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G5U03L1_GOAL, G5U03L1_ITEMS, G5U03L1_TEACHING, G5U03L1_VOCAB } from "./l1";
import { G5U03L2_GOAL, G5U03L2_ITEMS, G5U03L2_TEACHING, G5U03L2_VOCAB } from "./l2";
import { G5U03L3_GOAL, G5U03L3_ITEMS, G5U03L3_TEACHING, G5U03L3_VOCAB } from "./l3";
import { G5U03_QUIZA_ITEMS } from "./quiza";
import { G5U03_QUIZB_ITEMS } from "./quizb";

export const G5U03_META = {
  unitId: "g5u03",
  unitSlug: "g5u03",
  title: "Divisibility",
  outcome: "AB-G5-5N3",
  badge: "Divisibility",
};

export const G5U03_LESSONS: Lesson[] = [
  { id: "g5u03-1", code: "L1", title: "Divisibility tests for 2, 5 and 10; investigating 0 to 10", outcome: "AB-G5-5N3" },
  { id: "g5u03-2", code: "L2", title: "Divisibility tests for 3 (and patterns for 4, 6, 8, 9)", outcome: "AB-G5-5N3" },
  { id: "g5u03-3", code: "L3", title: "Why division by zero is impossible; divisibility clinic", outcome: "AB-G5-5N3" },
];

export interface G5U03LessonData {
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

export const G5U03_DATA: Record<string, G5U03LessonData> = {
  "g5u03-1": { goal: G5U03L1_GOAL, vocab: G5U03L1_VOCAB, teaching: G5U03L1_TEACHING, items: G5U03L1_ITEMS },
  "g5u03-2": { goal: G5U03L2_GOAL, vocab: G5U03L2_VOCAB, teaching: G5U03L2_TEACHING, items: G5U03L2_ITEMS },
  "g5u03-3": { goal: G5U03L3_GOAL, vocab: G5U03L3_VOCAB, teaching: G5U03L3_TEACHING, items: G5U03L3_ITEMS },
};

export const G5U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G5U03_QUIZA_ITEMS,
  B: G5U03_QUIZB_ITEMS,
};
