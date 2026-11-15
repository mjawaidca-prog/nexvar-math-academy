// Unit USG7U01 Sampling, Inference & Comparing Populations - lesson registry
// US-only unit (CCSS Grade 7 statistics strand 7.SP.A / 7.SP.B - zero coverage
// in the existing catalogue; see us-expansion/US-EXPANSION-PLAN.md and
// work/band3-notes.md). Probability (7.SP.C) is NOT in this unit: it is already
// covered by g7u10-1..4 (class A) and g8u12-1..4 (class B to 7.SP.C.8).

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { USG7U01L1_GOAL, USG7U01L1_ITEMS, USG7U01L1_TEACHING, USG7U01L1_VOCAB } from "./l1";
import { USG7U01L2_GOAL, USG7U01L2_ITEMS, USG7U01L2_TEACHING, USG7U01L2_VOCAB } from "./l2";
import { USG7U01L3_GOAL, USG7U01L3_ITEMS, USG7U01L3_TEACHING, USG7U01L3_VOCAB } from "./l3";
import { USG7U01L4_GOAL, USG7U01L4_ITEMS, USG7U01L4_TEACHING, USG7U01L4_VOCAB } from "./l4";
import { USG7U01_QUIZA_ITEMS } from "./quiza";
import { USG7U01_QUIZB_ITEMS } from "./quizb";

export const USG7U01_META = {
  unitId: "usg7u01",
  unitSlug: "usg7u01",
  title: "Sampling, Inference & Comparing Populations",
  outcome: "US-7-SAMPLING-INFERENCE",
  badge: "Sampling & Inference",
};

export const USG7U01_LESSONS: Lesson[] = [
  { id: "usg7u01-1", code: "L1", title: "Populations, samples and representative samples", outcome: "7.SP.A.1" },
  { id: "usg7u01-2", code: "L2", title: "Using a random sample to make inferences", outcome: "7.SP.A.2" },
  { id: "usg7u01-3", code: "L3", title: "Comparing two distributions: centers, MAD and overlap", outcome: "7.SP.B.3" },
  { id: "usg7u01-4", code: "L4", title: "Comparing two populations from random samples", outcome: "7.SP.B.4" },
];

export interface USG7U01LessonData {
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

export const USG7U01_DATA: Record<string, USG7U01LessonData> = {
  "usg7u01-1": { goal: USG7U01L1_GOAL, vocab: USG7U01L1_VOCAB, teaching: USG7U01L1_TEACHING, items: USG7U01L1_ITEMS },
  "usg7u01-2": { goal: USG7U01L2_GOAL, vocab: USG7U01L2_VOCAB, teaching: USG7U01L2_TEACHING, items: USG7U01L2_ITEMS },
  "usg7u01-3": { goal: USG7U01L3_GOAL, vocab: USG7U01L3_VOCAB, teaching: USG7U01L3_TEACHING, items: USG7U01L3_ITEMS },
  "usg7u01-4": { goal: USG7U01L4_GOAL, vocab: USG7U01L4_VOCAB, teaching: USG7U01L4_TEACHING, items: USG7U01L4_ITEMS },
};

export const USG7U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: USG7U01_QUIZA_ITEMS,
  B: USG7U01_QUIZB_ITEMS,
};
