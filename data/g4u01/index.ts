// Unit G4U01 Place Value & Decimals - lesson registry
// Data transcribed from curriculum/content/G4U01-place-value-decimals.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G4U01L1_GOAL, G4U01L1_ITEMS, G4U01L1_TEACHING, G4U01L1_VOCAB } from "./l1";
import { G4U01L2_GOAL, G4U01L2_ITEMS, G4U01L2_TEACHING, G4U01L2_VOCAB } from "./l2";
import { G4U01L3_GOAL, G4U01L3_ITEMS, G4U01L3_TEACHING, G4U01L3_VOCAB } from "./l3";
import { G4U01L4_GOAL, G4U01L4_ITEMS, G4U01L4_TEACHING, G4U01L4_VOCAB } from "./l4";
import { G4U01L5_GOAL, G4U01L5_ITEMS, G4U01L5_TEACHING, G4U01L5_VOCAB } from "./l5";
import { G4U01_QUIZA_ITEMS } from "./quiza";
import { G4U01_QUIZB_ITEMS } from "./quizb";

export const G4U01_META = {
  unitId: "g4u01",
  unitSlug: "g4u01",
  title: "Place Value & Decimals",
  outcome: "AB-G4-4N1",
  badge: "Place Value",
};

export const G4U01_LESSONS: Lesson[] = [
  { id: "g4u01-1", code: "L1", title: "Place value: whole numbers to 1 000 000, tenths and hundredths", outcome: "AB-G4-4N1" },
  { id: "g4u01-2", code: "L2", title: "The value of each digit; composing numbers many ways", outcome: "AB-G4-4N1" },
  { id: "g4u01-3", code: "L3", title: "Comparing and ordering numbers, including decimals (<, >, =)", outcome: "AB-G4-4N1" },
  { id: "g4u01-4", code: "L4", title: "Rounding to various places, including tenths", outcome: "AB-G4-4N1" },
  { id: "g4u01-5", code: "L5", title: "Money: cents as dollars in decimal notation", outcome: "AB-G4-4N1" },
];

export interface G4U01LessonData {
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

export const G4U01_DATA: Record<string, G4U01LessonData> = {
  "g4u01-1": { goal: G4U01L1_GOAL, vocab: G4U01L1_VOCAB, teaching: G4U01L1_TEACHING, items: G4U01L1_ITEMS },
  "g4u01-2": { goal: G4U01L2_GOAL, vocab: G4U01L2_VOCAB, teaching: G4U01L2_TEACHING, items: G4U01L2_ITEMS },
  "g4u01-3": { goal: G4U01L3_GOAL, vocab: G4U01L3_VOCAB, teaching: G4U01L3_TEACHING, items: G4U01L3_ITEMS },
  "g4u01-4": { goal: G4U01L4_GOAL, vocab: G4U01L4_VOCAB, teaching: G4U01L4_TEACHING, items: G4U01L4_ITEMS },
  "g4u01-5": { goal: G4U01L5_GOAL, vocab: G4U01L5_VOCAB, teaching: G4U01L5_TEACHING, items: G4U01L5_ITEMS },
};

export const G4U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G4U01_QUIZA_ITEMS,
  B: G4U01_QUIZB_ITEMS,
};
