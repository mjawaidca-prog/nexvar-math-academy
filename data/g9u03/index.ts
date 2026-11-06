// Unit G9U03 Polynomials - lesson registry
// Data transcribed from curriculum/content/G9U03-polynomials.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G9U03L1_GOAL, G9U03L1_ITEMS, G9U03L1_TEACHING, G9U03L1_VOCAB } from "./l1";
import { G9U03L2_GOAL, G9U03L2_ITEMS, G9U03L2_TEACHING, G9U03L2_VOCAB } from "./l2";
import { G9U03L3_GOAL, G9U03L3_ITEMS, G9U03L3_TEACHING, G9U03L3_VOCAB } from "./l3";
import { G9U03L4_GOAL, G9U03L4_ITEMS, G9U03L4_TEACHING, G9U03L4_VOCAB } from "./l4";
import { G9U03L5_GOAL, G9U03L5_ITEMS, G9U03L5_TEACHING, G9U03L5_VOCAB } from "./l5";
import { G9U03L6_GOAL, G9U03L6_ITEMS, G9U03L6_TEACHING, G9U03L6_VOCAB } from "./l6";
import { G9U03L7_GOAL, G9U03L7_ITEMS, G9U03L7_TEACHING, G9U03L7_VOCAB } from "./l7";
import { G9U03_QUIZA_ITEMS } from "./quiza";
import { G9U03_QUIZB_ITEMS } from "./quizb";

export const G9U03_META = {
  unitId: "g9u03",
  unitSlug: "g9u03",
  title: "Polynomials",
  outcome: "AB-G9-9A1",
  badge: "Polynomials",
};

export const G9U03_LESSONS: Lesson[] = [
  { id: "g9u03-1", code: "L1", title: "Polynomial language: terms, coefficients, degree (single variable)", outcome: "AB-G9-9A1" },
  { id: "g9u03-2", code: "L2", title: "Adding and subtracting polynomials", outcome: "AB-G9-9A1" },
  { id: "g9u03-3", code: "L3", title: "Multiplying: monomials and polynomial x monomial", outcome: "AB-G9-9A1" },
  { id: "g9u03-4", code: "L4", title: "Expanding products of two polynomials (each at most 3 terms)", outcome: "AB-G9-9A1" },
  { id: "g9u03-5", code: "L5", title: "Factoring out a common factor", outcome: "AB-G9-9A1" },
  { id: "g9u03-6", code: "L6", title: "Factoring x^2 + bx + c and difference of squares (integers)", outcome: "AB-G9-9A1" },
  { id: "g9u03-7", code: "L7", title: "Polynomials clinic", outcome: "AB-G9-9A1" },
];

export interface G9U03LessonData {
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

export const G9U03_DATA: Record<string, G9U03LessonData> = {
  "g9u03-1": { goal: G9U03L1_GOAL, vocab: G9U03L1_VOCAB, teaching: G9U03L1_TEACHING, items: G9U03L1_ITEMS },
  "g9u03-2": { goal: G9U03L2_GOAL, vocab: G9U03L2_VOCAB, teaching: G9U03L2_TEACHING, items: G9U03L2_ITEMS },
  "g9u03-3": { goal: G9U03L3_GOAL, vocab: G9U03L3_VOCAB, teaching: G9U03L3_TEACHING, items: G9U03L3_ITEMS },
  "g9u03-4": { goal: G9U03L4_GOAL, vocab: G9U03L4_VOCAB, teaching: G9U03L4_TEACHING, items: G9U03L4_ITEMS },
  "g9u03-5": { goal: G9U03L5_GOAL, vocab: G9U03L5_VOCAB, teaching: G9U03L5_TEACHING, items: G9U03L5_ITEMS },
  "g9u03-6": { goal: G9U03L6_GOAL, vocab: G9U03L6_VOCAB, teaching: G9U03L6_TEACHING, items: G9U03L6_ITEMS },
  "g9u03-7": { goal: G9U03L7_GOAL, vocab: G9U03L7_VOCAB, teaching: G9U03L7_TEACHING, items: G9U03L7_ITEMS },
};

export const G9U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G9U03_QUIZA_ITEMS,
  B: G9U03_QUIZB_ITEMS,
};
