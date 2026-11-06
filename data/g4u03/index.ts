// Unit G4U03 Factors, Primes & Composites - lesson registry
// Data transcribed from curriculum/content/G4U03-factors-primes.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G4U03L1_GOAL, G4U03L1_ITEMS, G4U03L1_TEACHING, G4U03L1_VOCAB } from "./l1";
import { G4U03L2_GOAL, G4U03L2_ITEMS, G4U03L2_TEACHING, G4U03L2_VOCAB } from "./l2";
import { G4U03L3_GOAL, G4U03L3_ITEMS, G4U03L3_TEACHING, G4U03L3_VOCAB } from "./l3";
import { G4U03L4_GOAL, G4U03L4_ITEMS, G4U03L4_TEACHING, G4U03L4_VOCAB } from "./l4";
import { G4U03_QUIZA_ITEMS } from "./quiza";
import { G4U03_QUIZB_ITEMS } from "./quizb";

export const G4U03_META = {
  unitId: "g4u03",
  unitSlug: "g4u03",
  title: "Factors, Primes & Composites",
  outcome: "AB-G4-4N3",
  badge: "Primes & Factors",
};

export const G4U03_LESSONS: Lesson[] = [
  { id: "g4u03-1", code: "L1", title: "Factors of a Number within 100", outcome: "AB-G4-4N3" },
  { id: "g4u03-2", code: "L2", title: "Multiples: The First Five Multiples", outcome: "AB-G4-4N3" },
  { id: "g4u03-3", code: "L3", title: "Prime or Composite (0 and 1 are neither)", outcome: "AB-G4-4N3" },
  { id: "g4u03-4", code: "L4", title: "Greatest Common Factor within 100", outcome: "AB-G4-4N3" },
];

export interface G4U03LessonData {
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

export const G4U03_DATA: Record<string, G4U03LessonData> = {
  "g4u03-1": { goal: G4U03L1_GOAL, vocab: G4U03L1_VOCAB, teaching: G4U03L1_TEACHING, items: G4U03L1_ITEMS },
  "g4u03-2": { goal: G4U03L2_GOAL, vocab: G4U03L2_VOCAB, teaching: G4U03L2_TEACHING, items: G4U03L2_ITEMS },
  "g4u03-3": { goal: G4U03L3_GOAL, vocab: G4U03L3_VOCAB, teaching: G4U03L3_TEACHING, items: G4U03L3_ITEMS },
  "g4u03-4": { goal: G4U03L4_GOAL, vocab: G4U03L4_VOCAB, teaching: G4U03L4_TEACHING, items: G4U03L4_ITEMS },
};

export const G4U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G4U03_QUIZA_ITEMS,
  B: G4U03_QUIZB_ITEMS,
};
