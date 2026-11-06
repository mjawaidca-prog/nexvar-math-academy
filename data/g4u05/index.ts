// Unit G4U05 Fraction Equivalence - lesson registry
// Data transcribed from curriculum/content/G4U05-fraction-equivalence.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G4U05L1_GOAL, G4U05L1_ITEMS, G4U05L1_TEACHING, G4U05L1_VOCAB } from "./l1";
import { G4U05L2_GOAL, G4U05L2_ITEMS, G4U05L2_TEACHING, G4U05L2_VOCAB } from "./l2";
import { G4U05L3_GOAL, G4U05L3_ITEMS, G4U05L3_TEACHING, G4U05L3_VOCAB } from "./l3";
import { G4U05L4_GOAL, G4U05L4_ITEMS, G4U05L4_TEACHING, G4U05L4_VOCAB } from "./l4";
import { G4U05L5_GOAL, G4U05L5_ITEMS, G4U05L5_TEACHING, G4U05L5_VOCAB } from "./l5";
import { G4U05_QUIZA_ITEMS } from "./quiza";
import { G4U05_QUIZB_ITEMS } from "./quizb";

export const G4U05_META = {
  unitId: "g4u05",
  unitSlug: "g4u05",
  title: "Fraction Equivalence",
  outcome: "AB-G4-4N5",
  badge: "Fractions",
};

export const G4U05_LESSONS: Lesson[] = [
  { id: "g4u05-1", code: "L1", title: "Equivalent fractions: partitioning the whole", outcome: "AB-G4-4N5" },
  { id: "g4u05-2", code: "L2", title: "Simplest form: dividing by a common factor", outcome: "AB-G4-4N5" },
  { id: "g4u05-3", code: "L3", title: "Comparing and ordering fractions", outcome: "AB-G4-4N5" },
  { id: "g4u05-4", code: "L4", title: "Fractions and decimals: denominators of 10 and 100 only", outcome: "AB-G4-4N5" },
  { id: "g4u05-5", code: "L5", title: "Equivalence on the number line: clinic", outcome: "AB-G4-4N5" },
];

export interface G4U05LessonData {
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

export const G4U05_DATA: Record<string, G4U05LessonData> = {
  "g4u05-1": { goal: G4U05L1_GOAL, vocab: G4U05L1_VOCAB, teaching: G4U05L1_TEACHING, items: G4U05L1_ITEMS },
  "g4u05-2": { goal: G4U05L2_GOAL, vocab: G4U05L2_VOCAB, teaching: G4U05L2_TEACHING, items: G4U05L2_ITEMS },
  "g4u05-3": { goal: G4U05L3_GOAL, vocab: G4U05L3_VOCAB, teaching: G4U05L3_TEACHING, items: G4U05L3_ITEMS },
  "g4u05-4": { goal: G4U05L4_GOAL, vocab: G4U05L4_VOCAB, teaching: G4U05L4_TEACHING, items: G4U05L4_ITEMS },
  "g4u05-5": { goal: G4U05L5_GOAL, vocab: G4U05L5_VOCAB, teaching: G4U05L5_TEACHING, items: G4U05L5_ITEMS },
};

export const G4U05_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G4U05_QUIZA_ITEMS,
  B: G4U05_QUIZB_ITEMS,
};
