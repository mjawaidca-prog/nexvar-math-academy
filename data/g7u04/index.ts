// Unit G7U04 Integers: Add & Subtract - lesson registry
// Data transcribed from curriculum/content/G7U04-L1..L4 and G7U04-QUIZ-A-and-B.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G7U04L1_GOAL, G7U04L1_ITEMS, G7U04L1_TEACHING, G7U04L1_VOCAB } from "./l1";
import { G7U04L2_GOAL, G7U04L2_ITEMS, G7U04L2_TEACHING, G7U04L2_VOCAB } from "./l2";
import { G7U04L3_GOAL, G7U04L3_ITEMS, G7U04L3_TEACHING, G7U04L3_VOCAB } from "./l3";
import { G7U04L4_GOAL, G7U04L4_ITEMS, G7U04L4_TEACHING, G7U04L4_VOCAB } from "./l4";
import { G7U04_QUIZA_ITEMS } from "./quiza";
import { G7U04_QUIZB_ITEMS } from "./quizb";

export const G7U04_META = {
  unitId: "g7u04",
  unitSlug: "g7u04",
  title: "Integers: Add & Subtract",
  outcome: "AB-G7-N6",
  badge: "Integers II",
};

export const G7U04_LESSONS: Lesson[] = [
  { id: "g7u04-1", code: "L1", title: "Adding integers", outcome: "AB-G7-N6" },
  { id: "g7u04-2", code: "L2", title: "Subtracting integers", outcome: "AB-G7-N6" },
  { id: "g7u04-3", code: "L3", title: "Combined integer problems in context", outcome: "AB-G7-N6" },
  { id: "g7u04-4", code: "L4", title: "Integer problem-solving clinic", outcome: "AB-G7-N6" },
];

export interface G7U04LessonData {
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

export const G7U04_DATA: Record<string, G7U04LessonData> = {
  "g7u04-1": { goal: G7U04L1_GOAL, vocab: G7U04L1_VOCAB, teaching: G7U04L1_TEACHING, items: G7U04L1_ITEMS },
  "g7u04-2": { goal: G7U04L2_GOAL, vocab: G7U04L2_VOCAB, teaching: G7U04L2_TEACHING, items: G7U04L2_ITEMS },
  "g7u04-3": { goal: G7U04L3_GOAL, vocab: G7U04L3_VOCAB, teaching: G7U04L3_TEACHING, items: G7U04L3_ITEMS },
  "g7u04-4": { goal: G7U04L4_GOAL, vocab: G7U04L4_VOCAB, teaching: G7U04L4_TEACHING, items: G7U04L4_ITEMS },
};

export const G7U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G7U04_QUIZA_ITEMS,
  B: G7U04_QUIZB_ITEMS,
};
