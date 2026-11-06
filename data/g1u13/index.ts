// Unit G1U13 Time & Cycles - lesson registry
// Data transcribed from curriculum/content/G1U13-time-cycles.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G1U13L1_GOAL, G1U13L1_ITEMS, G1U13L1_TEACHING, G1U13L1_VOCAB } from "./l1";
import { G1U13L2_GOAL, G1U13L2_ITEMS, G1U13L2_TEACHING, G1U13L2_VOCAB } from "./l2";
import { G1U13L3_GOAL, G1U13L3_ITEMS, G1U13L3_TEACHING, G1U13L3_VOCAB } from "./l3";
import { G1U13_QUIZA_ITEMS } from "./quiza";
import { G1U13_QUIZB_ITEMS } from "./quizb";

export const G1U13_META = {
  unitId: "g1u13",
  unitSlug: "g1u13",
  title: "Time & Cycles",
  outcome: "AB-G1-1T1",
  badge: "Time & Seasons",
};

export const G1U13_LESSONS: Lesson[] = [
  { id: "g1u13-1", code: "L1", title: "Cycles in my day: daily routines", outcome: "AB-G1-1T1" },
  { id: "g1u13-2", code: "L2", title: "Seasons: a cycle of change (incl. First Nations, Métis, or Inuit practices)", outcome: "AB-G1-1T1" },
  { id: "g1u13-3", code: "L3", title: "Calendar cycles: days of the week and months of the year", outcome: "AB-G1-1T1" },
];

export interface G1U13LessonData {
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

export const G1U13_DATA: Record<string, G1U13LessonData> = {
  "g1u13-1": { goal: G1U13L1_GOAL, vocab: G1U13L1_VOCAB, teaching: G1U13L1_TEACHING, items: G1U13L1_ITEMS },
  "g1u13-2": { goal: G1U13L2_GOAL, vocab: G1U13L2_VOCAB, teaching: G1U13L2_TEACHING, items: G1U13L2_ITEMS },
  "g1u13-3": { goal: G1U13L3_GOAL, vocab: G1U13L3_VOCAB, teaching: G1U13L3_TEACHING, items: G1U13L3_ITEMS },
};

export const G1U13_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G1U13_QUIZA_ITEMS,
  B: G1U13_QUIZB_ITEMS,
};
