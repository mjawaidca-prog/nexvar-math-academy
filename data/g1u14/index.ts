// Unit G1U14 Data: Ask, Gather, Show - lesson registry
// Data transcribed from curriculum/content/G1U14-data.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G1U14L1_GOAL, G1U14L1_ITEMS, G1U14L1_TEACHING, G1U14L1_VOCAB } from "./l1";
import { G1U14L2_GOAL, G1U14L2_ITEMS, G1U14L2_TEACHING, G1U14L2_VOCAB } from "./l2";
import { G1U14L3_GOAL, G1U14L3_ITEMS, G1U14L3_TEACHING, G1U14L3_VOCAB } from "./l3";
import { G1U14L4_GOAL, G1U14L4_ITEMS, G1U14L4_TEACHING, G1U14L4_VOCAB } from "./l4";
import { G1U14_QUIZA_ITEMS } from "./quiza";
import { G1U14_QUIZB_ITEMS } from "./quizb";

export const G1U14_META = {
  unitId: "g1u14",
  unitSlug: "g1u14",
  title: "Data: Ask, Gather, Show",
  outcome: "AB-G1-1ST1",
  badge: "Data",
};

export const G1U14_LESSONS: Lesson[] = [
  { id: "g1u14-1", code: "L1", title: "Wonderings: questions data can answer", outcome: "AB-G1-1ST1" },
  { id: "g1u14-2", code: "L2", title: "Gathering answers: our class data", outcome: "AB-G1-1ST1" },
  { id: "g1u14-3", code: "L3", title: "Building a concrete graph together", outcome: "AB-G1-1ST1" },
  { id: "g1u14-4", code: "L4", title: "From a concrete graph to a pictograph", outcome: "AB-G1-1ST1" },
];

export interface G1U14LessonData {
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

export const G1U14_DATA: Record<string, G1U14LessonData> = {
  "g1u14-1": { goal: G1U14L1_GOAL, vocab: G1U14L1_VOCAB, teaching: G1U14L1_TEACHING, items: G1U14L1_ITEMS },
  "g1u14-2": { goal: G1U14L2_GOAL, vocab: G1U14L2_VOCAB, teaching: G1U14L2_TEACHING, items: G1U14L2_ITEMS },
  "g1u14-3": { goal: G1U14L3_GOAL, vocab: G1U14L3_VOCAB, teaching: G1U14L3_TEACHING, items: G1U14L3_ITEMS },
  "g1u14-4": { goal: G1U14L4_GOAL, vocab: G1U14L4_VOCAB, teaching: G1U14L4_TEACHING, items: G1U14L4_ITEMS },
};

export const G1U14_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G1U14_QUIZA_ITEMS,
  B: G1U14_QUIZB_ITEMS,
};
