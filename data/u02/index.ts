// Registry for Unit U02 Factors, Primes & Exponents — lessons u02-1..u02-6 plus Quiz A / Quiz B.
// Content transcribed from curriculum/content/U02-L1..L6 and U02-QUIZ-A-and-B.md.
import type { Lesson, PracticeItem } from "../u04";
import type { Teaching, VocabTerm } from "../lessons/index";
import { U02L1_GOAL, U02L1_VOCAB, U02L1_TEACHING, U02L1_ITEMS } from "./l1";
import { U02L2_GOAL, U02L2_VOCAB, U02L2_TEACHING, U02L2_ITEMS } from "./l2";
import { U02L3_GOAL, U02L3_VOCAB, U02L3_TEACHING, U02L3_ITEMS } from "./l3";
import { U02L4_GOAL, U02L4_VOCAB, U02L4_TEACHING, U02L4_ITEMS } from "./l4";
import { U02L5_GOAL, U02L5_VOCAB, U02L5_TEACHING, U02L5_ITEMS } from "./l5";
import { U02L6_GOAL, U02L6_VOCAB, U02L6_TEACHING, U02L6_ITEMS } from "./l6";
import { U02_QUIZA_ITEMS } from "./quiza";
import { U02_QUIZB_ITEMS } from "./quizb";

export const U02_META = {
  unitId: "u02",
  unitSlug: "u02",
  title: "Factors, Primes & Exponents",
  outcome: "AB-MAT6-N3",
  badge: "Factors & Primes",
};

export const U02_LESSONS: Lesson[] = [
  { id: "u02-1", code: "L1", title: "Factors and building products in many ways", outcome: "AB-MAT6-N3" },
  { id: "u02-2", code: "L2", title: "Prime and composite numbers", outcome: "AB-MAT6-N3" },
  { id: "u02-3", code: "L3", title: "Prime factorization", outcome: "AB-MAT6-N3" },
  { id: "u02-4", code: "L4", title: "Common factors from prime factorization", outcome: "AB-MAT6-N3" },
  { id: "u02-5", code: "L5", title: "Powers: base and exponent", outcome: "AB-MAT6-N3" },
  { id: "u02-6", code: "L6", title: "Divisibility through prime factors and powers", outcome: "AB-MAT6-N3" },
];

export interface U02LessonData {
  goal: string;
  vocab: VocabTerm[];
  teaching: Teaching;
  items: PracticeItem[];
}

export const U02_DATA: Record<string, U02LessonData> = {
  "u02-1": { goal: U02L1_GOAL, vocab: U02L1_VOCAB, teaching: U02L1_TEACHING, items: U02L1_ITEMS },
  "u02-2": { goal: U02L2_GOAL, vocab: U02L2_VOCAB, teaching: U02L2_TEACHING, items: U02L2_ITEMS },
  "u02-3": { goal: U02L3_GOAL, vocab: U02L3_VOCAB, teaching: U02L3_TEACHING, items: U02L3_ITEMS },
  "u02-4": { goal: U02L4_GOAL, vocab: U02L4_VOCAB, teaching: U02L4_TEACHING, items: U02L4_ITEMS },
  "u02-5": { goal: U02L5_GOAL, vocab: U02L5_VOCAB, teaching: U02L5_TEACHING, items: U02L5_ITEMS },
  "u02-6": { goal: U02L6_GOAL, vocab: U02L6_VOCAB, teaching: U02L6_TEACHING, items: U02L6_ITEMS },
};

export const U02_QUIZ = { A: U02_QUIZA_ITEMS, B: U02_QUIZB_ITEMS };
