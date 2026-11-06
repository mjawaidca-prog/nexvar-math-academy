// Unit G1U10 3-D Objects & Symmetry - lesson registry
// Data transcribed from curriculum/content/G1U10-3d-objects-symmetry.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G1U10L1_GOAL, G1U10L1_ITEMS, G1U10L1_TEACHING, G1U10L1_VOCAB } from "./l1";
import { G1U10L2_GOAL, G1U10L2_ITEMS, G1U10L2_TEACHING, G1U10L2_VOCAB } from "./l2";
import { G1U10L3_GOAL, G1U10L3_ITEMS, G1U10L3_TEACHING, G1U10L3_VOCAB } from "./l3";
import { G1U10L4_GOAL, G1U10L4_ITEMS, G1U10L4_TEACHING, G1U10L4_VOCAB } from "./l4";
import { G1U10_QUIZA_ITEMS } from "./quiza";
import { G1U10_QUIZB_ITEMS } from "./quizb";

export const G1U10_META = {
  unitId: "g1u10",
  unitSlug: "g1u10",
  title: "3-D Objects & Symmetry",
  outcome: "AB-G1-1G1",
  badge: "3-D Objects & Symmetry",
};

export const G1U10_LESSONS: Lesson[] = [
  { id: "g1u10-1", code: "L1", title: "Cubes, spheres and cylinders", outcome: "AB-G1-1G1" },
  { id: "g1u10-2", code: "L2", title: "Prisms, pyramids and cones", outcome: "AB-G1-1G1" },
  { id: "g1u10-3", code: "L3", title: "Sorting 3-D objects by one rule", outcome: "AB-G1-1G1" },
  { id: "g1u10-4", code: "L4", title: "Matching halves: symmetry in shapes", outcome: "AB-G1-1G1" },
];

export interface G1U10LessonData {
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

export const G1U10_DATA: Record<string, G1U10LessonData> = {
  "g1u10-1": { goal: G1U10L1_GOAL, vocab: G1U10L1_VOCAB, teaching: G1U10L1_TEACHING, items: G1U10L1_ITEMS },
  "g1u10-2": { goal: G1U10L2_GOAL, vocab: G1U10L2_VOCAB, teaching: G1U10L2_TEACHING, items: G1U10L2_ITEMS },
  "g1u10-3": { goal: G1U10L3_GOAL, vocab: G1U10L3_VOCAB, teaching: G1U10L3_TEACHING, items: G1U10L3_ITEMS },
  "g1u10-4": { goal: G1U10L4_GOAL, vocab: G1U10L4_VOCAB, teaching: G1U10L4_TEACHING, items: G1U10L4_ITEMS },
};

export const G1U10_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G1U10_QUIZA_ITEMS,
  B: G1U10_QUIZB_ITEMS,
};
