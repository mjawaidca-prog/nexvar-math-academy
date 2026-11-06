// Unit G5U02 Addition & Subtraction - lesson registry
// Data transcribed from curriculum/content/G5U02-add-subtract.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G5U02L1_GOAL, G5U02L1_ITEMS, G5U02L1_TEACHING, G5U02L1_VOCAB } from "./l1";
import { G5U02L2_GOAL, G5U02L2_ITEMS, G5U02L2_TEACHING, G5U02L2_VOCAB } from "./l2";
import { G5U02L3_GOAL, G5U02L3_ITEMS, G5U02L3_TEACHING, G5U02L3_VOCAB } from "./l3";
import { G5U02L4_GOAL, G5U02L4_ITEMS, G5U02L4_TEACHING, G5U02L4_VOCAB } from "./l4";
import { G5U02_QUIZA_ITEMS } from "./quiza";
import { G5U02_QUIZB_ITEMS } from "./quizb";

export const G5U02_META = {
  unitId: "g5u02",
  unitSlug: "g5u02",
  title: "Addition & Subtraction within 1,000,000",
  outcome: "AB-G5-5N2",
  badge: "Addition & Subtraction",
};

export const G5U02_LESSONS: Lesson[] = [
  { id: "g5u02-1", code: "L1", title: "Adding with standard algorithms (including decimals)", outcome: "AB-G5-5N2" },
  { id: "g5u02-2", code: "L2", title: "Subtracting with standard algorithms (including decimals)", outcome: "AB-G5-5N2" },
  { id: "g5u02-3", code: "L3", title: "Estimation: is the answer reasonable?", outcome: "AB-G5-5N2" },
  { id: "g5u02-4", code: "L4", title: "Addition and subtraction problem-solving clinic", outcome: "AB-G5-5N2" },
];

export interface G5U02LessonData {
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

export const G5U02_DATA: Record<string, G5U02LessonData> = {
  "g5u02-1": { goal: G5U02L1_GOAL, vocab: G5U02L1_VOCAB, teaching: G5U02L1_TEACHING, items: G5U02L1_ITEMS },
  "g5u02-2": { goal: G5U02L2_GOAL, vocab: G5U02L2_VOCAB, teaching: G5U02L2_TEACHING, items: G5U02L2_ITEMS },
  "g5u02-3": { goal: G5U02L3_GOAL, vocab: G5U02L3_VOCAB, teaching: G5U02L3_TEACHING, items: G5U02L3_ITEMS },
  "g5u02-4": { goal: G5U02L4_GOAL, vocab: G5U02L4_VOCAB, teaching: G5U02L4_TEACHING, items: G5U02L4_ITEMS },
};

export const G5U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G5U02_QUIZA_ITEMS,
  B: G5U02_QUIZB_ITEMS,
};
