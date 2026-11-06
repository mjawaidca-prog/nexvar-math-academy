// Unit G5U10 Coordinate Geometry: Location on a Grid - lesson registry
// Data transcribed from curriculum/content/G5U10-coordinate-geometry.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G5U10L1_GOAL, G5U10L1_ITEMS, G5U10L1_TEACHING, G5U10L1_VOCAB } from "./l1";
import { G5U10L2_GOAL, G5U10L2_ITEMS, G5U10L2_TEACHING, G5U10L2_VOCAB } from "./l2";
import { G5U10L3_GOAL, G5U10L3_ITEMS, G5U10L3_TEACHING, G5U10L3_VOCAB } from "./l3";
import { G5U10L4_GOAL, G5U10L4_ITEMS, G5U10L4_TEACHING, G5U10L4_VOCAB } from "./l4";
import { G5U10_QUIZA_ITEMS } from "./quiza";
import { G5U10_QUIZB_ITEMS } from "./quizb";

export const G5U10_META = {
  unitId: "g5u10",
  unitSlug: "g5u10",
  title: "Coordinate Geometry: Location on a Grid",
  outcome: "AB-G5-5CG1",
  badge: "Coordinate Grids",
};

export const G5U10_LESSONS: Lesson[] = [
  { id: "g5u10-1", code: "L1", title: "The Coordinate Grid: Axes, Origin, Ordered Pairs", outcome: "AB-G5-5CG1" },
  { id: "g5u10-2", code: "L2", title: "Plotting Points in the First Quadrant", outcome: "AB-G5-5CG1" },
  { id: "g5u10-3", code: "L3", title: "Reading Coordinates; Describing Locations", outcome: "AB-G5-5CG1" },
  { id: "g5u10-4", code: "L4", title: "Grids in Context: Maps and Games Clinic", outcome: "AB-G5-5CG1" },
];

export interface G5U10LessonData {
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

export const G5U10_DATA: Record<string, G5U10LessonData> = {
  "g5u10-1": { goal: G5U10L1_GOAL, vocab: G5U10L1_VOCAB, teaching: G5U10L1_TEACHING, items: G5U10L1_ITEMS },
  "g5u10-2": { goal: G5U10L2_GOAL, vocab: G5U10L2_VOCAB, teaching: G5U10L2_TEACHING, items: G5U10L2_ITEMS },
  "g5u10-3": { goal: G5U10L3_GOAL, vocab: G5U10L3_VOCAB, teaching: G5U10L3_TEACHING, items: G5U10L3_ITEMS },
  "g5u10-4": { goal: G5U10L4_GOAL, vocab: G5U10L4_VOCAB, teaching: G5U10L4_TEACHING, items: G5U10L4_ITEMS },
};

export const G5U10_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G5U10_QUIZA_ITEMS,
  B: G5U10_QUIZB_ITEMS,
};
