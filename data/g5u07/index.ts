// Unit G5U07 Ratios - lesson registry
// Data transcribed from curriculum/content/G5U07-ratios.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G5U07L1_GOAL, G5U07L1_ITEMS, G5U07L1_TEACHING, G5U07L1_VOCAB } from "./l1";
import { G5U07L2_GOAL, G5U07L2_ITEMS, G5U07L2_TEACHING, G5U07L2_VOCAB } from "./l2";
import { G5U07L3_GOAL, G5U07L3_ITEMS, G5U07L3_TEACHING, G5U07L3_VOCAB } from "./l3";
import { G5U07_QUIZA_ITEMS } from "./quiza";
import { G5U07_QUIZB_ITEMS } from "./quizb";

export const G5U07_META = {
  unitId: "g5u07",
  unitSlug: "g5u07",
  title: "Ratios",
  outcome: "AB-G5-5N7",
  badge: "Ratios",
};

export const G5U07_LESSONS: Lesson[] = [
  { id: "g5u07-1", code: "L1", title: "What a ratio is: part-to-part and part-to-whole", outcome: "AB-G5-5N7" },
  { id: "g5u07-2", code: "L2", title: "One relationship, four ways: ratio, fraction, decimal, percent", outcome: "AB-G5-5N7" },
  { id: "g5u07-3", code: "L3", title: "Ratios in context: clinic", outcome: "AB-G5-5N7" },
];

export interface G5U07LessonData {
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

export const G5U07_DATA: Record<string, G5U07LessonData> = {
  "g5u07-1": { goal: G5U07L1_GOAL, vocab: G5U07L1_VOCAB, teaching: G5U07L1_TEACHING, items: G5U07L1_ITEMS },
  "g5u07-2": { goal: G5U07L2_GOAL, vocab: G5U07L2_VOCAB, teaching: G5U07L2_TEACHING, items: G5U07L2_ITEMS },
  "g5u07-3": { goal: G5U07L3_GOAL, vocab: G5U07L3_VOCAB, teaching: G5U07L3_TEACHING, items: G5U07L3_ITEMS },
};

export const G5U07_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G5U07_QUIZA_ITEMS,
  B: G5U07_QUIZB_ITEMS,
};
