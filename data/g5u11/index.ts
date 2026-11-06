// Unit G5U11 Measurement: Area & Perimeter - lesson registry
// Data transcribed from curriculum/content/G5U11-area-perimeter.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G5U11L1_GOAL, G5U11L1_ITEMS, G5U11L1_TEACHING, G5U11L1_VOCAB } from "./l1";
import { G5U11L2_GOAL, G5U11L2_ITEMS, G5U11L2_TEACHING, G5U11L2_VOCAB } from "./l2";
import { G5U11L3_GOAL, G5U11L3_ITEMS, G5U11L3_TEACHING, G5U11L3_VOCAB } from "./l3";
import { G5U11L4_GOAL, G5U11L4_ITEMS, G5U11L4_TEACHING, G5U11L4_VOCAB } from "./l4";
import { G5U11_QUIZA_ITEMS } from "./quiza";
import { G5U11_QUIZB_ITEMS } from "./quizb";

export const G5U11_META = {
  unitId: "g5u11",
  unitSlug: "g5u11",
  title: "Measurement: Area & Perimeter",
  outcome: "AB-G5-5M1",
  badge: "Area & Perimeter",
};

export const G5U11_LESSONS: Lesson[] = [
  { id: "g5u11-1", code: "L1", title: "Perimeter of Rectangles", outcome: "AB-G5-5M1" },
  { id: "g5u11-2", code: "L2", title: "Area of Rectangles in cm2, m2 and km2", outcome: "AB-G5-5M1" },
  { id: "g5u11-3", code: "L3", title: "Area versus Perimeter: Same Area, Different Perimeter", outcome: "AB-G5-5M1" },
  { id: "g5u11-4", code: "L4", title: "Choosing the Unit; Measurement Problem Solving", outcome: "AB-G5-5M1" },
];

export interface G5U11LessonData {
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

export const G5U11_DATA: Record<string, G5U11LessonData> = {
  "g5u11-1": { goal: G5U11L1_GOAL, vocab: G5U11L1_VOCAB, teaching: G5U11L1_TEACHING, items: G5U11L1_ITEMS },
  "g5u11-2": { goal: G5U11L2_GOAL, vocab: G5U11L2_VOCAB, teaching: G5U11L2_TEACHING, items: G5U11L2_ITEMS },
  "g5u11-3": { goal: G5U11L3_GOAL, vocab: G5U11L3_VOCAB, teaching: G5U11L3_TEACHING, items: G5U11L3_ITEMS },
  "g5u11-4": { goal: G5U11L4_GOAL, vocab: G5U11L4_VOCAB, teaching: G5U11L4_TEACHING, items: G5U11L4_ITEMS },
};

export const G5U11_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G5U11_QUIZA_ITEMS,
  B: G5U11_QUIZB_ITEMS,
};
