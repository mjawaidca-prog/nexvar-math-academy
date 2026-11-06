// Unit G2U02 Counting, Skip Counting & Money Values - lesson registry
// Data transcribed from curriculum/content/G2U02-skip-counting-money.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G2U02L1_GOAL, G2U02L1_ITEMS, G2U02L1_TEACHING, G2U02L1_VOCAB } from "./l1";
import { G2U02L2_GOAL, G2U02L2_ITEMS, G2U02L2_TEACHING, G2U02L2_VOCAB } from "./l2";
import { G2U02L3_GOAL, G2U02L3_ITEMS, G2U02L3_TEACHING, G2U02L3_VOCAB } from "./l3";
import { G2U02L4_GOAL, G2U02L4_ITEMS, G2U02L4_TEACHING, G2U02L4_VOCAB } from "./l4";
import { G2U02_QUIZA_ITEMS } from "./quiza";
import { G2U02_QUIZB_ITEMS } from "./quizb";

export const G2U02_META = {
  unitId: "g2u02",
  unitSlug: "g2u02",
  title: "Counting, Skip Counting & Money Values",
  outcome: "AB-MAT2-N1",
  badge: "Skip Counting",
};

export const G2U02_LESSONS: Lesson[] = [
  { id: "g2u02-1", code: "L1", title: "Skip counting by 2s and 10s from any number", outcome: "AB-MAT2-N1" },
  { id: "g2u02-2", code: "L2", title: "Skip counting by 20s, 25s, and 50s from 0", outcome: "AB-MAT2-N1" },
  { id: "g2u02-3", code: "L3", title: "Counting money: coins and bills of the same kind", outcome: "AB-MAT2-N1" },
  { id: "g2u02-4", code: "L4", title: "Counting clinic: mixed skip-count challenges", outcome: "AB-MAT2-N1" },
];

export interface G2U02LessonData {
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
      faded?: VisualSpec;
    };
  };
  items: PracticeItem[];
}

export const G2U02_DATA: Record<string, G2U02LessonData> = {
  "g2u02-1": { goal: G2U02L1_GOAL, vocab: G2U02L1_VOCAB, teaching: G2U02L1_TEACHING, items: G2U02L1_ITEMS },
  "g2u02-2": { goal: G2U02L2_GOAL, vocab: G2U02L2_VOCAB, teaching: G2U02L2_TEACHING, items: G2U02L2_ITEMS },
  "g2u02-3": { goal: G2U02L3_GOAL, vocab: G2U02L3_VOCAB, teaching: G2U02L3_TEACHING, items: G2U02L3_ITEMS },
  "g2u02-4": { goal: G2U02L4_GOAL, vocab: G2U02L4_VOCAB, teaching: G2U02L4_TEACHING, items: G2U02L4_ITEMS },
};

export const G2U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G2U02_QUIZA_ITEMS,
  B: G2U02_QUIZB_ITEMS,
};
