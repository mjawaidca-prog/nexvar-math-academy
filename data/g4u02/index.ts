// Unit G4U02 Addition & Subtraction within 10 000 - lesson registry
// Data transcribed from curriculum/content/G4U02-add-subtract.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G4U02L1_GOAL, G4U02L1_ITEMS, G4U02L1_TEACHING, G4U02L1_VOCAB } from "./l1";
import { G4U02L2_GOAL, G4U02L2_ITEMS, G4U02L2_TEACHING, G4U02L2_VOCAB } from "./l2";
import { G4U02L3_GOAL, G4U02L3_ITEMS, G4U02L3_TEACHING, G4U02L3_VOCAB } from "./l3";
import { G4U02L4_GOAL, G4U02L4_ITEMS, G4U02L4_TEACHING, G4U02L4_VOCAB } from "./l4";
import { G4U02_QUIZA_ITEMS } from "./quiza";
import { G4U02_QUIZB_ITEMS } from "./quizb";

export const G4U02_META = {
  unitId: "g4u02",
  unitSlug: "g4u02",
  title: "Addition & Subtraction within 10 000",
  outcome: "AB-G4-4N2",
  badge: "Addition & Subtraction",
};

export const G4U02_LESSONS: Lesson[] = [
  { id: "g4u02-1", code: "L1", title: "Adding with the standard algorithm (including decimals to hundredths)", outcome: "AB-G4-4N2" },
  { id: "g4u02-2", code: "L2", title: "Subtracting with the standard algorithm (including decimals to hundredths)", outcome: "AB-G4-4N2" },
  { id: "g4u02-3", code: "L3", title: "Estimation: is the answer reasonable?", outcome: "AB-G4-4N2" },
  { id: "g4u02-4", code: "L4", title: "Money problems: addition and subtraction clinic", outcome: "AB-G4-4N2" },
];

export interface G4U02LessonData {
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

export const G4U02_DATA: Record<string, G4U02LessonData> = {
  "g4u02-1": { goal: G4U02L1_GOAL, vocab: G4U02L1_VOCAB, teaching: G4U02L1_TEACHING, items: G4U02L1_ITEMS },
  "g4u02-2": { goal: G4U02L2_GOAL, vocab: G4U02L2_VOCAB, teaching: G4U02L2_TEACHING, items: G4U02L2_ITEMS },
  "g4u02-3": { goal: G4U02L3_GOAL, vocab: G4U02L3_VOCAB, teaching: G4U02L3_TEACHING, items: G4U02L3_ITEMS },
  "g4u02-4": { goal: G4U02L4_GOAL, vocab: G4U02L4_VOCAB, teaching: G4U02L4_TEACHING, items: G4U02L4_ITEMS },
};

export const G4U02_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G4U02_QUIZA_ITEMS,
  B: G4U02_QUIZB_ITEMS,
};
