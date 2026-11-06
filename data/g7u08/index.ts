// Unit G7U08 Constructions & Transformations - lesson registry
// Data transcribed from curriculum/content/G7U08-L1..L5 and G7U08-QUIZ-A-and-B.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G7U08L1_GOAL, G7U08L1_ITEMS, G7U08L1_TEACHING, G7U08L1_VOCAB } from "./l1";
import { G7U08L2_GOAL, G7U08L2_ITEMS, G7U08L2_TEACHING, G7U08L2_VOCAB } from "./l2";
import { G7U08L3_GOAL, G7U08L3_ITEMS, G7U08L3_TEACHING, G7U08L3_VOCAB } from "./l3";
import { G7U08L4_GOAL, G7U08L4_ITEMS, G7U08L4_TEACHING, G7U08L4_VOCAB } from "./l4";
import { G7U08L5_GOAL, G7U08L5_ITEMS, G7U08L5_TEACHING, G7U08L5_VOCAB } from "./l5";
import { G7U08_QUIZA_ITEMS } from "./quiza";
import { G7U08_QUIZB_ITEMS } from "./quizb";

export const G7U08_META = {
  unitId: "g7u08",
  unitSlug: "g7u08",
  title: "Constructions & Transformations",
  outcome: "AB-G7-SS3/SS4/SS5",
  badge: "Geometry II",
};

export const G7U08_LESSONS: Lesson[] = [
  { id: "g7u08-1", code: "L1", title: "Constructing perpendicular and parallel line segments", outcome: "AB-G7-SS3" },
  { id: "g7u08-2", code: "L2", title: "Constructing bisectors", outcome: "AB-G7-SS3" },
  { id: "g7u08-3", code: "L3", title: "The four quadrants: plotting points", outcome: "AB-G7-SS4" },
  { id: "g7u08-4", code: "L4", title: "Translations and reflections in four quadrants", outcome: "AB-G7-SS5" },
  { id: "g7u08-5", code: "L5", title: "Rotations and describing transformations", outcome: "AB-G7-SS5" },
];

export interface G7U08LessonData {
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

export const G7U08_DATA: Record<string, G7U08LessonData> = {
  "g7u08-1": { goal: G7U08L1_GOAL, vocab: G7U08L1_VOCAB, teaching: G7U08L1_TEACHING, items: G7U08L1_ITEMS },
  "g7u08-2": { goal: G7U08L2_GOAL, vocab: G7U08L2_VOCAB, teaching: G7U08L2_TEACHING, items: G7U08L2_ITEMS },
  "g7u08-3": { goal: G7U08L3_GOAL, vocab: G7U08L3_VOCAB, teaching: G7U08L3_TEACHING, items: G7U08L3_ITEMS },
  "g7u08-4": { goal: G7U08L4_GOAL, vocab: G7U08L4_VOCAB, teaching: G7U08L4_TEACHING, items: G7U08L4_ITEMS },
  "g7u08-5": { goal: G7U08L5_GOAL, vocab: G7U08L5_VOCAB, teaching: G7U08L5_TEACHING, items: G7U08L5_ITEMS },
};

export const G7U08_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G7U08_QUIZA_ITEMS,
  B: G7U08_QUIZB_ITEMS,
};
