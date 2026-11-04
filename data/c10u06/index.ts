// Unit C10U06 - Polynomials: Multiply & Factor (Mathematics 10C, AN4 + AN5)
import type { PracticeItem } from "../u04";
import { C10U06L1_GOAL, C10U06L1_VOCAB, C10U06L1_TEACHING, C10U06L1_ITEMS } from "./l1";
import { C10U06L2_GOAL, C10U06L2_VOCAB, C10U06L2_TEACHING, C10U06L2_ITEMS } from "./l2";
import { C10U06L3_GOAL, C10U06L3_VOCAB, C10U06L3_TEACHING, C10U06L3_ITEMS } from "./l3";
import { C10U06L4_GOAL, C10U06L4_VOCAB, C10U06L4_TEACHING, C10U06L4_ITEMS } from "./l4";
import { C10U06L5_GOAL, C10U06L5_VOCAB, C10U06L5_TEACHING, C10U06L5_ITEMS } from "./l5";
import { C10U06L6_GOAL, C10U06L6_VOCAB, C10U06L6_TEACHING, C10U06L6_ITEMS } from "./l6";
import { C10U06L7_GOAL, C10U06L7_VOCAB, C10U06L7_TEACHING, C10U06L7_ITEMS } from "./l7";
import { C10U06L8_GOAL, C10U06L8_VOCAB, C10U06L8_TEACHING, C10U06L8_ITEMS } from "./l8";
import { C10U06_QUIZA_ITEMS } from "./quiza";
import { C10U06_QUIZB_ITEMS } from "./quizb";

export const C10U06_META = {
  unitId: "c10u06", unitSlug: "c10u06",
  title: "Polynomials: Multiply & Factor",
  outcome: "AN4 + AN5", badge: "Polynomials",
} as const;

export const C10U06_LESSONS = [
  { id: "c10u06-1", code: "L1", title: "Multiplying a polynomial by a monomial", outcome: "AN4" },
  { id: "c10u06-2", code: "L2", title: "Binomial times binomial", outcome: "AN4" },
  { id: "c10u06-3", code: "L3", title: "Polynomial times polynomial (the trinomial ceiling)", outcome: "AN4" },
  { id: "c10u06-4", code: "L4", title: "Factoring out a common factor", outcome: "AN5" },
  { id: "c10u06-5", code: "L5", title: "Factoring x^2 + bx + c", outcome: "AN5" },
  { id: "c10u06-6", code: "L6", title: "Factoring ax^2 + bx + c (a != 1) and difference of squares", outcome: "AN5" },
  { id: "c10u06-7", code: "L7", title: "Two-variable factoring forms", outcome: "AN5" },
  { id: "c10u06-8", code: "L8", title: "Factoring strategies clinic", outcome: "AN5" },
] as const;

export interface C10U06LessonData {
  goal: string;
  vocab: { term: string; def: string }[];
  teaching: {
    workedExample: string;
    selfExplanation: { prompt: string; choices: string[]; answer: string };
    paired: string;
    faded: string;
  };
  items: PracticeItem[];
}

export const C10U06_DATA: Record<string, C10U06LessonData> = {
  "c10u06-1": { goal: C10U06L1_GOAL, vocab: C10U06L1_VOCAB, teaching: C10U06L1_TEACHING, items: C10U06L1_ITEMS },
  "c10u06-2": { goal: C10U06L2_GOAL, vocab: C10U06L2_VOCAB, teaching: C10U06L2_TEACHING, items: C10U06L2_ITEMS },
  "c10u06-3": { goal: C10U06L3_GOAL, vocab: C10U06L3_VOCAB, teaching: C10U06L3_TEACHING, items: C10U06L3_ITEMS },
  "c10u06-4": { goal: C10U06L4_GOAL, vocab: C10U06L4_VOCAB, teaching: C10U06L4_TEACHING, items: C10U06L4_ITEMS },
  "c10u06-5": { goal: C10U06L5_GOAL, vocab: C10U06L5_VOCAB, teaching: C10U06L5_TEACHING, items: C10U06L5_ITEMS },
  "c10u06-6": { goal: C10U06L6_GOAL, vocab: C10U06L6_VOCAB, teaching: C10U06L6_TEACHING, items: C10U06L6_ITEMS },
  "c10u06-7": { goal: C10U06L7_GOAL, vocab: C10U06L7_VOCAB, teaching: C10U06L7_TEACHING, items: C10U06L7_ITEMS },
  "c10u06-8": { goal: C10U06L8_GOAL, vocab: C10U06L8_VOCAB, teaching: C10U06L8_TEACHING, items: C10U06L8_ITEMS },
};

export const C10U06_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = { A: C10U06_QUIZA_ITEMS, B: C10U06_QUIZB_ITEMS };
