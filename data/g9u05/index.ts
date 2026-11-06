// Unit G9U05 Triangles: Congruence & Similarity - lesson registry
// Data transcribed from curriculum/content/G9U05-triangles.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G9U05L1_GOAL, G9U05L1_ITEMS, G9U05L1_TEACHING, G9U05L1_VOCAB } from "./l1";
import { G9U05L2_GOAL, G9U05L2_ITEMS, G9U05L2_TEACHING, G9U05L2_VOCAB } from "./l2";
import { G9U05L3_GOAL, G9U05L3_ITEMS, G9U05L3_TEACHING, G9U05L3_VOCAB } from "./l3";
import { G9U05L4_GOAL, G9U05L4_ITEMS, G9U05L4_TEACHING, G9U05L4_VOCAB } from "./l4";
import { G9U05L5_GOAL, G9U05L5_ITEMS, G9U05L5_TEACHING, G9U05L5_VOCAB } from "./l5";
import { G9U05_QUIZA_ITEMS } from "./quiza";
import { G9U05_QUIZB_ITEMS } from "./quizb";

export const G9U05_META = {
  unitId: "g9u05",
  unitSlug: "g9u05",
  title: "Triangles: Congruence & Similarity",
  outcome: "AB-G9-9G1.1",
  badge: "Triangles",
};

export const G9U05_LESSONS: Lesson[] = [
  { id: "g9u05-1", code: "L1", title: "Congruence criteria: SSS, SAS, ASA", outcome: "AB-G9-9G1.1" },
  { id: "g9u05-2", code: "L2", title: "Congruence statements and corresponding parts", outcome: "AB-G9-9G1.1" },
  { id: "g9u05-3", code: "L3", title: "Similarity criteria: AA, SSS, SAS", outcome: "AB-G9-9G1.1" },
  { id: "g9u05-4", code: "L4", title: "The proportionality theorem and the altitude theorem", outcome: "AB-G9-9G1.1" },
  { id: "g9u05-5", code: "L5", title: "Triangle problems clinic", outcome: "AB-G9-9G1.1" },
];

export interface G9U05LessonData {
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

export const G9U05_DATA: Record<string, G9U05LessonData> = {
  "g9u05-1": { goal: G9U05L1_GOAL, vocab: G9U05L1_VOCAB, teaching: G9U05L1_TEACHING, items: G9U05L1_ITEMS },
  "g9u05-2": { goal: G9U05L2_GOAL, vocab: G9U05L2_VOCAB, teaching: G9U05L2_TEACHING, items: G9U05L2_ITEMS },
  "g9u05-3": { goal: G9U05L3_GOAL, vocab: G9U05L3_VOCAB, teaching: G9U05L3_TEACHING, items: G9U05L3_ITEMS },
  "g9u05-4": { goal: G9U05L4_GOAL, vocab: G9U05L4_VOCAB, teaching: G9U05L4_TEACHING, items: G9U05L4_ITEMS },
  "g9u05-5": { goal: G9U05L5_GOAL, vocab: G9U05L5_VOCAB, teaching: G9U05L5_TEACHING, items: G9U05L5_ITEMS },
};

export const G9U05_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G9U05_QUIZA_ITEMS,
  B: G9U05_QUIZB_ITEMS,
};
