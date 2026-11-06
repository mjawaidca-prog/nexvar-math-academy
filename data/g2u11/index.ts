// Unit G2U11 Data & Graphs - lesson registry
// Data transcribed from curriculum/content/G2U11-data-graphs.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G2U11L1_GOAL, G2U11L1_ITEMS, G2U11L1_TEACHING, G2U11L1_VOCAB } from "./l1";
import { G2U11L2_GOAL, G2U11L2_ITEMS, G2U11L2_TEACHING, G2U11L2_VOCAB } from "./l2";
import { G2U11L3_GOAL, G2U11L3_ITEMS, G2U11L3_TEACHING, G2U11L3_VOCAB } from "./l3";
import { G2U11L4_GOAL, G2U11L4_ITEMS, G2U11L4_TEACHING, G2U11L4_VOCAB } from "./l4";
import { G2U11_QUIZA_ITEMS } from "./quiza";
import { G2U11_QUIZB_ITEMS } from "./quizb";

export const G2U11_META = {
  unitId: "g2u11",
  unitSlug: "g2u11",
  title: "Data & Graphs",
  outcome: "AB-G2-2ST1",
  badge: "Data & Graphs",
};

export const G2U11_LESSONS: Lesson[] = [
  { id: "g2u11-1", code: "L1", title: "Asking questions; collecting first-hand data", outcome: "AB-G2-2ST1" },
  { id: "g2u11-2", code: "L2", title: "Recording data in tables: tally marks, words, and counts", outcome: "AB-G2-2ST1" },
  { id: "g2u11-3", code: "L3", title: "Making pictographs, bar graphs, and dot plots", outcome: "AB-G2-2ST1" },
  { id: "g2u11-4", code: "L4", title: "Reading graphs; comparing graph types: clinic", outcome: "AB-G2-2ST1" },
];

export interface G2U11LessonData {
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

export const G2U11_DATA: Record<string, G2U11LessonData> = {
  "g2u11-1": { goal: G2U11L1_GOAL, vocab: G2U11L1_VOCAB, teaching: G2U11L1_TEACHING, items: G2U11L1_ITEMS },
  "g2u11-2": { goal: G2U11L2_GOAL, vocab: G2U11L2_VOCAB, teaching: G2U11L2_TEACHING, items: G2U11L2_ITEMS },
  "g2u11-3": { goal: G2U11L3_GOAL, vocab: G2U11L3_VOCAB, teaching: G2U11L3_TEACHING, items: G2U11L3_ITEMS },
  "g2u11-4": { goal: G2U11L4_GOAL, vocab: G2U11L4_VOCAB, teaching: G2U11L4_TEACHING, items: G2U11L4_ITEMS },
};

export const G2U11_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G2U11_QUIZA_ITEMS,
  B: G2U11_QUIZB_ITEMS,
};
