// Unit C10U05 - Exponents (Mathematics 10C, AN3)
import type { PracticeItem } from "../u04";
import { C10U05L1_GOAL, C10U05L1_VOCAB, C10U05L1_TEACHING, C10U05L1_ITEMS } from "./l1";
import { C10U05L2_GOAL, C10U05L2_VOCAB, C10U05L2_TEACHING, C10U05L2_ITEMS } from "./l2";
import { C10U05L3_GOAL, C10U05L3_VOCAB, C10U05L3_TEACHING, C10U05L3_ITEMS } from "./l3";
import { C10U05L4_GOAL, C10U05L4_VOCAB, C10U05L4_TEACHING, C10U05L4_ITEMS } from "./l4";
import { C10U05L5_GOAL, C10U05L5_VOCAB, C10U05L5_TEACHING, C10U05L5_ITEMS } from "./l5";
import { C10U05L6_GOAL, C10U05L6_VOCAB, C10U05L6_TEACHING, C10U05L6_ITEMS } from "./l6";
import { C10U05_QUIZA_ITEMS } from "./quiza";
import { C10U05_QUIZB_ITEMS } from "./quizb";

export const C10U05_META = {
  unitId: "c10u05", unitSlug: "c10u05",
  title: "Exponents",
  outcome: "AN3", badge: "Exponents",
} as const;

export const C10U05_LESSONS = [
  { id: "c10u05-1", code: "L1", title: "Exponent Laws I: Products and Quotients", outcome: "AN3" },
  { id: "c10u05-2", code: "L2", title: "Exponent Laws II: Powers of Powers; the Zero Exponent", outcome: "AN3" },
  { id: "c10u05-3", code: "L3", title: "Negative Integral Exponents", outcome: "AN3" },
  { id: "c10u05-4", code: "L4", title: "Rational Exponents: Roots Written as Powers", outcome: "AN3" },
  { id: "c10u05-5", code: "L5", title: "Simplifying Expressions with Rational Exponents", outcome: "AN3" },
  { id: "c10u05-6", code: "L6", title: "Exponents Clinic", outcome: "AN3" },
] as const;

export interface C10U05LessonData {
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

export const C10U05_DATA: Record<string, C10U05LessonData> = {
  "c10u05-1": { goal: C10U05L1_GOAL, vocab: C10U05L1_VOCAB, teaching: C10U05L1_TEACHING, items: C10U05L1_ITEMS },
  "c10u05-2": { goal: C10U05L2_GOAL, vocab: C10U05L2_VOCAB, teaching: C10U05L2_TEACHING, items: C10U05L2_ITEMS },
  "c10u05-3": { goal: C10U05L3_GOAL, vocab: C10U05L3_VOCAB, teaching: C10U05L3_TEACHING, items: C10U05L3_ITEMS },
  "c10u05-4": { goal: C10U05L4_GOAL, vocab: C10U05L4_VOCAB, teaching: C10U05L4_TEACHING, items: C10U05L4_ITEMS },
  "c10u05-5": { goal: C10U05L5_GOAL, vocab: C10U05L5_VOCAB, teaching: C10U05L5_TEACHING, items: C10U05L5_ITEMS },
  "c10u05-6": { goal: C10U05L6_GOAL, vocab: C10U05L6_VOCAB, teaching: C10U05L6_TEACHING, items: C10U05L6_ITEMS },
};

export const C10U05_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = { A: C10U05_QUIZA_ITEMS, B: C10U05_QUIZB_ITEMS };
