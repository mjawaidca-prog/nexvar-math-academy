// Unit G8U03 Ratios & Proportional Relationships - lesson registry
// Data transcribed from curriculum/content/G8U03-proportionality.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G8U03L1_GOAL, G8U03L1_ITEMS, G8U03L1_TEACHING, G8U03L1_VOCAB } from "./l1";
import { G8U03L2_GOAL, G8U03L2_ITEMS, G8U03L2_TEACHING, G8U03L2_VOCAB } from "./l2";
import { G8U03L3_GOAL, G8U03L3_ITEMS, G8U03L3_TEACHING, G8U03L3_VOCAB } from "./l3";
import { G8U03L4_GOAL, G8U03L4_ITEMS, G8U03L4_TEACHING, G8U03L4_VOCAB } from "./l4";
import { G8U03L5_GOAL, G8U03L5_ITEMS, G8U03L5_TEACHING, G8U03L5_VOCAB } from "./l5";
import { G8U03_QUIZA_ITEMS } from "./quiza";
import { G8U03_QUIZB_ITEMS } from "./quizb";

export const G8U03_META = {
  unitId: "g8u03",
  unitSlug: "g8u03",
  title: "Ratios & Proportional Relationships",
  outcome: "AB-G8-8N5",
  badge: "Proportionality",
};

export const G8U03_LESSONS: Lesson[] = [
  { id: "g8u03-1", code: "L1", title: "Multiplicative Relationships: Ratios and Rates", outcome: "AB-G8-8N5" },
  { id: "g8u03-2", code: "L2", title: "The Constant of Proportionality k", outcome: "AB-G8-8N5" },
  { id: "g8u03-3", code: "L3", title: "One Constant, Many Names: Unit Rate, Scale Factor, Slope", outcome: "AB-G8-8N5" },
  { id: "g8u03-4", code: "L4", title: "Proportional or Not? Tables and Graphs", outcome: "AB-G8-8N5" },
  { id: "g8u03-5", code: "L5", title: "Proportionality Clinic (Inverse Proportionality: Recognition Only)", outcome: "AB-G8-8N5" },
];

export interface G8U03LessonData {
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

export const G8U03_DATA: Record<string, G8U03LessonData> = {
  "g8u03-1": { goal: G8U03L1_GOAL, vocab: G8U03L1_VOCAB, teaching: G8U03L1_TEACHING, items: G8U03L1_ITEMS },
  "g8u03-2": { goal: G8U03L2_GOAL, vocab: G8U03L2_VOCAB, teaching: G8U03L2_TEACHING, items: G8U03L2_ITEMS },
  "g8u03-3": { goal: G8U03L3_GOAL, vocab: G8U03L3_VOCAB, teaching: G8U03L3_TEACHING, items: G8U03L3_ITEMS },
  "g8u03-4": { goal: G8U03L4_GOAL, vocab: G8U03L4_VOCAB, teaching: G8U03L4_TEACHING, items: G8U03L4_ITEMS },
  "g8u03-5": { goal: G8U03L5_GOAL, vocab: G8U03L5_VOCAB, teaching: G8U03L5_TEACHING, items: G8U03L5_ITEMS },
};

export const G8U03_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G8U03_QUIZA_ITEMS,
  B: G8U03_QUIZB_ITEMS,
};
