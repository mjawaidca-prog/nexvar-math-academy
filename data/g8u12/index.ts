// Unit G8U12 Probability: Independent & Dependent Events - lesson registry
// Data transcribed from curriculum/content/G8U12-probability-events.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G8U12L1_GOAL, G8U12L1_ITEMS, G8U12L1_TEACHING, G8U12L1_VOCAB } from "./l1";
import { G8U12L2_GOAL, G8U12L2_ITEMS, G8U12L2_TEACHING, G8U12L2_VOCAB } from "./l2";
import { G8U12L3_GOAL, G8U12L3_ITEMS, G8U12L3_TEACHING, G8U12L3_VOCAB } from "./l3";
import { G8U12L4_GOAL, G8U12L4_ITEMS, G8U12L4_TEACHING, G8U12L4_VOCAB } from "./l4";
import { G8U12_QUIZA_ITEMS } from "./quiza";
import { G8U12_QUIZB_ITEMS } from "./quizb";

export const G8U12_META = {
  unitId: "g8u12",
  unitSlug: "g8u12",
  title: "Probability: Independent & Dependent Events",
  outcome: "AB-G8-8PR1",
  badge: "Independent & Dependent",
};

export const G8U12_LESSONS: Lesson[] = [
  { id: "g8u12-1", code: "L1", title: "Sample Spaces and Set Notation", outcome: "AB-G8-8PR1" },
  { id: "g8u12-2", code: "L2", title: "Independent Events: Modelling the Sample Space", outcome: "AB-G8-8PR1" },
  { id: "g8u12-3", code: "L3", title: "Dependent Events: Two Events Without Replacement", outcome: "AB-G8-8PR1" },
  { id: "g8u12-4", code: "L4", title: "Probability Clinic", outcome: "AB-G8-8PR1" },
];

export interface G8U12LessonData {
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

export const G8U12_DATA: Record<string, G8U12LessonData> = {
  "g8u12-1": { goal: G8U12L1_GOAL, vocab: G8U12L1_VOCAB, teaching: G8U12L1_TEACHING, items: G8U12L1_ITEMS },
  "g8u12-2": { goal: G8U12L2_GOAL, vocab: G8U12L2_VOCAB, teaching: G8U12L2_TEACHING, items: G8U12L2_ITEMS },
  "g8u12-3": { goal: G8U12L3_GOAL, vocab: G8U12L3_VOCAB, teaching: G8U12L3_TEACHING, items: G8U12L3_ITEMS },
  "g8u12-4": { goal: G8U12L4_GOAL, vocab: G8U12L4_VOCAB, teaching: G8U12L4_TEACHING, items: G8U12L4_ITEMS },
};

export const G8U12_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G8U12_QUIZA_ITEMS,
  B: G8U12_QUIZB_ITEMS,
};
