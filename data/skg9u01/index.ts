// Unit SKG9U01 Circle Properties - lesson registry
// SK-only unit. SK outcome SS9.1 (verbatim): "Demonstrate understanding of
// circle properties including: perpendicular line segments from the centre
// of a circle to a chord bisect the chord | inscribed angles subtended by
// the same arc have the same measure | the measure of a central angle is
// twice the measure of an inscribed angle subtending the same arc |
// tangents to a circle are perpendicular to the radius ending at the point
// of tangency."

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { SKG9U01L1_GOAL, SKG9U01L1_ITEMS, SKG9U01L1_TEACHING, SKG9U01L1_VOCAB } from "./l1";
import { SKG9U01L2_GOAL, SKG9U01L2_ITEMS, SKG9U01L2_TEACHING, SKG9U01L2_VOCAB } from "./l2";
import { SKG9U01L3_GOAL, SKG9U01L3_ITEMS, SKG9U01L3_TEACHING, SKG9U01L3_VOCAB } from "./l3";
import { SKG9U01_QUIZA_ITEMS } from "./quiza";
import { SKG9U01_QUIZB_ITEMS } from "./quizb";

export const SKG9U01_META = {
  unitId: "skg9u01",
  unitSlug: "skg9u01",
  title: "Circle Properties",
  outcome: "SK-SS9.1",
  badge: "Circles",
};

export const SKG9U01_LESSONS: Lesson[] = [
  { id: "skg9u01-1", code: "L1", title: "Parts of a circle and the chord-bisector property", outcome: "SK-SS9.1" },
  { id: "skg9u01-2", code: "L2", title: "Central angles and inscribed angles", outcome: "SK-SS9.1" },
  { id: "skg9u01-3", code: "L3", title: "Tangents and circle problem solving", outcome: "SK-SS9.1" },
];

export interface SKG9U01LessonData {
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

export const SKG9U01_DATA: Record<string, SKG9U01LessonData> = {
  "skg9u01-1": { goal: SKG9U01L1_GOAL, vocab: SKG9U01L1_VOCAB, teaching: SKG9U01L1_TEACHING, items: SKG9U01L1_ITEMS },
  "skg9u01-2": { goal: SKG9U01L2_GOAL, vocab: SKG9U01L2_VOCAB, teaching: SKG9U01L2_TEACHING, items: SKG9U01L2_ITEMS },
  "skg9u01-3": { goal: SKG9U01L3_GOAL, vocab: SKG9U01L3_VOCAB, teaching: SKG9U01L3_TEACHING, items: SKG9U01L3_ITEMS },
};

export const SKG9U01_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: SKG9U01_QUIZA_ITEMS,
  B: SKG9U01_QUIZB_ITEMS,
};
