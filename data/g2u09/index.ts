// Unit G2U09 Patterns - lesson registry
// Data transcribed from curriculum/content/G2U09-patterns.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G2U09L1_GOAL, G2U09L1_ITEMS, G2U09L1_TEACHING, G2U09L1_VOCAB } from "./l1";
import { G2U09L2_GOAL, G2U09L2_ITEMS, G2U09L2_TEACHING, G2U09L2_VOCAB } from "./l2";
import { G2U09L3_GOAL, G2U09L3_ITEMS, G2U09L3_TEACHING, G2U09L3_VOCAB } from "./l3";
import { G2U09L4_GOAL, G2U09L4_ITEMS, G2U09L4_TEACHING, G2U09L4_VOCAB } from "./l4";
import { G2U09_QUIZA_ITEMS } from "./quiza";
import { G2U09_QUIZB_ITEMS } from "./quizb";

export const G2U09_META = {
  unitId: "g2u09",
  unitSlug: "g2u09",
  title: "Patterns",
  outcome: "AB-G2-2P1",
  badge: "Patterns",
};

export const G2U09_LESSONS: Lesson[] = [
  { id: "g2u09-1", code: "L1", title: "Patterns in our surroundings: art, architecture, and nature", outcome: "AB-G2-2P1" },
  { id: "g2u09-2", code: "L2", title: "Increasing patterns; patterns that decrease", outcome: "AB-G2-2P1" },
  { id: "g2u09-3", code: "L3", title: "Repeating patterns: cores of up to four elements", outcome: "AB-G2-2P1" },
  { id: "g2u09-4", code: "L4", title: "Patterns in the hundred chart: clinic", outcome: "AB-G2-2P1" },
];

export interface G2U09LessonData {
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

export const G2U09_DATA: Record<string, G2U09LessonData> = {
  "g2u09-1": { goal: G2U09L1_GOAL, vocab: G2U09L1_VOCAB, teaching: G2U09L1_TEACHING, items: G2U09L1_ITEMS },
  "g2u09-2": { goal: G2U09L2_GOAL, vocab: G2U09L2_VOCAB, teaching: G2U09L2_TEACHING, items: G2U09L2_ITEMS },
  "g2u09-3": { goal: G2U09L3_GOAL, vocab: G2U09L3_VOCAB, teaching: G2U09L3_TEACHING, items: G2U09L3_ITEMS },
  "g2u09-4": { goal: G2U09L4_GOAL, vocab: G2U09L4_VOCAB, teaching: G2U09L4_TEACHING, items: G2U09L4_ITEMS },
};

export const G2U09_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G2U09_QUIZA_ITEMS,
  B: G2U09_QUIZB_ITEMS,
};
