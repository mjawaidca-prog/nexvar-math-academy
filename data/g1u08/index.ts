// Unit G1U08 One-Half - lesson registry
// Data transcribed from curriculum/content/G1U08-one-half.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G1U08L1_GOAL, G1U08L1_ITEMS, G1U08L1_TEACHING, G1U08L1_VOCAB } from "./l1";
import { G1U08L2_GOAL, G1U08L2_ITEMS, G1U08L2_TEACHING, G1U08L2_VOCAB } from "./l2";
import { G1U08L3_GOAL, G1U08L3_ITEMS, G1U08L3_TEACHING, G1U08L3_VOCAB } from "./l3";
import { G1U08_QUIZA_ITEMS } from "./quiza";
import { G1U08_QUIZB_ITEMS } from "./quizb";

export const G1U08_META = {
  unitId: "g1u08",
  unitSlug: "g1u08",
  title: "One-Half",
  outcome: "AB-G1-1N3",
  badge: "Halves",
};

export const G1U08_LESSONS: Lesson[] = [
  { id: "g1u08-1", code: "L1", title: "One-half of a set: two equal groups (sets to 10)", outcome: "AB-G1-1N3" },
  { id: "g1u08-2", code: "L2", title: "One-half of a shape: two equal pieces", outcome: "AB-G1-1N3" },
  { id: "g1u08-3", code: "L3", title: "Fair halves: checking that both halves are the same size", outcome: "AB-G1-1N3" },
];

export interface G1U08LessonData {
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

export const G1U08_DATA: Record<string, G1U08LessonData> = {
  "g1u08-1": { goal: G1U08L1_GOAL, vocab: G1U08L1_VOCAB, teaching: G1U08L1_TEACHING, items: G1U08L1_ITEMS },
  "g1u08-2": { goal: G1U08L2_GOAL, vocab: G1U08L2_VOCAB, teaching: G1U08L2_TEACHING, items: G1U08L2_ITEMS },
  "g1u08-3": { goal: G1U08L3_GOAL, vocab: G1U08L3_VOCAB, teaching: G1U08L3_TEACHING, items: G1U08L3_ITEMS },
};

export const G1U08_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G1U08_QUIZA_ITEMS,
  B: G1U08_QUIZB_ITEMS,
};
