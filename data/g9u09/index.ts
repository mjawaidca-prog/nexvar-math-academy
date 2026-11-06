// Unit G9U09 Probability: Events That Overlap - lesson registry
// Data transcribed from curriculum/content/G9U09-probability-events.md

import type { Lesson, PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import { G9U09L1_GOAL, G9U09L1_ITEMS, G9U09L1_TEACHING, G9U09L1_VOCAB } from "./l1";
import { G9U09L2_GOAL, G9U09L2_ITEMS, G9U09L2_TEACHING, G9U09L2_VOCAB } from "./l2";
import { G9U09L3_GOAL, G9U09L3_ITEMS, G9U09L3_TEACHING, G9U09L3_VOCAB } from "./l3";
import { G9U09L4_GOAL, G9U09L4_ITEMS, G9U09L4_TEACHING, G9U09L4_VOCAB } from "./l4";
import { G9U09_QUIZA_ITEMS } from "./quiza";
import { G9U09_QUIZB_ITEMS } from "./quizb";

export const G9U09_META = {
  unitId: "g9u09",
  unitSlug: "g9u09",
  title: "Probability: Events That Overlap",
  outcome: "AB-G9-9PR1",
  badge: "Probability of Events",
};

export const G9U09_LESSONS: Lesson[] = [
  { id: "g9u09-1", code: "L1", title: "Unions, Intersections and Venn Diagrams", outcome: "AB-G9-9PR1" },
  { id: "g9u09-2", code: "L2", title: "Complements: The Probability of NOT", outcome: "AB-G9-9PR1" },
  { id: "g9u09-3", code: "L3", title: "Non-Mutually Exclusive Events: The Addition Rule", outcome: "AB-G9-9PR1" },
  { id: "g9u09-4", code: "L4", title: "Probability Clinic", outcome: "AB-G9-9PR1" },
];

export interface G9U09LessonData {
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

export const G9U09_DATA: Record<string, G9U09LessonData> = {
  "g9u09-1": { goal: G9U09L1_GOAL, vocab: G9U09L1_VOCAB, teaching: G9U09L1_TEACHING, items: G9U09L1_ITEMS },
  "g9u09-2": { goal: G9U09L2_GOAL, vocab: G9U09L2_VOCAB, teaching: G9U09L2_TEACHING, items: G9U09L2_ITEMS },
  "g9u09-3": { goal: G9U09L3_GOAL, vocab: G9U09L3_VOCAB, teaching: G9U09L3_TEACHING, items: G9U09L3_ITEMS },
  "g9u09-4": { goal: G9U09L4_GOAL, vocab: G9U09L4_VOCAB, teaching: G9U09L4_TEACHING, items: G9U09L4_ITEMS },
};

export const G9U09_QUIZ: { A: PracticeItem[]; B: PracticeItem[] } = {
  A: G9U09_QUIZA_ITEMS,
  B: G9U09_QUIZB_ITEMS,
};
