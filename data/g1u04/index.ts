// Unit G1U04 Making 10 and Numbers 10-20 - lesson registry
// Data transcribed from curriculum/content/G1U04-making-10.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G1U04L1_GOAL, G1U04L1_ITEMS, G1U04L1_TEACHING, G1U04L1_VOCAB } from "./l1";
import { G1U04L2_GOAL, G1U04L2_ITEMS, G1U04L2_TEACHING, G1U04L2_VOCAB } from "./l2";
import { G1U04L3_GOAL, G1U04L3_ITEMS, G1U04L3_TEACHING, G1U04L3_VOCAB } from "./l3";
import { G1U04_QUIZA_ITEMS } from "./quiza";
import { G1U04_QUIZB_ITEMS } from "./quizb";

export const G1U04_META = {
  unitId: "g1u04",
  unitSlug: "g1u04",
  title: "Making 10 and Numbers 10–20",
  outcome: "AB-G1-1N2",
  badge: "Making 10",
};

export const G1U04_LESSONS: Lesson[] = [
  { id: "g1u04-1", code: "L1", title: "Ten and some more: numbers from 11 to 20", outcome: "AB-G1-1N2" },
  { id: "g1u04-2", code: "L2", title: "Part-part-whole: two parts make a whole", outcome: "AB-G1-1N2" },
  { id: "g1u04-3", code: "L3", title: "Making tens", outcome: "AB-G1-1N2" },
];

export interface G1U04LessonData {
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

export const G1U04_DATA: Record<string, G1U04LessonData> = {
  "g1u04-1": { goal: G1U04L1_GOAL, vocab: G1U04L1_VOCAB, teaching: G1U04L1_TEACHING, items: G1U04L1_ITEMS },
  "g1u04-2": { goal: G1U04L2_GOAL, vocab: G1U04L2_VOCAB, teaching: G1U04L2_TEACHING, items: G1U04L2_ITEMS },
  "g1u04-3": { goal: G1U04L3_GOAL, vocab: G1U04L3_VOCAB, teaching: G1U04L3_TEACHING, items: G1U04L3_ITEMS },
};

export const G1U04_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G1U04_QUIZA_ITEMS,
  B: G1U04_QUIZB_ITEMS,
};
