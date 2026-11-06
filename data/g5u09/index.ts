// Unit G5U09 Geometry: Symmetry - lesson registry
// Data transcribed from curriculum/content/G5U09-symmetry.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G5U09L1_GOAL, G5U09L1_ITEMS, G5U09L1_TEACHING, G5U09L1_VOCAB } from "./l1";
import { G5U09L2_GOAL, G5U09L2_ITEMS, G5U09L2_TEACHING, G5U09L2_VOCAB } from "./l2";
import { G5U09L3_GOAL, G5U09L3_ITEMS, G5U09L3_TEACHING, G5U09L3_VOCAB } from "./l3";
import { G5U09_QUIZA_ITEMS } from "./quiza";
import { G5U09_QUIZB_ITEMS } from "./quizb";

export const G5U09_META = {
  unitId: "g5u09",
  unitSlug: "g5u09",
  title: "Geometry: Symmetry",
  outcome: "AB-G5-5G1",
  badge: "Symmetry",
};

export const G5U09_LESSONS: Lesson[] = [
  { id: "g5u09-1", code: "L1", title: "Lines of Symmetry", outcome: "AB-G5-5G1.1" },
  { id: "g5u09-2", code: "L2", title: "Rotation Symmetry and Order of Symmetry", outcome: "AB-G5-5G1.1" },
  { id: "g5u09-3", code: "L3", title: "Symmetry in Shapes and Design: Clinic", outcome: "AB-G5-5G1.1/5G1.2" },
];

export interface G5U09LessonData {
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

export const G5U09_DATA: Record<string, G5U09LessonData> = {
  "g5u09-1": { goal: G5U09L1_GOAL, vocab: G5U09L1_VOCAB, teaching: G5U09L1_TEACHING, items: G5U09L1_ITEMS },
  "g5u09-2": { goal: G5U09L2_GOAL, vocab: G5U09L2_VOCAB, teaching: G5U09L2_TEACHING, items: G5U09L2_ITEMS },
  "g5u09-3": { goal: G5U09L3_GOAL, vocab: G5U09L3_VOCAB, teaching: G5U09L3_TEACHING, items: G5U09L3_ITEMS },
};

export const G5U09_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G5U09_QUIZA_ITEMS,
  B: G5U09_QUIZB_ITEMS,
};
