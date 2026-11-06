// Unit G4U12 Statistics: Scale & Graphs - lesson registry
// Data transcribed from curriculum/content/G4U12-statistics-scale.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G4U12L1_GOAL, G4U12L1_ITEMS, G4U12L1_TEACHING, G4U12L1_VOCAB } from "./l1";
import { G4U12L2_GOAL, G4U12L2_ITEMS, G4U12L2_TEACHING, G4U12L2_VOCAB } from "./l2";
import { G4U12L3_GOAL, G4U12L3_ITEMS, G4U12L3_TEACHING, G4U12L3_VOCAB } from "./l3";
import { G4U12L4_GOAL, G4U12L4_ITEMS, G4U12L4_TEACHING, G4U12L4_VOCAB } from "./l4";
import { G4U12L5_GOAL, G4U12L5_ITEMS, G4U12L5_TEACHING, G4U12L5_VOCAB } from "./l5";
import { G4U12_QUIZA_ITEMS } from "./quiza";
import { G4U12_QUIZB_ITEMS } from "./quizb";

export const G4U12_META = {
  unitId: "g4u12",
  unitSlug: "g4u12",
  title: "Statistics: Scale & Graphs",
  outcome: "AB-G4-4ST1",
  badge: "Data & Scale",
};

export const G4U12_LESSONS: Lesson[] = [
  { id: "g4u12-1", code: "L1", title: "The Statistical Process: Question, Collect, Represent, Interpret", outcome: "AB-G4-4ST1" },
  { id: "g4u12-2", code: "L2", title: "Many-to-One Correspondence: Choosing a Scale", outcome: "AB-G4-4ST1" },
  { id: "g4u12-3", code: "L3", title: "Choosing and Justifying a Graph: Pictograph, Bar Graph, Dot Plot", outcome: "AB-G4-4ST1" },
  { id: "g4u12-4", code: "L4", title: "Same Data, Different Graphs: What Scale Does to the Story", outcome: "AB-G4-4ST1" },
  { id: "g4u12-5", code: "L5", title: "Interpreting Data: Clinic", outcome: "AB-G4-4ST1" },
];

export interface G4U12LessonData {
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

export const G4U12_DATA: Record<string, G4U12LessonData> = {
  "g4u12-1": { goal: G4U12L1_GOAL, vocab: G4U12L1_VOCAB, teaching: G4U12L1_TEACHING, items: G4U12L1_ITEMS },
  "g4u12-2": { goal: G4U12L2_GOAL, vocab: G4U12L2_VOCAB, teaching: G4U12L2_TEACHING, items: G4U12L2_ITEMS },
  "g4u12-3": { goal: G4U12L3_GOAL, vocab: G4U12L3_VOCAB, teaching: G4U12L3_TEACHING, items: G4U12L3_ITEMS },
  "g4u12-4": { goal: G4U12L4_GOAL, vocab: G4U12L4_VOCAB, teaching: G4U12L4_TEACHING, items: G4U12L4_ITEMS },
  "g4u12-5": { goal: G4U12L5_GOAL, vocab: G4U12L5_VOCAB, teaching: G4U12L5_TEACHING, items: G4U12L5_ITEMS },
};

export const G4U12_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G4U12_QUIZA_ITEMS,
  B: G4U12_QUIZB_ITEMS,
};
