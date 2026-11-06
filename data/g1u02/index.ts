// Unit G1U02 Counting to 100 & Skip Counting - lesson registry
// Data transcribed from curriculum/content/G1U02-counting-to-100.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G1U02L1_GOAL, G1U02L1_ITEMS, G1U02L1_TEACHING, G1U02L1_VOCAB } from "./l1";
import { G1U02L2_GOAL, G1U02L2_ITEMS, G1U02L2_TEACHING, G1U02L2_VOCAB } from "./l2";
import { G1U02L3_GOAL, G1U02L3_ITEMS, G1U02L3_TEACHING, G1U02L3_VOCAB } from "./l3";
import { G1U02L4_GOAL, G1U02L4_ITEMS, G1U02L4_TEACHING, G1U02L4_VOCAB } from "./l4";
import { G1U02L5_GOAL, G1U02L5_ITEMS, G1U02L5_TEACHING, G1U02L5_VOCAB } from "./l5";
import { G1U02_QUIZA_ITEMS } from "./quiza";
import { G1U02_QUIZB_ITEMS } from "./quizb";

export const G1U02_META = {
  unitId: "g1u02",
  unitSlug: "g1u02",
  title: "Counting to 100 & Skip Counting",
  outcome: "AB-G1-1N1",
  badge: "Counting to 100",
};

export const G1U02_LESSONS: Lesson[] = [
  { id: "g1u02-1", code: "L1", title: "Counting forward to 100 from any number", outcome: "AB-G1-1N1" },
  { id: "g1u02-2", code: "L2", title: "Counting backward from 20 to 0", outcome: "AB-G1-1N1" },
  { id: "g1u02-3", code: "L3", title: "Skip counting by 10s to 100", outcome: "AB-G1-1N1" },
  { id: "g1u02-4", code: "L4", title: "Skip counting by 5s to 100", outcome: "AB-G1-1N1" },
  { id: "g1u02-5", code: "L5", title: "Skip counting by 2s to 20", outcome: "AB-G1-1N1" },
];

export interface G1U02LessonData {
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

export const G1U02_DATA: Record<string, G1U02LessonData> = {
  "g1u02-1": { goal: G1U02L1_GOAL, vocab: G1U02L1_VOCAB, teaching: G1U02L1_TEACHING, items: G1U02L1_ITEMS },
  "g1u02-2": { goal: G1U02L2_GOAL, vocab: G1U02L2_VOCAB, teaching: G1U02L2_TEACHING, items: G1U02L2_ITEMS },
  "g1u02-3": { goal: G1U02L3_GOAL, vocab: G1U02L3_VOCAB, teaching: G1U02L3_TEACHING, items: G1U02L3_ITEMS },
  "g1u02-4": { goal: G1U02L4_GOAL, vocab: G1U02L4_VOCAB, teaching: G1U02L4_TEACHING, items: G1U02L4_ITEMS },
  "g1u02-5": { goal: G1U02L5_GOAL, vocab: G1U02L5_VOCAB, teaching: G1U02L5_TEACHING, items: G1U02L5_ITEMS },
};

export const G1U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G1U02_QUIZA_ITEMS,
  B: G1U02_QUIZB_ITEMS,
};
