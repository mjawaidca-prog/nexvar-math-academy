// Unit G7U02 Decimal Operations & Percent - lesson registry
// Data transcribed from curriculum/content/G7U02-L1..L6 and G7U02-QUIZ-A-and-B.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G7U02L1_GOAL, G7U02L1_ITEMS, G7U02L1_TEACHING, G7U02L1_VOCAB } from "./l1";
import { G7U02L2_GOAL, G7U02L2_ITEMS, G7U02L2_TEACHING, G7U02L2_VOCAB } from "./l2";
import { G7U02L3_GOAL, G7U02L3_ITEMS, G7U02L3_TEACHING, G7U02L3_VOCAB } from "./l3";
import { G7U02L4_GOAL, G7U02L4_ITEMS, G7U02L4_TEACHING, G7U02L4_VOCAB } from "./l4";
import { G7U02L5_GOAL, G7U02L5_ITEMS, G7U02L5_TEACHING, G7U02L5_VOCAB } from "./l5";
import { G7U02L6_GOAL, G7U02L6_ITEMS, G7U02L6_TEACHING, G7U02L6_VOCAB } from "./l6";
import { G7U02_QUIZA_ITEMS } from "./quiza";
import { G7U02_QUIZB_ITEMS } from "./quizb";

export const G7U02_META = {
  unitId: "g7u02",
  unitSlug: "g7u02",
  title: "Decimal Operations & Percent",
  outcome: "AB-G7-N2/N3",
  badge: "Decimals & Percent",
};

export const G7U02_LESSONS: Lesson[] = [
  { id: "g7u02-1", code: "L1", title: "Adding and subtracting decimals to solve problems", outcome: "AB-G7-N2" },
  { id: "g7u02-2", code: "L2", title: "Multiplying decimals", outcome: "AB-G7-N2" },
  { id: "g7u02-3", code: "L3", title: "Dividing decimals", outcome: "AB-G7-N2" },
  { id: "g7u02-4", code: "L4", title: "Percent of a number (1% to 100%)", outcome: "AB-G7-N3" },
  { id: "g7u02-5", code: "L5", title: "Percent problems: finding the part and the whole", outcome: "AB-G7-N3" },
  { id: "g7u02-6", code: "L6", title: "Decimal and percent problem-solving clinic", outcome: "AB-G7-N2/N3" },
];

export interface G7U02LessonData {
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

export const G7U02_DATA: Record<string, G7U02LessonData> = {
  "g7u02-1": { goal: G7U02L1_GOAL, vocab: G7U02L1_VOCAB, teaching: G7U02L1_TEACHING, items: G7U02L1_ITEMS },
  "g7u02-2": { goal: G7U02L2_GOAL, vocab: G7U02L2_VOCAB, teaching: G7U02L2_TEACHING, items: G7U02L2_ITEMS },
  "g7u02-3": { goal: G7U02L3_GOAL, vocab: G7U02L3_VOCAB, teaching: G7U02L3_TEACHING, items: G7U02L3_ITEMS },
  "g7u02-4": { goal: G7U02L4_GOAL, vocab: G7U02L4_VOCAB, teaching: G7U02L4_TEACHING, items: G7U02L4_ITEMS },
  "g7u02-5": { goal: G7U02L5_GOAL, vocab: G7U02L5_VOCAB, teaching: G7U02L5_TEACHING, items: G7U02L5_ITEMS },
  "g7u02-6": { goal: G7U02L6_GOAL, vocab: G7U02L6_VOCAB, teaching: G7U02L6_TEACHING, items: G7U02L6_ITEMS },
};

export const G7U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G7U02_QUIZA_ITEMS,
  B: G7U02_QUIZB_ITEMS,
};
