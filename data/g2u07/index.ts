// Unit G2U07 Shapes & Attributes - lesson registry
// Data transcribed from curriculum/content/G2U07-shapes-attributes.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G2U07L1_GOAL, G2U07L1_ITEMS, G2U07L1_TEACHING, G2U07L1_VOCAB } from "./l1";
import { G2U07L2_GOAL, G2U07L2_ITEMS, G2U07L2_TEACHING, G2U07L2_VOCAB } from "./l2";
import { G2U07L3_GOAL, G2U07L3_ITEMS, G2U07L3_TEACHING, G2U07L3_VOCAB } from "./l3";
import { G2U07L4_GOAL, G2U07L4_ITEMS, G2U07L4_TEACHING, G2U07L4_VOCAB } from "./l4";
import { G2U07L5_GOAL, G2U07L5_ITEMS, G2U07L5_TEACHING, G2U07L5_VOCAB } from "./l5";
import { G2U07_QUIZA_ITEMS } from "./quiza";
import { G2U07_QUIZB_ITEMS } from "./quizb";

export const G2U07_META = {
  unitId: "g2u07",
  unitSlug: "g2u07",
  title: "Shapes & Attributes",
  outcome: "AB-MAT2-2G1",
  badge: "Shapes",
};

export const G2U07_LESSONS: Lesson[] = [
  { id: "g2u07-1", code: "L1", title: "Sides, vertices, faces, and surfaces", outcome: "AB-MAT2-2G1" },
  { id: "g2u07-2", code: "L2", title: "Sorting shapes by two attributes", outcome: "AB-MAT2-2G1" },
  { id: "g2u07-3", code: "L3", title: "The faces of 3D shapes are 2D shapes", outcome: "AB-MAT2-2G1" },
  { id: "g2u07-4", code: "L4", title: "Building with shapes; creating from instructions", outcome: "AB-MAT2-2G1" },
  { id: "g2u07-5", code: "L5", title: "Slides, turns, and flips", outcome: "AB-MAT2-2G1" },
];

export interface G2U07LessonData {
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

export const G2U07_DATA: Record<string, G2U07LessonData> = {
  "g2u07-1": { goal: G2U07L1_GOAL, vocab: G2U07L1_VOCAB, teaching: G2U07L1_TEACHING, items: G2U07L1_ITEMS },
  "g2u07-2": { goal: G2U07L2_GOAL, vocab: G2U07L2_VOCAB, teaching: G2U07L2_TEACHING, items: G2U07L2_ITEMS },
  "g2u07-3": { goal: G2U07L3_GOAL, vocab: G2U07L3_VOCAB, teaching: G2U07L3_TEACHING, items: G2U07L3_ITEMS },
  "g2u07-4": { goal: G2U07L4_GOAL, vocab: G2U07L4_VOCAB, teaching: G2U07L4_TEACHING, items: G2U07L4_ITEMS },
  "g2u07-5": { goal: G2U07L5_GOAL, vocab: G2U07L5_VOCAB, teaching: G2U07L5_TEACHING, items: G2U07L5_ITEMS },
};

export const G2U07_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G2U07_QUIZA_ITEMS,
  B: G2U07_QUIZB_ITEMS,
};
