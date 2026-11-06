// Unit G4U06 Percentages - lesson registry
// Data transcribed from curriculum/content/G4U06-percentages.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G4U06L1_GOAL, G4U06L1_ITEMS, G4U06L1_TEACHING, G4U06L1_VOCAB } from "./l1";
import { G4U06L2_GOAL, G4U06L2_ITEMS, G4U06L2_TEACHING, G4U06L2_VOCAB } from "./l2";
import { G4U06L3_GOAL, G4U06L3_ITEMS, G4U06L3_TEACHING, G4U06L3_VOCAB } from "./l3";
import { G4U06_QUIZA_ITEMS } from "./quiza";
import { G4U06_QUIZB_ITEMS } from "./quizb";

export const G4U06_META = {
  unitId: "g4u06",
  unitSlug: "g4u06",
  title: "Percentages",
  outcome: "AB-G4-4N6",
  badge: "Percents",
};

export const G4U06_LESSONS: Lesson[] = [
  { id: "g4u06-1", code: "L1", title: "What a percent means: one percent is one hundredth", outcome: "AB-G4-4N6" },
  { id: "g4u06-2", code: "L2", title: "Fraction, decimal, percent: the same relationship three ways", outcome: "AB-G4-4N6" },
  { id: "g4u06-3", code: "L3", title: "Comparing percentages within 100%", outcome: "AB-G4-4N6" },
];

export interface G4U06LessonData {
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

export const G4U06_DATA: Record<string, G4U06LessonData> = {
  "g4u06-1": { goal: G4U06L1_GOAL, vocab: G4U06L1_VOCAB, teaching: G4U06L1_TEACHING, items: G4U06L1_ITEMS },
  "g4u06-2": { goal: G4U06L2_GOAL, vocab: G4U06L2_VOCAB, teaching: G4U06L2_TEACHING, items: G4U06L2_ITEMS },
  "g4u06-3": { goal: G4U06L3_GOAL, vocab: G4U06L3_VOCAB, teaching: G4U06L3_TEACHING, items: G4U06L3_ITEMS },
};

export const G4U06_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G4U06_QUIZA_ITEMS,
  B: G4U06_QUIZB_ITEMS,
};
