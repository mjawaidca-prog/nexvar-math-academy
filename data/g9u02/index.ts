// Unit G9U02 Exponent Laws & Powers of 10 - lesson registry
// Data transcribed from curriculum/content/G9U02-exponent-laws.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G9U02L1_GOAL, G9U02L1_ITEMS, G9U02L1_TEACHING, G9U02L1_VOCAB } from "./l1";
import { G9U02L2_GOAL, G9U02L2_ITEMS, G9U02L2_TEACHING, G9U02L2_VOCAB } from "./l2";
import { G9U02L3_GOAL, G9U02L3_ITEMS, G9U02L3_TEACHING, G9U02L3_VOCAB } from "./l3";
import { G9U02L4_GOAL, G9U02L4_ITEMS, G9U02L4_TEACHING, G9U02L4_VOCAB } from "./l4";
import { G9U02L5_GOAL, G9U02L5_ITEMS, G9U02L5_TEACHING, G9U02L5_VOCAB } from "./l5";
import { G9U02_QUIZA_ITEMS } from "./quiza";
import { G9U02_QUIZB_ITEMS } from "./quizb";

export const G9U02_META = {
  unitId: "g9u02",
  unitSlug: "g9u02",
  title: "Exponent Laws & Powers of 10",
  outcome: "AB-G9-9N3.1/9N3.2",
  badge: "Exponents & Powers of 10",
};

export const G9U02_LESSONS: Lesson[] = [
  { id: "g9u02-1", code: "L1", title: "Exponent laws I: products, quotients, powers of powers (integer bounds)", outcome: "AB-G9-9N3.1" },
  { id: "g9u02-2", code: "L2", title: "Exponent laws II: zero and negative integer exponents", outcome: "AB-G9-9N3.1" },
  { id: "g9u02-3", code: "L3", title: "Powers of 10 and place value", outcome: "AB-G9-9N3.2" },
  { id: "g9u02-4", code: "L4", title: "Scientific notation: expressing very large and very small numbers", outcome: "AB-G9-9N3.2" },
  { id: "g9u02-5", code: "L5", title: "Exponents and scientific notation clinic", outcome: "AB-G9-9N3.1/9N3.2" },
];

export interface G9U02LessonData {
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

export const G9U02_DATA: Record<string, G9U02LessonData> = {
  "g9u02-1": { goal: G9U02L1_GOAL, vocab: G9U02L1_VOCAB, teaching: G9U02L1_TEACHING, items: G9U02L1_ITEMS },
  "g9u02-2": { goal: G9U02L2_GOAL, vocab: G9U02L2_VOCAB, teaching: G9U02L2_TEACHING, items: G9U02L2_ITEMS },
  "g9u02-3": { goal: G9U02L3_GOAL, vocab: G9U02L3_VOCAB, teaching: G9U02L3_TEACHING, items: G9U02L3_ITEMS },
  "g9u02-4": { goal: G9U02L4_GOAL, vocab: G9U02L4_VOCAB, teaching: G9U02L4_TEACHING, items: G9U02L4_ITEMS },
  "g9u02-5": { goal: G9U02L5_GOAL, vocab: G9U02L5_VOCAB, teaching: G9U02L5_TEACHING, items: G9U02L5_ITEMS },
};

export const G9U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G9U02_QUIZA_ITEMS,
  B: G9U02_QUIZB_ITEMS,
};
