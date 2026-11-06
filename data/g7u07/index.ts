// Unit G7U07 Circles & Area - lesson registry
// Data transcribed from curriculum/content/G7U07-L1..L6 and G7U07-QUIZ-A-and-B.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G7U07L1_GOAL, G7U07L1_ITEMS, G7U07L1_TEACHING, G7U07L1_VOCAB } from "./l1";
import { G7U07L2_GOAL, G7U07L2_ITEMS, G7U07L2_TEACHING, G7U07L2_VOCAB } from "./l2";
import { G7U07L3_GOAL, G7U07L3_ITEMS, G7U07L3_TEACHING, G7U07L3_VOCAB } from "./l3";
import { G7U07L4_GOAL, G7U07L4_ITEMS, G7U07L4_TEACHING, G7U07L4_VOCAB } from "./l4";
import { G7U07L5_GOAL, G7U07L5_ITEMS, G7U07L5_TEACHING, G7U07L5_VOCAB } from "./l5";
import { G7U07L6_GOAL, G7U07L6_ITEMS, G7U07L6_TEACHING, G7U07L6_VOCAB } from "./l6";
import { G7U07_QUIZA_ITEMS } from "./quiza";
import { G7U07_QUIZB_ITEMS } from "./quizb";

export const G7U07_META = {
  unitId: "g7u07",
  unitSlug: "g7u07",
  title: "Circles & Area",
  outcome: "AB-G7-SS1/SS2",
  badge: "Circles",
};

export const G7U07_LESSONS: Lesson[] = [
  { id: "g7u07-1", code: "L1", title: "Radius, diameter and circumference", outcome: "AB-G7-SS1" },
  { id: "g7u07-2", code: "L2", title: "Pi and the circumference formula", outcome: "AB-G7-SS1" },
  { id: "g7u07-3", code: "L3", title: "Central angles: they sum to 360 degrees", outcome: "AB-G7-SS1" },
  { id: "g7u07-4", code: "L4", title: "Constructing circles", outcome: "AB-G7-SS1" },
  { id: "g7u07-5", code: "L5", title: "Area of a circle", outcome: "AB-G7-SS2" },
  { id: "g7u07-6", code: "L6", title: "Area formulas: triangles and parallelograms", outcome: "AB-G7-SS2" },
];

export interface G7U07LessonData {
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

export const G7U07_DATA: Record<string, G7U07LessonData> = {
  "g7u07-1": { goal: G7U07L1_GOAL, vocab: G7U07L1_VOCAB, teaching: G7U07L1_TEACHING, items: G7U07L1_ITEMS },
  "g7u07-2": { goal: G7U07L2_GOAL, vocab: G7U07L2_VOCAB, teaching: G7U07L2_TEACHING, items: G7U07L2_ITEMS },
  "g7u07-3": { goal: G7U07L3_GOAL, vocab: G7U07L3_VOCAB, teaching: G7U07L3_TEACHING, items: G7U07L3_ITEMS },
  "g7u07-4": { goal: G7U07L4_GOAL, vocab: G7U07L4_VOCAB, teaching: G7U07L4_TEACHING, items: G7U07L4_ITEMS },
  "g7u07-5": { goal: G7U07L5_GOAL, vocab: G7U07L5_VOCAB, teaching: G7U07L5_TEACHING, items: G7U07L5_ITEMS },
  "g7u07-6": { goal: G7U07L6_GOAL, vocab: G7U07L6_VOCAB, teaching: G7U07L6_TEACHING, items: G7U07L6_ITEMS },
};

export const G7U07_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G7U07_QUIZA_ITEMS,
  B: G7U07_QUIZB_ITEMS,
};
