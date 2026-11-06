// Unit T3U10 Income - lesson registry
// Data transcribed from curriculum/content/T3U10-income.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { T3U10L1_GOAL, T3U10L1_ITEMS, T3U10L1_TEACHING, T3U10L1_VOCAB } from "./l1";
import { T3U10L2_GOAL, T3U10L2_ITEMS, T3U10L2_TEACHING, T3U10L2_VOCAB } from "./l2";
import { T3U10L3_GOAL, T3U10L3_ITEMS, T3U10L3_TEACHING, T3U10L3_VOCAB } from "./l3";
import { T3U10L4_GOAL, T3U10L4_ITEMS, T3U10L4_TEACHING, T3U10L4_VOCAB } from "./l4";
import { T3U10_QUIZA_ITEMS } from "./quiza";
import { T3U10_QUIZB_ITEMS } from "./quizb";

export const T3U10_META = {
  unitId: "t3u10",
  unitSlug: "t3u10",
  title: "Income",
  outcome: "AB-MAT10-3-N2",
  badge: "Income & Pay",
};

export const T3U10_LESSONS: Lesson[] = [
  { id: "t3u10-1", code: "L1", title: "Wages, Salary and Contract Pay", outcome: "AB-MAT10-3-N2" },
  { id: "t3u10-2", code: "L2", title: "Commissions, Piecework, Tips, Overtime and Bonuses", outcome: "AB-MAT10-3-N2" },
  { id: "t3u10-3", code: "L3", title: "Deductions and Net Pay", outcome: "AB-MAT10-3-N2" },
  { id: "t3u10-4", code: "L4", title: "Income Clinic", outcome: "AB-MAT10-3-N2" },
];

export interface T3U10LessonData {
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

export const T3U10_DATA: Record<string, T3U10LessonData> = {
  "t3u10-1": { goal: T3U10L1_GOAL, vocab: T3U10L1_VOCAB, teaching: T3U10L1_TEACHING, items: T3U10L1_ITEMS },
  "t3u10-2": { goal: T3U10L2_GOAL, vocab: T3U10L2_VOCAB, teaching: T3U10L2_TEACHING, items: T3U10L2_ITEMS },
  "t3u10-3": { goal: T3U10L3_GOAL, vocab: T3U10L3_VOCAB, teaching: T3U10L3_TEACHING, items: T3U10L3_ITEMS },
  "t3u10-4": { goal: T3U10L4_GOAL, vocab: T3U10L4_VOCAB, teaching: T3U10L4_TEACHING, items: T3U10L4_ITEMS },
};

export const T3U10_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: T3U10_QUIZA_ITEMS,
  B: T3U10_QUIZB_ITEMS,
};
