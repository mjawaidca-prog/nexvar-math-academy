// Unit G8U09 Surface Area of Right 3-D Shapes - lesson registry
// Data transcribed from curriculum/content/G8U09-surface-area.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G8U09L1_GOAL, G8U09L1_ITEMS, G8U09L1_TEACHING, G8U09L1_VOCAB } from "./l1";
import { G8U09L2_GOAL, G8U09L2_ITEMS, G8U09L2_TEACHING, G8U09L2_VOCAB } from "./l2";
import { G8U09L3_GOAL, G8U09L3_ITEMS, G8U09L3_TEACHING, G8U09L3_VOCAB } from "./l3";
import { G8U09L4_GOAL, G8U09L4_ITEMS, G8U09L4_TEACHING, G8U09L4_VOCAB } from "./l4";
import { G8U09_QUIZA_ITEMS } from "./quiza";
import { G8U09_QUIZB_ITEMS } from "./quizb";

export const G8U09_META = {
  unitId: "g8u09",
  unitSlug: "g8u09",
  title: "Surface Area of Right 3-D Shapes",
  outcome: "AB-G8-8M2",
  badge: "Surface Area",
};

export const G8U09_LESSONS: Lesson[] = [
  { id: "g8u09-1", code: "L1", title: "Nets and 2-D models; surface area of right prisms", outcome: "AB-G8-8M2" },
  { id: "g8u09-2", code: "L2", title: "Surface area of right pyramids", outcome: "AB-G8-8M2" },
  { id: "g8u09-3", code: "L3", title: "Surface area of right cylinders", outcome: "AB-G8-8M2" },
  { id: "g8u09-4", code: "L4", title: "Surface area clinic", outcome: "AB-G8-8M2" },
];

export interface G8U09LessonData {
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

export const G8U09_DATA: Record<string, G8U09LessonData> = {
  "g8u09-1": { goal: G8U09L1_GOAL, vocab: G8U09L1_VOCAB, teaching: G8U09L1_TEACHING, items: G8U09L1_ITEMS },
  "g8u09-2": { goal: G8U09L2_GOAL, vocab: G8U09L2_VOCAB, teaching: G8U09L2_TEACHING, items: G8U09L2_ITEMS },
  "g8u09-3": { goal: G8U09L3_GOAL, vocab: G8U09L3_VOCAB, teaching: G8U09L3_TEACHING, items: G8U09L3_ITEMS },
  "g8u09-4": { goal: G8U09L4_GOAL, vocab: G8U09L4_VOCAB, teaching: G8U09L4_TEACHING, items: G8U09L4_ITEMS },
};

export const G8U09_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G8U09_QUIZA_ITEMS,
  B: G8U09_QUIZB_ITEMS,
};
