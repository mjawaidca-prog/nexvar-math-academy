// Unit G8U04 Algebra: Powers & Monomials - lesson registry
// Data transcribed from curriculum/content/G8U04-powers-monomials.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G8U04L1_GOAL, G8U04L1_ITEMS, G8U04L1_TEACHING, G8U04L1_VOCAB } from "./l1";
import { G8U04L2_GOAL, G8U04L2_ITEMS, G8U04L2_TEACHING, G8U04L2_VOCAB } from "./l2";
import { G8U04L3_GOAL, G8U04L3_ITEMS, G8U04L3_TEACHING, G8U04L3_VOCAB } from "./l3";
import { G8U04L4_GOAL, G8U04L4_ITEMS, G8U04L4_TEACHING, G8U04L4_VOCAB } from "./l4";
import { G8U04_QUIZA_ITEMS } from "./quiza";
import { G8U04_QUIZB_ITEMS } from "./quizb";

export const G8U04_META = {
  unitId: "g8u04",
  unitSlug: "g8u04",
  title: "Algebra: Powers & Monomials",
  outcome: "AB-G8-8A1",
  badge: "Monomials & Powers",
};

export const G8U04_LESSONS: Lesson[] = [
  { id: "g8u04-1", code: "L1", title: "Powers in Single-Variable Algebraic Terms", outcome: "AB-G8-8A1" },
  { id: "g8u04-2", code: "L2", title: "Classifying Polynomials: Terms and Degree; Conventional Order", outcome: "AB-G8-8A1" },
  { id: "g8u04-3", code: "L3", title: "Adding and Subtracting Monomials (Like Terms)", outcome: "AB-G8-8A1" },
  { id: "g8u04-4", code: "L4", title: "Powers and Monomials Clinic", outcome: "AB-G8-8A1" },
];

export interface G8U04LessonData {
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

export const G8U04_DATA: Record<string, G8U04LessonData> = {
  "g8u04-1": { goal: G8U04L1_GOAL, vocab: G8U04L1_VOCAB, teaching: G8U04L1_TEACHING, items: G8U04L1_ITEMS },
  "g8u04-2": { goal: G8U04L2_GOAL, vocab: G8U04L2_VOCAB, teaching: G8U04L2_TEACHING, items: G8U04L2_ITEMS },
  "g8u04-3": { goal: G8U04L3_GOAL, vocab: G8U04L3_VOCAB, teaching: G8U04L3_TEACHING, items: G8U04L3_ITEMS },
  "g8u04-4": { goal: G8U04L4_GOAL, vocab: G8U04L4_VOCAB, teaching: G8U04L4_TEACHING, items: G8U04L4_ITEMS },
};

export const G8U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G8U04_QUIZA_ITEMS,
  B: G8U04_QUIZB_ITEMS,
};
