// Unit ON9U05 The Mathematical Modelling Cycle - lesson registry
// ON-only unit. Ontario MTH1W expectations D2.1, D2.2, D2.4, D2.5 (D2.3
// touched in L2): the value of modelling, identifying a question of
// interest and the data needed, creating a model from data, and reporting
// on a model's fit, limitations and predictions.

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { ON9U05L1_GOAL, ON9U05L1_ITEMS, ON9U05L1_TEACHING, ON9U05L1_VOCAB } from "./l1";
import { ON9U05L2_GOAL, ON9U05L2_ITEMS, ON9U05L2_TEACHING, ON9U05L2_VOCAB } from "./l2";
import { ON9U05L3_GOAL, ON9U05L3_ITEMS, ON9U05L3_TEACHING, ON9U05L3_VOCAB } from "./l3";
import { ON9U05L4_GOAL, ON9U05L4_ITEMS, ON9U05L4_TEACHING, ON9U05L4_VOCAB } from "./l4";
import { ON9U05_QUIZA_ITEMS } from "./quiza";
import { ON9U05_QUIZB_ITEMS } from "./quizb";

export const ON9U05_META = {
  unitId: "on9u05",
  unitSlug: "on9u05",
  title: "The Mathematical Modelling Cycle",
  outcome: "ON-D2.1/D2.2/D2.4/D2.5",
  badge: "Model Builder",
};

export const ON9U05_LESSONS: Lesson[] = [
  { id: "on9u05-1", code: "L1", title: "Why we model: informing real decisions", outcome: "ON-D2.1" },
  { id: "on9u05-2", code: "L2", title: "Questions of interest, data needed and collection plans", outcome: "ON-D2.2" },
  { id: "on9u05-3", code: "L3", title: "Displaying data and creating a model", outcome: "ON-D2.4" },
  { id: "on9u05-4", code: "L4", title: "Reporting: fit, limitations and predictions", outcome: "ON-D2.5" },
];

export interface ON9U05LessonData {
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

export const ON9U05_DATA: Record<string, ON9U05LessonData> = {
  "on9u05-1": { goal: ON9U05L1_GOAL, vocab: ON9U05L1_VOCAB, teaching: ON9U05L1_TEACHING, items: ON9U05L1_ITEMS },
  "on9u05-2": { goal: ON9U05L2_GOAL, vocab: ON9U05L2_VOCAB, teaching: ON9U05L2_TEACHING, items: ON9U05L2_ITEMS },
  "on9u05-3": { goal: ON9U05L3_GOAL, vocab: ON9U05L3_VOCAB, teaching: ON9U05L3_TEACHING, items: ON9U05L3_ITEMS },
  "on9u05-4": { goal: ON9U05L4_GOAL, vocab: ON9U05L4_VOCAB, teaching: ON9U05L4_TEACHING, items: ON9U05L4_ITEMS },
};

export const ON9U05_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: ON9U05_QUIZA_ITEMS,
  B: ON9U05_QUIZB_ITEMS,
};
