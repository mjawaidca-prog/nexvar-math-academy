// Unit G1U09 2-D Shapes - lesson registry
// Data transcribed from curriculum/content/G1U09-2d-shapes.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G1U09L1_GOAL, G1U09L1_ITEMS, G1U09L1_TEACHING, G1U09L1_VOCAB } from "./l1";
import { G1U09L2_GOAL, G1U09L2_ITEMS, G1U09L2_TEACHING, G1U09L2_VOCAB } from "./l2";
import { G1U09L3_GOAL, G1U09L3_ITEMS, G1U09L3_TEACHING, G1U09L3_VOCAB } from "./l3";
import { G1U09L4_GOAL, G1U09L4_ITEMS, G1U09L4_TEACHING, G1U09L4_VOCAB } from "./l4";
import { G1U09_QUIZA_ITEMS } from "./quiza";
import { G1U09_QUIZB_ITEMS } from "./quizb";

export const G1U09_META = {
  unitId: "g1u09",
  unitSlug: "g1u09",
  title: "2-D Shapes",
  outcome: "AB-G1-1G1",
  badge: "2-D Shapes",
};

export const G1U09_LESSONS: Lesson[] = [
  { id: "g1u09-1", code: "L1", title: "Squares, circles, rectangles and triangles", outcome: "AB-G1-1G1" },
  { id: "g1u09-2", code: "L2", title: "Sorting 2-D shapes by one rule", outcome: "AB-G1-1G1" },
  { id: "g1u09-3", code: "L3", title: "Building new shapes: composing and decomposing", outcome: "AB-G1-1G1" },
  { id: "g1u09-4", code: "L4", title: "Shapes hiding inside shapes", outcome: "AB-G1-1G1" },
];

export interface G1U09LessonData {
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

export const G1U09_DATA: Record<string, G1U09LessonData> = {
  "g1u09-1": { goal: G1U09L1_GOAL, vocab: G1U09L1_VOCAB, teaching: G1U09L1_TEACHING, items: G1U09L1_ITEMS },
  "g1u09-2": { goal: G1U09L2_GOAL, vocab: G1U09L2_VOCAB, teaching: G1U09L2_TEACHING, items: G1U09L2_ITEMS },
  "g1u09-3": { goal: G1U09L3_GOAL, vocab: G1U09L3_VOCAB, teaching: G1U09L3_TEACHING, items: G1U09L3_ITEMS },
  "g1u09-4": { goal: G1U09L4_GOAL, vocab: G1U09L4_VOCAB, teaching: G1U09L4_TEACHING, items: G1U09L4_ITEMS },
};

export const G1U09_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G1U09_QUIZA_ITEMS,
  B: G1U09_QUIZB_ITEMS,
};
