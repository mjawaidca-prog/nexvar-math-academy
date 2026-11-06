// Unit G4U08 Geometry: Properties of Shapes - lesson registry
// Data transcribed from curriculum/content/G4U08-shape-properties.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G4U08L1_GOAL, G4U08L1_ITEMS, G4U08L1_TEACHING, G4U08L1_VOCAB } from "./l1";
import { G4U08L2_GOAL, G4U08L2_ITEMS, G4U08L2_TEACHING, G4U08L2_VOCAB } from "./l2";
import { G4U08L3_GOAL, G4U08L3_ITEMS, G4U08L3_TEACHING, G4U08L3_VOCAB } from "./l3";
import { G4U08L4_GOAL, G4U08L4_ITEMS, G4U08L4_TEACHING, G4U08L4_VOCAB } from "./l4";
import { G4U08L5_GOAL, G4U08L5_ITEMS, G4U08L5_TEACHING, G4U08L5_VOCAB } from "./l5";
import { G4U08_QUIZA_ITEMS } from "./quiza";
import { G4U08_QUIZB_ITEMS } from "./quizb";

export const G4U08_META = {
  unitId: "g4u08",
  unitSlug: "g4u08",
  title: "Geometry: Properties of Shapes",
  outcome: "AB-G4-4G1",
  badge: "Shape Properties",
};

export const G4U08_LESSONS: Lesson[] = [
  { id: "g4u08-1", code: "L1", title: "Sides of Polygons: Parallel, Equal, Perpendicular", outcome: "AB-G4-4G1" },
  { id: "g4u08-2", code: "L2", title: "Triangles by Side and by Angle", outcome: "AB-G4-4G1" },
  { id: "g4u08-3", code: "L3", title: "The Quadrilateral Hierarchy", outcome: "AB-G4-4G1" },
  { id: "g4u08-4", code: "L4", title: "Complementary (90°) and Supplementary (180°) Angles", outcome: "AB-G4-4G1" },
  { id: "g4u08-5", code: "L5", title: "Verifying Properties with Transformations; Faces of Prisms", outcome: "AB-G4-4G1" },
];

export interface G4U08LessonData {
  goal: string;
  vocab: { term: string; def: string }[];
  teaching: {
    workedExample: string;
    selfExplanation: { prompt: string; choices: string[]; answer: string };
    paired: string;
    faded: string;
    visuals?: { workedExample?: VisualSpec; paired?: VisualSpec };
  };
  items: PracticeItem[];
}

export const G4U08_DATA: Record<string, G4U08LessonData> = {
  "g4u08-1": { goal: G4U08L1_GOAL, vocab: G4U08L1_VOCAB, teaching: G4U08L1_TEACHING, items: G4U08L1_ITEMS },
  "g4u08-2": { goal: G4U08L2_GOAL, vocab: G4U08L2_VOCAB, teaching: G4U08L2_TEACHING, items: G4U08L2_ITEMS },
  "g4u08-3": { goal: G4U08L3_GOAL, vocab: G4U08L3_VOCAB, teaching: G4U08L3_TEACHING, items: G4U08L3_ITEMS },
  "g4u08-4": { goal: G4U08L4_GOAL, vocab: G4U08L4_VOCAB, teaching: G4U08L4_TEACHING, items: G4U08L4_ITEMS },
  "g4u08-5": { goal: G4U08L5_GOAL, vocab: G4U08L5_VOCAB, teaching: G4U08L5_TEACHING, items: G4U08L5_ITEMS },
};

export const G4U08_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G4U08_QUIZA_ITEMS,
  B: G4U08_QUIZB_ITEMS,
};
