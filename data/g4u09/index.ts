// Unit G4U09 Area & Angles - lesson registry
// Data transcribed from curriculum/content/G4U09-area-angles.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G4U09L1_GOAL, G4U09L1_ITEMS, G4U09L1_TEACHING, G4U09L1_VOCAB } from "./l1";
import { G4U09L2_GOAL, G4U09L2_ITEMS, G4U09L2_TEACHING, G4U09L2_VOCAB } from "./l2";
import { G4U09L3_GOAL, G4U09L3_ITEMS, G4U09L3_TEACHING, G4U09L3_VOCAB } from "./l3";
import { G4U09L4_GOAL, G4U09L4_ITEMS, G4U09L4_TEACHING, G4U09L4_VOCAB } from "./l4";
import { G4U09L5_GOAL, G4U09L5_ITEMS, G4U09L5_TEACHING, G4U09L5_VOCAB } from "./l5";
import { G4U09L6_GOAL, G4U09L6_ITEMS, G4U09L6_TEACHING, G4U09L6_VOCAB } from "./l6";
import { G4U09_QUIZA_ITEMS } from "./quiza";
import { G4U09_QUIZB_ITEMS } from "./quizb";

export const G4U09_META = {
  unitId: "g4u09",
  unitSlug: "g4u09",
  title: "Area & Angles",
  outcome: "AB-G4-4M1/4M2",
  badge: "Area & Angles",
};

export const G4U09_LESSONS: Lesson[] = [
  { id: "g4u09-1", code: "L1", title: "Area by Tiling: Units Without Gaps or Overlaps", outcome: "AB-G4-4M1" },
  { id: "g4u09-2", code: "L2", title: "Area of a Rectangle: Side × Side (Arrays)", outcome: "AB-G4-4M1" },
  { id: "g4u09-3", code: "L3", title: "Estimating Area: A Square-Centimetre Referent; Rearranging Keeps the Area", outcome: "AB-G4-4M1" },
  { id: "g4u09-4", code: "L4", title: "Angles: Degrees and the Four Classes", outcome: "AB-G4-4M2" },
  { id: "g4u09-5", code: "L5", title: "Measuring Angles with a Protractor (Described Readings)", outcome: "AB-G4-4M2" },
  { id: "g4u09-6", code: "L6", title: "Angle Benchmarks: 45°, 90°, 180°, 270°, 360° as Fractions of a Circle", outcome: "AB-G4-4M2" },
];

export interface G4U09LessonData {
  goal: string;
  vocab: { term: string; def: string }[];
  teaching: {
    workedExample: string;
    selfExplanation: { prompt: string; choices: string[]; answer: string };
    paired: string;
    faded: string;
    visuals?: { workedExample?: VisualSpec; paired?: VisualSpec };
  };
  items: PracticeItem[];
}

export const G4U09_DATA: Record<string, G4U09LessonData> = {
  "g4u09-1": { goal: G4U09L1_GOAL, vocab: G4U09L1_VOCAB, teaching: G4U09L1_TEACHING, items: G4U09L1_ITEMS },
  "g4u09-2": { goal: G4U09L2_GOAL, vocab: G4U09L2_VOCAB, teaching: G4U09L2_TEACHING, items: G4U09L2_ITEMS },
  "g4u09-3": { goal: G4U09L3_GOAL, vocab: G4U09L3_VOCAB, teaching: G4U09L3_TEACHING, items: G4U09L3_ITEMS },
  "g4u09-4": { goal: G4U09L4_GOAL, vocab: G4U09L4_VOCAB, teaching: G4U09L4_TEACHING, items: G4U09L4_ITEMS },
  "g4u09-5": { goal: G4U09L5_GOAL, vocab: G4U09L5_VOCAB, teaching: G4U09L5_TEACHING, items: G4U09L5_ITEMS },
  "g4u09-6": { goal: G4U09L6_GOAL, vocab: G4U09L6_VOCAB, teaching: G4U09L6_TEACHING, items: G4U09L6_ITEMS },
};

export const G4U09_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G4U09_QUIZA_ITEMS,
  B: G4U09_QUIZB_ITEMS,
};
