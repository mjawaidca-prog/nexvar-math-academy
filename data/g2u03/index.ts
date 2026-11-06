// Unit G2U03 Even & Odd - lesson registry
// Data transcribed from curriculum/content/G2U03-even-odd.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G2U03L1_GOAL, G2U03L1_ITEMS, G2U03L1_TEACHING, G2U03L1_VOCAB } from "./l1";
import { G2U03L2_GOAL, G2U03L2_ITEMS, G2U03L2_TEACHING, G2U03L2_VOCAB } from "./l2";
import { G2U03L3_GOAL, G2U03L3_ITEMS, G2U03L3_TEACHING, G2U03L3_VOCAB } from "./l3";
import { G2U03_QUIZA_ITEMS } from "./quiza";
import { G2U03_QUIZB_ITEMS } from "./quizb";

export const G2U03_META = {
  unitId: "g2u03",
  unitSlug: "g2u03",
  title: "Even & Odd",
  outcome: "AB-G2-2N1",
  badge: "Even & Odd",
};

export const G2U03_LESSONS: Lesson[] = [
  { id: "g2u03-1", code: "L1", title: "Even or odd? Sharing into two equal groups", outcome: "AB-G2-2N1" },
  { id: "g2u03-2", code: "L2", title: "Even or odd? Grouping by 2s and remainders", outcome: "AB-G2-2N1" },
  { id: "g2u03-3", code: "L3", title: "Partitioning a set: sharing and grouping, with or without remainders", outcome: "AB-G2-2N1" },
];

export interface G2U03LessonData {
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

export const G2U03_DATA: Record<string, G2U03LessonData> = {
  "g2u03-1": { goal: G2U03L1_GOAL, vocab: G2U03L1_VOCAB, teaching: G2U03L1_TEACHING, items: G2U03L1_ITEMS },
  "g2u03-2": { goal: G2U03L2_GOAL, vocab: G2U03L2_VOCAB, teaching: G2U03L2_TEACHING, items: G2U03L2_ITEMS },
  "g2u03-3": { goal: G2U03L3_GOAL, vocab: G2U03L3_VOCAB, teaching: G2U03L3_TEACHING, items: G2U03L3_ITEMS },
};

export const G2U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G2U03_QUIZA_ITEMS,
  B: G2U03_QUIZB_ITEMS,
};
