// Unit G4U04 Multiplication & Division within 10 000 - lesson registry
// Data transcribed from curriculum/content/G4U04-multiply-divide.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G4U04L1_GOAL, G4U04L1_ITEMS, G4U04L1_TEACHING, G4U04L1_VOCAB } from "./l1";
import { G4U04L2_GOAL, G4U04L2_ITEMS, G4U04L2_TEACHING, G4U04L2_VOCAB } from "./l2";
import { G4U04L3_GOAL, G4U04L3_ITEMS, G4U04L3_TEACHING, G4U04L3_VOCAB } from "./l3";
import { G4U04L4_GOAL, G4U04L4_ITEMS, G4U04L4_TEACHING, G4U04L4_VOCAB } from "./l4";
import { G4U04L5_GOAL, G4U04L5_ITEMS, G4U04L5_TEACHING, G4U04L5_VOCAB } from "./l5";
import { G4U04L6_GOAL, G4U04L6_ITEMS, G4U04L6_TEACHING, G4U04L6_VOCAB } from "./l6";
import { G4U04_QUIZA_ITEMS } from "./quiza";
import { G4U04_QUIZB_ITEMS } from "./quizb";

export const G4U04_META = {
  unitId: "g4u04",
  unitSlug: "g4u04",
  title: "Multiplication & Division within 10 000",
  outcome: "AB-G4-4N4",
  badge: "Multiplication & Division",
};

export const G4U04_LESSONS: Lesson[] = [
  { id: "g4u04-1", code: "L1", title: "Number Facts to 12; Patterns in Multiplying/Dividing by 10, 100, 1000", outcome: "AB-G4-4N4" },
  { id: "g4u04-2", code: "L2", title: "Multiplying 3-Digit by 1-Digit: Personal Strategies", outcome: "AB-G4-4N4" },
  { id: "g4u04-3", code: "L3", title: "Multiplying 3-Digit by 1-Digit: Standard Algorithm", outcome: "AB-G4-4N4" },
  { id: "g4u04-4", code: "L4", title: "Dividing 3-Digit by 1-Digit: Quotients with and without Remainders", outcome: "AB-G4-4N4" },
  { id: "g4u04-5", code: "L5", title: "Estimating Products and Quotients", outcome: "AB-G4-4N4" },
  { id: "g4u04-6", code: "L6", title: "Multiplication and Division Problem-Solving Clinic", outcome: "AB-G4-4N4" },
];

export interface G4U04LessonData {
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

export const G4U04_DATA: Record<string, G4U04LessonData> = {
  "g4u04-1": { goal: G4U04L1_GOAL, vocab: G4U04L1_VOCAB, teaching: G4U04L1_TEACHING, items: G4U04L1_ITEMS },
  "g4u04-2": { goal: G4U04L2_GOAL, vocab: G4U04L2_VOCAB, teaching: G4U04L2_TEACHING, items: G4U04L2_ITEMS },
  "g4u04-3": { goal: G4U04L3_GOAL, vocab: G4U04L3_VOCAB, teaching: G4U04L3_TEACHING, items: G4U04L3_ITEMS },
  "g4u04-4": { goal: G4U04L4_GOAL, vocab: G4U04L4_VOCAB, teaching: G4U04L4_TEACHING, items: G4U04L4_ITEMS },
  "g4u04-5": { goal: G4U04L5_GOAL, vocab: G4U04L5_VOCAB, teaching: G4U04L5_TEACHING, items: G4U04L5_ITEMS },
  "g4u04-6": { goal: G4U04L6_GOAL, vocab: G4U04L6_VOCAB, teaching: G4U04L6_TEACHING, items: G4U04L6_ITEMS },
};

export const G4U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G4U04_QUIZA_ITEMS,
  B: G4U04_QUIZB_ITEMS,
};
