// Unit G3U04 Multiplication & Division: Making Sense - lesson registry
// Data transcribed from curriculum/content/G3U04-multiply-divide-sense.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G3U04L1_GOAL, G3U04L1_ITEMS, G3U04L1_TEACHING, G3U04L1_VOCAB } from "./l1";
import { G3U04L2_GOAL, G3U04L2_ITEMS, G3U04L2_TEACHING, G3U04L2_VOCAB } from "./l2";
import { G3U04L3_GOAL, G3U04L3_ITEMS, G3U04L3_TEACHING, G3U04L3_VOCAB } from "./l3";
import { G3U04L4_GOAL, G3U04L4_ITEMS, G3U04L4_TEACHING, G3U04L4_VOCAB } from "./l4";
import { G3U04L5_GOAL, G3U04L5_ITEMS, G3U04L5_TEACHING, G3U04L5_VOCAB } from "./l5";
import { G3U04L6_GOAL, G3U04L6_ITEMS, G3U04L6_TEACHING, G3U04L6_VOCAB } from "./l6";
import { G3U04_QUIZA_ITEMS } from "./quiza";
import { G3U04_QUIZB_ITEMS } from "./quizb";

export const G3U04_META = {
  unitId: "g3u04",
  unitSlug: "g3u04",
  title: "Multiplication & Division: Making Sense",
  outcome: "AB-MAT3-N3",
  badge: "Multiplication & Division",
};

export const G3U04_LESSONS: Lesson[] = [
  { id: "g3u04-1", code: "L1", title: "Equal groups: composing a product", outcome: "AB-MAT3-N3" },
  { id: "g3u04-2", code: "L2", title: "Multiplication as repeated addition and skip counting", outcome: "AB-MAT3-N3" },
  { id: "g3u04-3", code: "L3", title: "Multiplying by 0 and by 1; the commutative property", outcome: "AB-MAT3-N3" },
  { id: "g3u04-4", code: "L4", title: "Division as equal sharing and equal grouping", outcome: "AB-MAT3-N3" },
  { id: "g3u04-5", code: "L5", title: "Arrays for products and quotients; division as repeated subtraction", outcome: "AB-MAT3-N3" },
  { id: "g3u04-6", code: "L6", title: "Remainders: the quantity left over", outcome: "AB-MAT3-N3" },
];

export interface G3U04LessonData {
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

export const G3U04_DATA: Record<string, G3U04LessonData> = {
  "g3u04-1": { goal: G3U04L1_GOAL, vocab: G3U04L1_VOCAB, teaching: G3U04L1_TEACHING, items: G3U04L1_ITEMS },
  "g3u04-2": { goal: G3U04L2_GOAL, vocab: G3U04L2_VOCAB, teaching: G3U04L2_TEACHING, items: G3U04L2_ITEMS },
  "g3u04-3": { goal: G3U04L3_GOAL, vocab: G3U04L3_VOCAB, teaching: G3U04L3_TEACHING, items: G3U04L3_ITEMS },
  "g3u04-4": { goal: G3U04L4_GOAL, vocab: G3U04L4_VOCAB, teaching: G3U04L4_TEACHING, items: G3U04L4_ITEMS },
  "g3u04-5": { goal: G3U04L5_GOAL, vocab: G3U04L5_VOCAB, teaching: G3U04L5_TEACHING, items: G3U04L5_ITEMS },
  "g3u04-6": { goal: G3U04L6_GOAL, vocab: G3U04L6_VOCAB, teaching: G3U04L6_TEACHING, items: G3U04L6_ITEMS },
};

export const G3U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G3U04_QUIZA_ITEMS,
  B: G3U04_QUIZB_ITEMS,
};
