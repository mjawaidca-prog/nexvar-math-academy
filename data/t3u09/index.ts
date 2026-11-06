// Unit T3U09 Unit Pricing & Currency Exchange - lesson registry
// Data transcribed from curriculum/content/T3U09-pricing-currency.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { T3U09L1_GOAL, T3U09L1_ITEMS, T3U09L1_TEACHING, T3U09L1_VOCAB } from "./l1";
import { T3U09L2_GOAL, T3U09L2_ITEMS, T3U09L2_TEACHING, T3U09L2_VOCAB } from "./l2";
import { T3U09L3_GOAL, T3U09L3_ITEMS, T3U09L3_TEACHING, T3U09L3_VOCAB } from "./l3";
import { T3U09L4_GOAL, T3U09L4_ITEMS, T3U09L4_TEACHING, T3U09L4_VOCAB } from "./l4";
import { T3U09_QUIZA_ITEMS } from "./quiza";
import { T3U09_QUIZB_ITEMS } from "./quizb";

export const T3U09_META = {
  unitId: "t3u09",
  unitSlug: "t3u09",
  title: "Unit Pricing & Currency Exchange",
  outcome: "AB-MAT10-3-N1",
  badge: "Pricing & Currency",
};

export const T3U09_LESSONS: Lesson[] = [
  { id: "t3u09-1", code: "L1", title: "Unit Pricing and the Best Buy", outcome: "AB-MAT10-3-N1" },
  { id: "t3u09-2", code: "L2", title: "Percent Increase and Decrease in Pricing", outcome: "AB-MAT10-3-N1" },
  { id: "t3u09-3", code: "L3", title: "Currency Exchange: Buy Rate vs Sell Rate", outcome: "AB-MAT10-3-N1" },
  { id: "t3u09-4", code: "L4", title: "Pricing Clinic", outcome: "AB-MAT10-3-N1" },
];

export interface T3U09LessonData {
  goal: string;
  vocab: { term: string; def: string }[];
  teaching: {
    workedExample: string;
    selfExplanation: { prompt: string; choices: string[]; answer: string };
    paired: string;
    faded: string;
    visuals?: { workedExample?: VisualSpec; paired?: VisualSpec };
  };
  items: PracticeItem[];
}

export const T3U09_DATA: Record<string, T3U09LessonData> = {
  "t3u09-1": { goal: T3U09L1_GOAL, vocab: T3U09L1_VOCAB, teaching: T3U09L1_TEACHING, items: T3U09L1_ITEMS },
  "t3u09-2": { goal: T3U09L2_GOAL, vocab: T3U09L2_VOCAB, teaching: T3U09L2_TEACHING, items: T3U09L2_ITEMS },
  "t3u09-3": { goal: T3U09L3_GOAL, vocab: T3U09L3_VOCAB, teaching: T3U09L3_TEACHING, items: T3U09L3_ITEMS },
  "t3u09-4": { goal: T3U09L4_GOAL, vocab: T3U09L4_VOCAB, teaching: T3U09L4_TEACHING, items: T3U09L4_ITEMS },
};

export const T3U09_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: T3U09_QUIZA_ITEMS,
  B: T3U09_QUIZB_ITEMS,
};
