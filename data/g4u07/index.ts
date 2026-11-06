// Unit G4U07 Algebra: Equality & Equations - lesson registry
// Data transcribed from curriculum/content/G4U07-equality-equations.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G4U07L1_GOAL, G4U07L1_ITEMS, G4U07L1_TEACHING, G4U07L1_VOCAB } from "./l1";
import { G4U07L2_GOAL, G4U07L2_ITEMS, G4U07L2_TEACHING, G4U07L2_VOCAB } from "./l2";
import { G4U07L3_GOAL, G4U07L3_ITEMS, G4U07L3_TEACHING, G4U07L3_VOCAB } from "./l3";
import { G4U07L4_GOAL, G4U07L4_ITEMS, G4U07L4_TEACHING, G4U07L4_VOCAB } from "./l4";
import { G4U07L5_GOAL, G4U07L5_ITEMS, G4U07L5_TEACHING, G4U07L5_VOCAB } from "./l5";
import { G4U07_QUIZA_ITEMS } from "./quiza";
import { G4U07_QUIZB_ITEMS } from "./quizb";

export const G4U07_META = {
  unitId: "g4u07",
  unitSlug: "g4u07",
  title: "Algebra: Equality & Equations",
  outcome: "AB-G4-4A1",
  badge: "Equality & Equations",
};

export const G4U07_LESSONS: Lesson[] = [
  { id: "g4u07-1", code: "L1", title: "Order of Operations: x and / Before + and -", outcome: "AB-G4-4A1" },
  { id: "g4u07-2", code: "L2", title: "Many Expressions, One Number", outcome: "AB-G4-4A1" },
  { id: "g4u07-3", code: "L3", title: "Writing Equations with One Operation", outcome: "AB-G4-4A1" },
  { id: "g4u07-4", code: "L4", title: "Preservation of Equality: The Balance Model", outcome: "AB-G4-4A1" },
  { id: "g4u07-5", code: "L5", title: "Solving One-Operation Equations", outcome: "AB-G4-4A1" },
];

export interface G4U07LessonData {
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

export const G4U07_DATA: Record<string, G4U07LessonData> = {
  "g4u07-1": { goal: G4U07L1_GOAL, vocab: G4U07L1_VOCAB, teaching: G4U07L1_TEACHING, items: G4U07L1_ITEMS },
  "g4u07-2": { goal: G4U07L2_GOAL, vocab: G4U07L2_VOCAB, teaching: G4U07L2_TEACHING, items: G4U07L2_ITEMS },
  "g4u07-3": { goal: G4U07L3_GOAL, vocab: G4U07L3_VOCAB, teaching: G4U07L3_TEACHING, items: G4U07L3_ITEMS },
  "g4u07-4": { goal: G4U07L4_GOAL, vocab: G4U07L4_VOCAB, teaching: G4U07L4_TEACHING, items: G4U07L4_ITEMS },
  "g4u07-5": { goal: G4U07L5_GOAL, vocab: G4U07L5_VOCAB, teaching: G4U07L5_TEACHING, items: G4U07L5_ITEMS },
};

export const G4U07_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G4U07_QUIZA_ITEMS,
  B: G4U07_QUIZB_ITEMS,
};
