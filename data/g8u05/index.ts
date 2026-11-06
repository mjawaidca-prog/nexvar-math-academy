// Unit G8U05 Solving Linear Equations - lesson registry
// Data transcribed from curriculum/content/G8U05-linear-equations.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G8U05L1_GOAL, G8U05L1_ITEMS, G8U05L1_TEACHING, G8U05L1_VOCAB } from "./l1";
import { G8U05L2_GOAL, G8U05L2_ITEMS, G8U05L2_TEACHING, G8U05L2_VOCAB } from "./l2";
import { G8U05L3_GOAL, G8U05L3_ITEMS, G8U05L3_TEACHING, G8U05L3_VOCAB } from "./l3";
import { G8U05L4_GOAL, G8U05L4_ITEMS, G8U05L4_TEACHING, G8U05L4_VOCAB } from "./l4";
import { G8U05L5_GOAL, G8U05L5_ITEMS, G8U05L5_TEACHING, G8U05L5_VOCAB } from "./l5";
import { G8U05_QUIZA_ITEMS } from "./quiza";
import { G8U05_QUIZB_ITEMS } from "./quizb";

export const G8U05_META = {
  unitId: "g8u05",
  unitSlug: "g8u05",
  title: "Solving Linear Equations",
  outcome: "AB-G8-8A2",
  badge: "Linear Equations",
};

export const G8U05_LESSONS: Lesson[] = [
  { id: "g8u05-1", code: "L1", title: "Equations with rational-number coefficients", outcome: "AB-G8-8A2" },
  { id: "g8u05-2", code: "L2", title: "Converting to an equivalent integer equation", outcome: "AB-G8-8A2" },
  { id: "g8u05-3", code: "L3", title: "Equations with parentheses", outcome: "AB-G8-8A2" },
  { id: "g8u05-4", code: "L4", title: "Variables on both sides", outcome: "AB-G8-8A2" },
  { id: "g8u05-5", code: "L5", title: "Equation problem-solving clinic", outcome: "AB-G8-8A2" },
];

export interface G8U05LessonData {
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

export const G8U05_DATA: Record<string, G8U05LessonData> = {
  "g8u05-1": { goal: G8U05L1_GOAL, vocab: G8U05L1_VOCAB, teaching: G8U05L1_TEACHING, items: G8U05L1_ITEMS },
  "g8u05-2": { goal: G8U05L2_GOAL, vocab: G8U05L2_VOCAB, teaching: G8U05L2_TEACHING, items: G8U05L2_ITEMS },
  "g8u05-3": { goal: G8U05L3_GOAL, vocab: G8U05L3_VOCAB, teaching: G8U05L3_TEACHING, items: G8U05L3_ITEMS },
  "g8u05-4": { goal: G8U05L4_GOAL, vocab: G8U05L4_VOCAB, teaching: G8U05L4_TEACHING, items: G8U05L4_ITEMS },
  "g8u05-5": { goal: G8U05L5_GOAL, vocab: G8U05L5_VOCAB, teaching: G8U05L5_TEACHING, items: G8U05L5_ITEMS },
};

export const G8U05_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G8U05_QUIZA_ITEMS,
  B: G8U05_QUIZB_ITEMS,
};
