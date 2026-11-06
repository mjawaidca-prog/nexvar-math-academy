// Unit G9U04 Simple Quadratics & Linear Inequalities - lesson registry
// Data transcribed from curriculum/content/G9U04-quadratics-inequalities.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G9U04L1_GOAL, G9U04L1_ITEMS, G9U04L1_TEACHING, G9U04L1_VOCAB } from "./l1";
import { G9U04L2_GOAL, G9U04L2_ITEMS, G9U04L2_TEACHING, G9U04L2_VOCAB } from "./l2";
import { G9U04L3_GOAL, G9U04L3_ITEMS, G9U04L3_TEACHING, G9U04L3_VOCAB } from "./l3";
import { G9U04L4_GOAL, G9U04L4_ITEMS, G9U04L4_TEACHING, G9U04L4_VOCAB } from "./l4";
import { G9U04L5_GOAL, G9U04L5_ITEMS, G9U04L5_TEACHING, G9U04L5_VOCAB } from "./l5";
import { G9U04_QUIZA_ITEMS } from "./quiza";
import { G9U04_QUIZB_ITEMS } from "./quizb";

export const G9U04_META = {
  unitId: "g9u04",
  unitSlug: "g9u04",
  title: "Simple Quadratics & Linear Inequalities",
  outcome: "AB-G9-9A2/9A3",
  badge: "Quadratics & Inequalities",
};

export const G9U04_LESSONS: Lesson[] = [
  { id: "g9u04-1", code: "L1", title: "Solving x² = a: solutions as square roots", outcome: "AB-G9-9A2" },
  { id: "g9u04-2", code: "L2", title: "Solving x² + c = 0 (c an integer)", outcome: "AB-G9-9A2" },
  { id: "g9u04-3", code: "L3", title: "Linear inequalities: what a solution set means", outcome: "AB-G9-9A3" },
  { id: "g9u04-4", code: "L4", title: "Graphing inequality solutions; set-builder notation", outcome: "AB-G9-9A3" },
  { id: "g9u04-5", code: "L5", title: "Quadratics and inequalities clinic", outcome: "AB-G9-9A2/9A3" },
];

export interface G9U04LessonData {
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

export const G9U04_DATA: Record<string, G9U04LessonData> = {
  "g9u04-1": { goal: G9U04L1_GOAL, vocab: G9U04L1_VOCAB, teaching: G9U04L1_TEACHING, items: G9U04L1_ITEMS },
  "g9u04-2": { goal: G9U04L2_GOAL, vocab: G9U04L2_VOCAB, teaching: G9U04L2_TEACHING, items: G9U04L2_ITEMS },
  "g9u04-3": { goal: G9U04L3_GOAL, vocab: G9U04L3_VOCAB, teaching: G9U04L3_TEACHING, items: G9U04L3_ITEMS },
  "g9u04-4": { goal: G9U04L4_GOAL, vocab: G9U04L4_VOCAB, teaching: G9U04L4_TEACHING, items: G9U04L4_ITEMS },
  "g9u04-5": { goal: G9U04L5_GOAL, vocab: G9U04L5_VOCAB, teaching: G9U04L5_TEACHING, items: G9U04L5_ITEMS },
};

export const G9U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G9U04_QUIZA_ITEMS,
  B: G9U04_QUIZB_ITEMS,
};
