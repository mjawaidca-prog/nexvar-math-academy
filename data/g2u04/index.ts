// Unit G2U04 Comparing, Ordering & Estimating - lesson registry
// Data transcribed from curriculum/content/G2U04-comparing-ordering.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G2U04L1_GOAL, G2U04L1_ITEMS, G2U04L1_TEACHING, G2U04L1_VOCAB } from "./l1";
import { G2U04L2_GOAL, G2U04L2_ITEMS, G2U04L2_TEACHING, G2U04L2_VOCAB } from "./l2";
import { G2U04L3_GOAL, G2U04L3_ITEMS, G2U04L3_TEACHING, G2U04L3_VOCAB } from "./l3";
import { G2U04L4_GOAL, G2U04L4_ITEMS, G2U04L4_TEACHING, G2U04L4_VOCAB } from "./l4";
import { G2U04L5_GOAL, G2U04L5_ITEMS, G2U04L5_TEACHING, G2U04L5_VOCAB } from "./l5";
import { G2U04_QUIZA_ITEMS } from "./quiza";
import { G2U04_QUIZB_ITEMS } from "./quizb";

export const G2U04_META = {
  unitId: "g2u04",
  unitSlug: "g2u04",
  title: "Comparing, Ordering & Estimating",
  outcome: "AB-G2-2N1",
  badge: "Comparing Numbers",
};

export const G2U04_LESSONS: Lesson[] = [
  { id: "g2u04-1", code: "L1", title: "Estimating quantities with benchmarks", outcome: "AB-G2-2N1" },
  { id: "g2u04-2", code: "L2", title: "Comparing quantities: greater than, less than, equal to", outcome: "AB-G2-2N1" },
  { id: "g2u04-3", code: "L3", title: "The < and > signs", outcome: "AB-G2-2N1" },
  { id: "g2u04-4", code: "L4", title: "The balance: equality and inequality", outcome: "AB-G2-2N1" },
  { id: "g2u04-5", code: "L5", title: "Ordering numbers: clinic", outcome: "AB-G2-2N1" },
];

export interface G2U04LessonData {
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

export const G2U04_DATA: Record<string, G2U04LessonData> = {
  "g2u04-1": { goal: G2U04L1_GOAL, vocab: G2U04L1_VOCAB, teaching: G2U04L1_TEACHING, items: G2U04L1_ITEMS },
  "g2u04-2": { goal: G2U04L2_GOAL, vocab: G2U04L2_VOCAB, teaching: G2U04L2_TEACHING, items: G2U04L2_ITEMS },
  "g2u04-3": { goal: G2U04L3_GOAL, vocab: G2U04L3_VOCAB, teaching: G2U04L3_TEACHING, items: G2U04L3_ITEMS },
  "g2u04-4": { goal: G2U04L4_GOAL, vocab: G2U04L4_VOCAB, teaching: G2U04L4_TEACHING, items: G2U04L4_ITEMS },
  "g2u04-5": { goal: G2U04L5_GOAL, vocab: G2U04L5_VOCAB, teaching: G2U04L5_TEACHING, items: G2U04L5_ITEMS },
};

export const G2U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G2U04_QUIZA_ITEMS,
  B: G2U04_QUIZB_ITEMS,
};
