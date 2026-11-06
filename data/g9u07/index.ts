// Unit G9U07 Linear Functions in the Real World - lesson registry
// Data transcribed from curriculum/content/G9U07-linear-functions.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G9U07L1_GOAL, G9U07L1_ITEMS, G9U07L1_TEACHING, G9U07L1_VOCAB } from "./l1";
import { G9U07L2_GOAL, G9U07L2_ITEMS, G9U07L2_TEACHING, G9U07L2_VOCAB } from "./l2";
import { G9U07L3_GOAL, G9U07L3_ITEMS, G9U07L3_TEACHING, G9U07L3_VOCAB } from "./l3";
import { G9U07L4_GOAL, G9U07L4_ITEMS, G9U07L4_TEACHING, G9U07L4_VOCAB } from "./l4";
import { G9U07_QUIZA_ITEMS } from "./quiza";
import { G9U07_QUIZB_ITEMS } from "./quizb";

export const G9U07_META = {
  unitId: "g9u07",
  unitSlug: "g9u07",
  title: "Linear Functions in the Real World",
  outcome: "AB-G9-9F1",
  badge: "Linear Functions",
};

export const G9U07_LESSONS: Lesson[] = [
  { id: "g9u07-1", code: "L1", title: "One situation, four representations: words, table, graph, equation", outcome: "AB-G9-9F1" },
  { id: "g9u07-2", code: "L2", title: "Slope as rate of change in context", outcome: "AB-G9-9F1" },
  { id: "g9u07-3", code: "L3", title: "Domain and range in context (set-builder notation)", outcome: "AB-G9-9F1" },
  { id: "g9u07-4", code: "L4", title: "Linear functions clinic", outcome: "AB-G9-9F1" },
];

export interface G9U07LessonData {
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

export const G9U07_DATA: Record<string, G9U07LessonData> = {
  "g9u07-1": { goal: G9U07L1_GOAL, vocab: G9U07L1_VOCAB, teaching: G9U07L1_TEACHING, items: G9U07L1_ITEMS },
  "g9u07-2": { goal: G9U07L2_GOAL, vocab: G9U07L2_VOCAB, teaching: G9U07L2_TEACHING, items: G9U07L2_ITEMS },
  "g9u07-3": { goal: G9U07L3_GOAL, vocab: G9U07L3_VOCAB, teaching: G9U07L3_TEACHING, items: G9U07L3_ITEMS },
  "g9u07-4": { goal: G9U07L4_GOAL, vocab: G9U07L4_VOCAB, teaching: G9U07L4_TEACHING, items: G9U07L4_ITEMS },
};

export const G9U07_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G9U07_QUIZA_ITEMS,
  B: G9U07_QUIZB_ITEMS,
};
