// Unit G5U05 Fractions: Improper & Mixed - lesson registry
// Data transcribed from curriculum/content/G5U05-improper-mixed.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G5U05L1_GOAL, G5U05L1_ITEMS, G5U05L1_TEACHING, G5U05L1_VOCAB } from "./l1";
import { G5U05L2_GOAL, G5U05L2_ITEMS, G5U05L2_TEACHING, G5U05L2_VOCAB } from "./l2";
import { G5U05L3_GOAL, G5U05L3_ITEMS, G5U05L3_TEACHING, G5U05L3_VOCAB } from "./l3";
import { G5U05L4_GOAL, G5U05L4_ITEMS, G5U05L4_TEACHING, G5U05L4_VOCAB } from "./l4";
import { G5U05_QUIZA_ITEMS } from "./quiza";
import { G5U05_QUIZB_ITEMS } from "./quizb";

export const G5U05_META = {
  unitId: "g5u05",
  unitSlug: "g5u05",
  title: "Fractions: Improper & Mixed",
  outcome: "AB-G5-5N5",
  badge: "Fractions",
};

export const G5U05_LESSONS: Lesson[] = [
  { id: "g5u05-1", code: "L1", title: "Improper fractions and mixed numbers", outcome: "AB-G5-5N5" },
  { id: "g5u05-2", code: "L2", title: "Converting between improper fractions and mixed numbers", outcome: "AB-G5-5N5" },
  { id: "g5u05-3", code: "L3", title: "Comparing and ordering fractions, including improper and mixed", outcome: "AB-G5-5N5" },
  { id: "g5u05-4", code: "L4", title: "Fractions on the number line: clinic", outcome: "AB-G5-5N5" },
];

export interface G5U05LessonData {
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

export const G5U05_DATA: Record<string, G5U05LessonData> = {
  "g5u05-1": { goal: G5U05L1_GOAL, vocab: G5U05L1_VOCAB, teaching: G5U05L1_TEACHING, items: G5U05L1_ITEMS },
  "g5u05-2": { goal: G5U05L2_GOAL, vocab: G5U05L2_VOCAB, teaching: G5U05L2_TEACHING, items: G5U05L2_ITEMS },
  "g5u05-3": { goal: G5U05L3_GOAL, vocab: G5U05L3_VOCAB, teaching: G5U05L3_TEACHING, items: G5U05L3_ITEMS },
  "g5u05-4": { goal: G5U05L4_GOAL, vocab: G5U05L4_VOCAB, teaching: G5U05L4_TEACHING, items: G5U05L4_ITEMS },
};

export const G5U05_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G5U05_QUIZA_ITEMS,
  B: G5U05_QUIZB_ITEMS,
};
