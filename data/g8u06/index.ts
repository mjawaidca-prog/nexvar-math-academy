// Unit G8U06 Interpreting Inequalities - lesson registry
// Data transcribed from curriculum/content/G8U06-inequalities.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G8U06L1_GOAL, G8U06L1_ITEMS, G8U06L1_TEACHING, G8U06L1_VOCAB } from "./l1";
import { G8U06L2_GOAL, G8U06L2_ITEMS, G8U06L2_TEACHING, G8U06L2_VOCAB } from "./l2";
import { G8U06L3_GOAL, G8U06L3_ITEMS, G8U06L3_TEACHING, G8U06L3_VOCAB } from "./l3";
import { G8U06L4_GOAL, G8U06L4_ITEMS, G8U06L4_TEACHING, G8U06L4_VOCAB } from "./l4";
import { G8U06_QUIZA_ITEMS } from "./quiza";
import { G8U06_QUIZB_ITEMS } from "./quizb";

export const G8U06_META = {
  unitId: "g8u06",
  unitSlug: "g8u06",
  title: "Interpreting Inequalities",
  outcome: "AB-G8-8A3",
  badge: "Inequalities",
};

export const G8U06_LESSONS: Lesson[] = [
  { id: "g8u06-1", code: "L1", title: "Strict and non-strict inequalities; number-line rays", outcome: "AB-G8-8A3" },
  { id: "g8u06-2", code: "L2", title: "Verifying a possible solution by substitution", outcome: "AB-G8-8A3" },
  { id: "g8u06-3", code: "L3", title: "Representing a situation with an inequality", outcome: "AB-G8-8A3" },
  { id: "g8u06-4", code: "L4", title: "Inequalities clinic (interpret only)", outcome: "AB-G8-8A3" },
];

export interface G8U06LessonData {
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

export const G8U06_DATA: Record<string, G8U06LessonData> = {
  "g8u06-1": { goal: G8U06L1_GOAL, vocab: G8U06L1_VOCAB, teaching: G8U06L1_TEACHING, items: G8U06L1_ITEMS },
  "g8u06-2": { goal: G8U06L2_GOAL, vocab: G8U06L2_VOCAB, teaching: G8U06L2_TEACHING, items: G8U06L2_ITEMS },
  "g8u06-3": { goal: G8U06L3_GOAL, vocab: G8U06L3_VOCAB, teaching: G8U06L3_TEACHING, items: G8U06L3_ITEMS },
  "g8u06-4": { goal: G8U06L4_GOAL, vocab: G8U06L4_VOCAB, teaching: G8U06L4_TEACHING, items: G8U06L4_ITEMS },
};

export const G8U06_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G8U06_QUIZA_ITEMS,
  B: G8U06_QUIZB_ITEMS,
};
