// Unit G4U10 Sequences - lesson registry
// Data transcribed from curriculum/content/G4U10-sequences.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G4U10L1_GOAL, G4U10L1_ITEMS, G4U10L1_TEACHING, G4U10L1_VOCAB } from "./l1";
import { G4U10L2_GOAL, G4U10L2_ITEMS, G4U10L2_TEACHING, G4U10L2_VOCAB } from "./l2";
import { G4U10L3_GOAL, G4U10L3_ITEMS, G4U10L3_TEACHING, G4U10L3_VOCAB } from "./l3";
import { G4U10L4_GOAL, G4U10L4_ITEMS, G4U10L4_TEACHING, G4U10L4_VOCAB } from "./l4";
import { G4U10_QUIZA_ITEMS } from "./quiza";
import { G4U10_QUIZB_ITEMS } from "./quizb";

export const G4U10_META = {
  unitId: "g4u10",
  unitSlug: "g4u10",
  title: "Sequences",
  outcome: "AB-G4-4P1",
  badge: "Sequences",
};

export const G4U10_LESSONS: Lesson[] = [
  { id: "g4u10-1", code: "L1", title: "Arithmetic Sequences: Initial Term and Constant Change (First Five Terms)", outcome: "AB-G4-4P1" },
  { id: "g4u10-2", code: "L2", title: "Geometric Sequences: Constant Multiplicative Change", outcome: "AB-G4-4P1" },
  { id: "g4u10-3", code: "L3", title: "Special Sequences: Fibonacci, Triangular Numbers, Square Numbers", outcome: "AB-G4-4P1" },
  { id: "g4u10-4", code: "L4", title: "Create and Explain Sequences: Clinic", outcome: "AB-G4-4P1" },
];

export interface G4U10LessonData {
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

export const G4U10_DATA: Record<string, G4U10LessonData> = {
  "g4u10-1": { goal: G4U10L1_GOAL, vocab: G4U10L1_VOCAB, teaching: G4U10L1_TEACHING, items: G4U10L1_ITEMS },
  "g4u10-2": { goal: G4U10L2_GOAL, vocab: G4U10L2_VOCAB, teaching: G4U10L2_TEACHING, items: G4U10L2_ITEMS },
  "g4u10-3": { goal: G4U10L3_GOAL, vocab: G4U10L3_VOCAB, teaching: G4U10L3_TEACHING, items: G4U10L3_ITEMS },
  "g4u10-4": { goal: G4U10L4_GOAL, vocab: G4U10L4_VOCAB, teaching: G4U10L4_TEACHING, items: G4U10L4_ITEMS },
};

export const G4U10_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G4U10_QUIZA_ITEMS,
  B: G4U10_QUIZB_ITEMS,
};
